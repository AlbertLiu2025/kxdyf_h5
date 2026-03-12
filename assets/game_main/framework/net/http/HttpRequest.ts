let urls: any = {};                      // 当前请求地址集合
let reqparams: any = {};                 // 请求参数



//返回数据解析类型
export enum ResponseType {
    Default = "",
    ArrayBuffer = "arraybuffer",
    Blob = "blob",
    Document = "document",
    Json = "json",
    Text = "text"
}

/** Http事件 */
export enum HttpEvent {
    NO_NETWORK = "http_request_no_network",                  // 断网
    UNKNOWN_ERROR = "http_request_unknown_error",            // 未知错误
    TIMEOUT = "http_request_timout",                         // 请求超时
    SUCCESS = "http_request_success",                        // 请求成功
}

export class HttpRequest {

    public static get(urlStr: string, params?: any,  timeout?: number, callback?: Function, header?:any, responseType: XMLHttpRequestResponseType = ResponseType.Json): string {
        return this.sendRequest(urlStr, params, false, callback, responseType, timeout, true, header)
    }

    public static post(urlStr: string, params: any, postData:string, timeout: number, callback?: Function, responseType: XMLHttpRequestResponseType = ResponseType.Json, header?:any): string {
        return this.sendRequest(urlStr, params, true, callback, responseType, timeout, true, header, postData);
    }



    /** 
     * Http请求 
     * @param urlStr(string)              请求地址
     * @param params(JSON)              请求参数
     * @param isPost(boolen)            是否为POST方式
     * @param callback(function)        请求成功回调
     * @param errorCallback(function)   请求失败回调
     * @param responseType(XMLHttpRequestResponseType)      响应类型
     * return 实际请求的地址 也是以此来取消请求的
     */
    private static sendRequest(url: string,
        params: any,
        isPost: boolean,
        callback?: Function,
        responseType?: XMLHttpRequestResponseType,
        timeout: number = 10000,
        isOpenTimeout = true,
        headers?: any,
        postData?:string): string | null {


        let newUrl: string, paramsStr: string;       

        if (params) {
            paramsStr = this.getParamString(params);
            if (url.indexOf("?") > -1) {
                newUrl = url + "&" + paramsStr;
            } else {
                newUrl = url + "?" + paramsStr;
            }
        }
        else {
            newUrl = url;
        }

        // if (urls[newUrl] != null && reqparams[newUrl] == paramsStr!) {
        //     // warn(`地址【${url}】已正在请求中，不能重复请求`);
        //     return;
        // }
        /** 当前Http */
        let xhr: XMLHttpRequest = new XMLHttpRequest();

        // 设置响应类型
        if (responseType) {
            xhr.responseType = responseType
        }
        // 防重复请求功能
        urls[newUrl] = xhr;
        reqparams[newUrl] = paramsStr!;


        let reqData: any = {};
        reqData.url = url;
        reqData.params = params;

        if (isPost) {
            xhr.open("POST", url, true);
        } else {
            xhr.open("GET", newUrl);
        }
        //设置请求头<此处有跨域问题>
        let key:string =''
        for ( key in headers) {
            xhr.setRequestHeader(key, String(headers[key]))
        }
       
        /** 回调函数 */
        let isCallback = false;
        let callbackFunc = function (event, respData = null) {
            if (isCallback == true) {
                return;
            }
            isCallback = true;
            if (event === null) {
                event = HttpEvent.SUCCESS
            }
            if (callback) {
                callback(event, respData);
            };
        }
        // 请求超时
        if (isOpenTimeout) {
            xhr.timeout = timeout;
            xhr.ontimeout = (a) => {
                // console.log("xhr.ontimeout:", a)
                this.deleteCache(newUrl);
                callbackFunc(HttpEvent.TIMEOUT);
            }
        }

        xhr.onloadend = (a) => {
            // console.log("xhr.onloadend:", a)
            if (xhr.status == 500) {
                this.deleteCache(newUrl);
                callbackFunc(HttpEvent.NO_NETWORK);
            }
        }
        xhr.onerror = (a) => {
            // console.log("xhr.onerror:", a, xhr)
            this.deleteCache(newUrl);
            let event = null;
            if (xhr.readyState == 0 || xhr.readyState == 1 || xhr.status == 0) {
                event = HttpEvent.NO_NETWORK;          // 断网 
            }
            else {
                event = HttpEvent.UNKNOWN_ERROR;       // 未知错误
            }
            callbackFunc(event);
        };

        xhr.onreadystatechange = (a) => {
            // console.log("xhr.onreadystatechange:", a, xhr)
            if (xhr.readyState != 4) {
                return;
            };

            this.deleteCache(newUrl);
            if (xhr.status == 200) {
                switch (responseType) {
                    case ResponseType.ArrayBuffer:  //此处用作文件下载
                        let buffer = xhr.response;
                        let bufferData = new Uint8Array(buffer);

                        callbackFunc(null, bufferData);
                        break;
                    case ResponseType.Json:
                        let data = xhr.response;
                        if (typeof (xhr.response) == "string") {
                            try {
                                console.log(typeof (xhr.response), xhr.response);
                                data = JSON.parse(xhr.response);
                            } catch (error) {
                                data = null;
                                console.error("数据解析出错 非json格式")
                            }
                        }
                        callbackFunc(null, data);
                        break;
                    default:
                        callbackFunc(null, xhr.response);
                        break;
                }

            } else {
                callbackFunc(HttpEvent.UNKNOWN_ERROR, xhr.response);
            }
        };
        if (isPost) {
            if (params == null || params == "") {
                xhr.send();
            } else {
                xhr.send(postData);
            }
        } else {
            xhr.send();
        }
        return newUrl;
    }


     /**
     * 获得字符串形式的参数
     */
     private static getParamString(params: any) {
        if (typeof (params) == 'string') {
            return params;
        }
        if (typeof (params) != 'object') {
            return params;
        }
        let result = "";
        for (let urlStr in params) {
            let data = params[urlStr];
            if (data instanceof Object) {
                for (let key in data)
                    result += `${key}=${data[key]}&`;
            }
            else {
                result += `${urlStr}=${data}&`;
            }
        }

        return result.substr(0, result.length - 1);
    }


    private static deleteCache(url: string) {
        delete urls[url];
        delete reqparams[url];
    }

}



import { HttpEvent, HttpRequest } from "framework/net/http/HttpRequest";
import { HttpCmd, HttpConfig, HttpConfigContants, HttpRequestType } from "./HttpCmd"
import { HttpData } from "./HttpData";
import { HttpResultData } from "./HttpResultData";


export class NetManager {
    private static callBackId: number = 1;

    /**
     * 所有HTTP请求入口
     * 用法： let resultData:HttpResultData = await NetManager.doRequest(HttpCmd.Debug, params, url)
     * 用法说明： 1、此处为异步请求，加上await关键字会阻塞代码块，等待返回结果再执行后续代码
     *           2、返回值对象为HttpResultData，
     *              2.1 后端返回数据格式为：
     *                        {
     *                           "code": 0,
     *                           "ret": {
     *                            }
     *                        }
     *              2.2 HttpResultData相关字段说明
     *                  isSuccess表示接口请求成功，
     *                  resultCode表示接口相关状态码，默认0表示成功，
     *                  response：对应ret中的json值
     * @param command 命令字，相关配置中的key
     * @param params 参数 json格式
     * @param url 非默认请求地址需要传值替换
     * @returns 
     */
    public static async doRequest(command: HttpCmd, params: any = {}, url:string = null): Promise<HttpResultData> {
        return this._doHttpRequest(command, params, url)  
    }

    private static async _doHttpRequest(command: HttpCmd, params: any, url:string): Promise<HttpResultData> {
        this.callBackId ++;
        url = this._getUrl(command)  // 获取对应url
        let requestType = HttpConfig.config[command][HttpConfigContants.TYPE] // 请求类型
        let method = HttpConfig.config[command][HttpConfigContants.METHOD]
        let timeOut =  Number(HttpConfig.config[command][HttpConfigContants.TIMEOUT] || 15) * 1000 // 请求超时时间

        return new Promise<HttpResultData>((resolve, reject) => {
            
            if (requestType == HttpRequestType.POST) {
                let postData = HttpData.getPostData(method.toString(), params)
                
                HttpRequest.post(url, params, postData, timeOut, (resultCode:HttpEvent, value)=>{
                    let resultData = new HttpResultData();
                    resultData.setIsSuccess(resultCode === HttpEvent.SUCCESS)
                    resultData.formatData(value)
                    resolve(resultData)
                }, null, HttpData.getHeader());
                
                
                
            } else {
                  
                HttpRequest.get(url, params, timeOut, (resultCode:HttpEvent, value)=>{
                    let resultData = new HttpResultData();
                    resultData.setIsSuccess(resultCode === HttpEvent.SUCCESS)
                    resultData.formatData(value)
                    resolve(resultData)
                }, null, HttpData.getHeader());
            }
            
            
        });
    }



    private static _getUrl(command: HttpCmd): string {
        if (HttpConfig[command]) {
            return HttpConfig[command][HttpConfigContants.URL]
        }
        return HttpData.getUrl()
    }


}
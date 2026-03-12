import { log } from "cc";

export class HttpResultData {
    private declare _isSuccess: boolean; // 请求是否成功
    private declare _resultCode: any; // 请求返回状态码，0:表示成功，其他错误码需要与php约定
    private declare _response: any; // 请求返回结果

    public get isSuccess(): boolean {
        return this._isSuccess || false;
    }
    public get resultCode(): number {
        return this._resultCode || 0;
    }

    public get response():any {
        return this._response;
    }

    setIsSuccess(isSuccess:boolean) {
        this._isSuccess = isSuccess;
    }
    
    formatData(data:any){
        try {
            data = JSON.parse(data);
            this._resultCode = data.code
            this._response = data.ret
        } catch (error) {
            log(error, data)
        }
    }
}
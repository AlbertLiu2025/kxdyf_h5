import { DEBUG } from "cc/env";
import { Md5 } from "framework/utils/Md5";

export class HttpData {
    static api : string = "0";
    static sid : string = "13";
    static unid : string = "534";
    static langtype : number = 0;
    static version :string = "1.0.0";
    static encodeKey : string = "M";

    static mid : number = 0;
    static mtkey : string = "";
    static nick : string = "";
    static declare authorization: string;
    
    static httpUrlRelease: string = 'https://pclpthpk03.boyaagame.com/texas/api/h5.php';
    static http_url:string = this.httpUrlRelease;
    static cdn: string = "https://pclpthpk04-static.boyaagame.com/"
    static shareUrl: string = 'https://web3-h5.boyaa.com/webShare/index.html';
    static sharePhpUrl: string = 'https://web3-h5.boyaa.com/webShare/share.php';

    public static getCdnImages() : string {
        return this.cdn + "images/"
    }

 

    static getUrl() {
        return this.http_url
    }

    static setUrl(url) {
        if( url == undefined || url==null || url == '' ) {
            this._updateUrls(!DEBUG)
        } else {
            if (DEBUG) {
                this._updateUrls(url === this.httpUrlRelease)
            } else {
                this._updateUrls(true);
            }            
        }
       
   }

    private static _updateUrls(isRelease: boolean) {
        if(isRelease) {
            this.http_url = this.httpUrlRelease;
            this.shareUrl = 'https://www.boyaatexas.com/webShare/index.html';
            this.sharePhpUrl = 'https://www.boyaatexas.com/webShare/share.php';
        } else {
            this.http_url = 'https://texas-demo-13.boyaa.com/texas/api/h5.php'
            this.shareUrl = 'https://web3-h5.boyaa.com/webShare/index.html';
            this.sharePhpUrl = 'https://web3-h5.boyaa.com/webShare/share.php';
        }
    }



    public static getHeader():any {
        let header = {}
        header['Content-Type'] = "application/x-www-form-urlencoded"
        header['X-API-VER'] = "8"
        if (this.authorization != null) {
            header['Authorization'] = this.authorization

        }
        return header
    }

    public static getPostData(method:string, param:any):string {
        let key:string = "";
        let params = {}
        for ( key in param) {
            if ( param[key] != null){
                params[key] = param[key]
            }
        }
        
        let postData =  {}
        postData['Target'] = method;
        postData['Content'] = {
            'mid': this.mid,
            'sid' : this.sid,
            'unid' : this.unid,
            'api' : this.api,
            'langtype' : this.langtype,
            'version' : this.version,
            'platform' : 'h5',
            'param' : params,
            'mtkey' : this.mtkey,
        }
        postData['Content']["sig"] = Md5(this.joins(postData['Content'], this.mtkey, this.encodeKey));
        return "data=" + encodeURIComponent(JSON.stringify(postData))
    }

    private static joins(arg:any, mtkey:string, skey:string ):string
    {
        let str:string = skey;   
        if (typeof (arg) == "boolean" || ( arg == null) || (arg == undefined)) {
                str += '';
        }else if (  typeof (arg) == "string" ||  typeof(arg) =="number") {
            str += 'T' + mtkey +  arg.toString().replace(/[^0-9a-zA-Z]/ig, '');
        }else{
            let keys:any[] = [];
            let key:string = "";
            for ( key in arg) {
                keys.push( key);
            }
            keys.sort();//控制按键名排序
            for (let  i:number = 0; i < keys.length; i++) {
                str += (   keys[i] + "=" + this.joins( arg[keys[i]], mtkey, skey)   );
            }
        }
        return str;
    }
}
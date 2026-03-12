import {  _decorator } from 'cc';
// import { HttpRequest } from '../../../games/slots/slot_seven/scenes/slot/framework/network/HttpRequest';
import { HttpResultData } from 'common/net/Http/HttpResultData';
import { NetManager } from 'common/net/Http/NetManager';
import { HttpCmd } from 'common/net/Http/HttpCmd';
import { log } from 'cc';
import { gAccountData } from 'common/data/AccountData/AccountData';
import { HttpData } from 'common/net/Http/HttpData';
import { EventDispatcher } from 'framework/event/EventDispatcher';
import { LogicEvent } from 'common/event/LogicEvent';
import { ToastManager } from 'common/manager/ToastManager';
import { PopupManager } from 'common/base/PopupManager';
import { PopupId } from 'common/data/config/PopupConfig';
import { assetManager } from 'cc';
import { director } from 'cc';
import { sys } from 'cc';
import { Localization } from 'common/localization/Localization';
import { kSocketManager } from 'framework/net/socket/SocketManager';
import { PhpSocketCmd } from 'framework/net/socket/PhpSocketCmd';

const { ccclass, property, menu } = _decorator;

@ccclass('LoginCtr')
export class LoginCtr  {

    private _registerAutoLogin : boolean = false; //

    private _hasInitFBSDK: boolean = false;
    private _hasInitAppleSdk: boolean = false;
    private _hasInitGoogleSdk: boolean = false;

    constructor() {
    
    }

    async requestGuestLogin() {
        let params = {
        }

        let resultData:HttpResultData = await NetManager.doRequest(HttpCmd.LoginGuest, params)
        if (resultData.isSuccess && resultData.resultCode == 0) {
            let response = resultData.response;
            console.log('response', response)

        }

    }

    requestFBReLogin() {
        FB.login(function(response) {
            if (response.authResponse) {
             log('Welcome!  Fetching your information.... ');
             this.requestLogin(3,0,0,"","",response.authResponse.userID,response.authResponse.accessToken)
            } else {
             log('User cancelled login or did not fully authorize.');
            }
        }.bind(this));
    }

    requestFBLogin() {
        if (typeof FB === "undefined") {
            ToastManager.showToast(Localization.getString('login_fb_sdk_fail'))
            return
        }

        if(!this._hasInitFBSDK) {
            this._hasInitFBSDK = true
            FB.init({
                appId            : '1864015370530649',
                xfbml            : true,
                version          : 'v19.0'
              });
        }
   
        FB.getLoginStatus(function(response) {
            if (response.status === 'connected') {
              // the user is logged in and has authenticated your
              // app, and response.authResponse supplies
              // the user's ID, a valid access token, a signed
              // request, and the time the access token 
              // and signed request each expire
              var uid = response.authResponse.userID;
              var accessToken = response.authResponse.accessToken;
              this.requestLogin(3,0,0,"","",uid,accessToken)
            } else if (response.status === 'not_authorized') {
              // the user is logged in to Facebook, 
              // but has not authenticated your app
             
                this.requestFBReLogin()

            } else {
                this.requestFBReLogin()
              // the user isn't logged in to Facebook.
            }
           }.bind(this));
    }

    async requestAppleLogin() {

    //     if (typeof AppleID === "undefined") {
    //         ToastManager.showToast(Localization.getString('login_apple_sdk_fail'))
    //         return
    //     }

    //     if(!this._hasInitAppleSdk) {
    //         this._hasInitAppleSdk = true;
    //         AppleID.auth.init({
    //             clientId : 'com.boyaatexas',
    //             scope : 'name',
    //             redirectURI : 'https://www.boyaatexas.com',
    //             state : 'STATE',
    //             usePopup : false
    //         });
    //     }
   
    //     try {
    //         const data = await AppleID.auth.signIn()
    //         // Handle successful response.
    //         log('code',data.authorization.code)
    //         log('id_token',data.authorization.id_token)
    //         this.requestLogin(4,0,0,"","",data.authorization.code,data.authorization.id_token)
    //    } catch ( error ) {
    //         // Handle error.
    //         log(error)
    //    }
       
    }


    async requestGoogleLogin() {

        // if (typeof google === "undefined") {
        //     ToastManager.showToast('load google sdk fail')
        //     return
        // }
   
        // if(!this._hasInitGoogleSdk) {
        //     this._hasInitGoogleSdk = true
        //     google.accounts.id.initialize({
        //         client_id: '6739437668-r4o76prn2gktsm68pm37cucve1263ops.apps.googleusercontent.com',
        //         callback: (evm)=>{
        //             log(evm)
        //             this.requestLogin(5,0,0,"","",evm.clientId,evm.credential)
        //         }
        //       });
        // }
        

        //   google.accounts.id.prompt((notification) => {

        //     if (notification.isNotDisplayed() || notification.isSkippedMoment()) {

        //         // try next provider if OneTap is not displayed or skipped

        //         google.accounts.id.prompt();

        //         console.log(notification);

        //         google.accounts.id.disableAutoSelect();//退出执行，防止死循环

        //     }

        // });
       
    }



    async handleSignMessage(message, publicAddress) {
        // return new Promise((resolve, reject) =>  
        //   web3.personal.sign(
        //     'hello world',
        //     publicAddress,
        //     (err, signature) => {
        //       if (err) {
        //       }
        //       return resolve({ publicAddress, signature });
        //     }
        //   )
        // );
      }

    async requestFoxLogin() {
        // if(typeof window.ethereum === 'undefined' || typeof window.ethereum.isMetaMask === 'undefined') {
        //     ToastManager.showToast('请安装 MetaMask');
        //     return
        // }
        // ethereum.request({method:'eth_requestAccounts'})
        // .catch(function (reason) {
        //     ToastManager.showToast(reason);
        // } ).then(function (accounts){
        //     console.log('account',accounts);
        //     const account = accounts[0]
        //     console.log('success');
        //     let a = this.handleSignMessage('hello world',account)
        //     log(a)
        //     // web3.eth.personal.sign(web3.utils.utf8ToHex('您好 区块链'+sys.now() ,account,(err,msg)=>{
        //     //     if(err) {
        //     //         console.log(err)
        //     //         return 
        //     //     }
        //     //     console.log(msg)
                
        //     // })
        // }.bind(this))
        
       
    }


    async requestLogin(ty,acode, phone,email,password,fbid,fbtoken) {
        // //this._registerAutoLogin = true
        let params = {
            type:ty,
            area_code:acode,
            phone:phone,
            email:email,
            password:password,
            sitemid:fbid,
            token:fbtoken
        }

        let resultData:HttpResultData = await NetManager.doRequest(HttpCmd.Login, params)
        if (resultData.isSuccess && resultData.resultCode == 0) {
            let response = resultData.response;
            console.log('response', response)

            let mid = Number(response.mid)
            if (mid > 0) {
                gAccountData.parseLoginData(response);
                NetManager.doRequest(HttpCmd.SystemInit, {})
                EventDispatcher.dispatch(LogicEvent.LOGIN_SUCCESS);
                if(this._registerAutoLogin) {
                    this._registerAutoLogin = false 
                    // PopupManager.show(PopupId.REGISTER_SUCCESS)
                }

                
            } else {
                ToastManager.showToast( resultData.response.message);
                EventDispatcher.dispatch(LogicEvent.LOGIN_FAIL);
            }

        } else {
            ToastManager.showToast(resultData.response.message);
            EventDispatcher.dispatch(LogicEvent.LOGIN_FAIL);
        }
    }

    getGoogleToken(params) {
        let grecaptcha = undefined;
        if(grecaptcha != undefined) {
            //  grecaptcha.ready(function() {
            //      grecaptcha.execute('6Le0_HgpAAAAAC0cfWJEmPkFnTQx-lHRIjZ9O048', {action: 'submit'}).then(function(token) {
            //          gAccountData.reCAPTCHA_pass = true
            //          gAccountData.gtoken = token
            //          params.gtoken= token;
            //          log('token='+token)
            //          this.doRequestPhoneCheckCode(params)
                    
            //      }.bind(this));
            //    }.bind(this));
         } else {
            this.doRequestPhoneCheckCode(params)
        }

       }

       async doRequestPhoneCheckCode(params) {
        // let resultData:HttpResultData = await NetManager.doRequest(HttpCmd.SendCode, params)
        // if (resultData.isSuccess && resultData.resultCode == 0) {
        //     let response = resultData.response;
        //     console.log('response', response)
        //     EventDispatcher.dispatch(LogicEvent.LOGIN_SEND_CODE_RESULT,true,params.from)
        // } else {
        //     ToastManager.showToast(resultData.response.message);
        //     EventDispatcher.dispatch(LogicEvent.LOGIN_SEND_CODE_RESULT,false,params.from)
        // }

        let param_data = params;

        // kSocketManager.sendMsg(PhpSocketCmd.PHP_LOGIN_SENDEMAILCODE,param_data);
        
       }

     requestPhoneCheckCode(ty,fr,acode, phone,email,password) {
        // let params = this._codeParams
        let params = {
            type:ty,
            from:fr,
            area_code:acode,
            phone:phone,
            email:email,
            password:password,
            gtoken:'',
            send_type:ty,
        }

        this.getGoogleToken(params)
    }

    async requestRegister(ty,acode, phone,email,password,code) {
        let params = {
            type:ty,
            area_code:acode,
            phone:phone,
            email:email,
            password:password,
            code:code
        }

        let resultData:HttpResultData = await NetManager.doRequest(HttpCmd.Register, params)
        if (resultData.isSuccess ) {
            let response = resultData.response;
            log('response', response);
            if(resultData.resultCode == 0) {
                this._registerAutoLogin = true
                this.requestLogin(ty,acode,phone,email,password,0,"");
            } else  {
                ToastManager.showToast( resultData.response.message);
            }
        }
    }

    async requestModifyUserInfo(gender: number, nickName: string) {


    //     let params = {
    //         mnick:nickName,
    //         mgender:gender,
    //     }

    //     let resultData:HttpResultData = await NetManager.doRequest(HttpCmd.ModifyUserInfo, params)
    //     if (resultData.isSuccess ) {
    //         let response = resultData.response;
    //         log('response', response);

    //         EventDispatcher.dispatch(LogicEvent.CHANGE_NAME_SUCCESS)

    //         if(resultData.resultCode != 0) {
    //             ToastManager.showToast( resultData.response.message);
    //         }
    //         // assetManager.loadBundle('hall', function (err, bundle) {
         
    //         // if (err) {
    //         //     return console.error(err);
    //         // }
    //         //  bundle.loadScene('hallScene', function (err, scene) {
    //         //      log('run TestHallScene')
    //         //      director.runScene(scene);
    //         //  });
  
    //    // });
           
    //     }
    }


    async requestFindPassword(ty,acode, phone,email,password,code) {


        // let params = {
        //     type:ty,
        //     area_code:acode,
        //     phone:phone,
        //     email:email,
        //     password:password,
        //     code:code
        // }

        // let resultData:HttpResultData = await NetManager.doRequest(HttpCmd.FindPassword, params)
        // if (resultData.isSuccess ) {
        //     let response = resultData.response;
        //     log('response', response);
        //     if(resultData.resultCode == 0) {
                
        //         EventDispatcher.dispatch(LogicEvent.FIND_PASSWORD_SUCCESS)
        //        // ToastManager.showToast(Localization.getString('login_find_successs'));
        //     } else  {
        //         ToastManager.showToast( resultData.response.message);
        //     }
        // }
    }

}

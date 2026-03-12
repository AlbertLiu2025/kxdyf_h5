import { director } from 'cc';
import { log } from 'cc';
import { sys } from 'cc';
import { _decorator, Button, Component, Node, Sprite } from 'cc';
import { LogicEvent } from 'common/event/LogicEvent';
import { HttpCmd } from 'common/net/Http/HttpCmd';
import { HttpData } from 'common/net/Http/HttpData';
import { HttpResultData } from 'common/net/Http/HttpResultData';
import { NetManager } from 'common/net/Http/NetManager';
import { EventDispatcher } from 'framework/event/EventDispatcher';
import { gAccountData } from './AccountData';
import { UserField } from 'common/consts/ServerConst';
import { ToastManager } from 'common/manager/ToastManager';
import { LocalStorage } from 'framework/localStorage/LocalStorage';
import { Localization } from 'common/localization/Localization';
import { kLoginLogic } from 'modules/login/control/loginLogic';
import { kLoginDataInterface } from 'modules/login/data/LoginDataInterface';
import { eLoginState } from 'modules/login/data/LoginConstants';
import { kSocketManager } from 'framework/net/socket/SocketManager';


const { ccclass, property } = _decorator;

@ccclass('AccountDataManager')
export class AccountDataManager  {
   
    static init() {
        EventDispatcher.register(LogicEvent.LOGIN_LOGOUT,AccountDataManager.onLogout,AccountDataManager);
        EventDispatcher.register(LogicEvent.LOGIN_CHANGE_NAME_AND_ENTER,AccountDataManager.onEventChangeNameAndEnter,AccountDataManager);
    }

    static release() {
        EventDispatcher.unregister(LogicEvent.LOGIN_LOGOUT,AccountDataManager.onLogout,AccountDataManager);
        EventDispatcher.unregister(LogicEvent.LOGIN_CHANGE_NAME_AND_ENTER,AccountDataManager.onEventChangeNameAndEnter,AccountDataManager);
    }

    static show(popupId: number, ...arg) {
      
    }

    static onLogout() {
      console.log('onLogout')
      sys.localStorage.setItem("authorization","")
      AccountDataManager.requestGuestLogin(null);
    }


    static logout(){
        kLoginDataInterface.setLoginState(eLoginState.None);
        kLoginDataInterface.setIsLogout(true);
        kSocketManager.closeSocket();
        kLoginDataInterface.setLastLoginInfo({});
        // sys.localStorage.setItem("lastCid","");
    }

    static onEventChangeNameAndEnter(args) {
        console.log('onEventChangeNameAndEnter')
        AccountDataManager.requestModifyUserInfo(args[0]?0:1,args[1])
    }
    


    static  async requestModifyUserInfo(gender: number, nickName: string) {


        let params = {
            mnick:nickName,
            mgender:gender,
        }

        let resultData:HttpResultData = await NetManager.doRequest(HttpCmd.ModifyUserInfo, params)
        if (resultData.isSuccess&& resultData.resultCode==0 ) {
            let response = resultData.response;
            console.log('response', response);

            gAccountData.nick = nickName
            gAccountData.gender = gender
            gAccountData.icon = response.micon
            EventDispatcher.dispatch(LogicEvent.CHANGE_NAME_SUCCESS)
           
        } else {
            ToastManager.showToast(Localization.getString('change_name_fail')+resultData.resultCode)
        }
    }

    static async  requestAutoLogin(callback) {

        let jwt = sys.localStorage.getItem("authorization")
        HttpData.authorization = jwt

        if(jwt != "") {
            let params = {
                jwt:jwt,
            }
    
            let resultData:HttpResultData = await NetManager.doRequest(HttpCmd.Login, params)
            if (resultData.isSuccess && resultData.resultCode == 0) {
                let response = resultData.response;
                console.log('response', response)
    
                let mid = Number(response.mid)
                if (mid > 0) {
                    gAccountData.parseLoginData(response);
                    NetManager.doRequest(HttpCmd.SystemInit, {})
                    // let field1 = UserField.USER_FIELD_TABLE_TYPE | UserField.USER_FIELD_TABLE_ID | UserField.USER_FIELD_PLAY_STATUS
                    // let param = {
                    //     uid: gAccountData.uid,
                    //     fields:[field1],
                    // }
                    // let sysResultData:HttpResultData = await NetManager.doRequest(HttpCmd.GetUserInfo, param)
                    // if (sysResultData.isSuccess && sysResultData.resultCode == 0) {
                    //     let response = sysResultData.response;
                    //     gAccountData.parseUserInfo(response)
                    // }
                    //this.toHall()
                    if(callback) {
                        callback()
                    }
                    EventDispatcher.dispatch(LogicEvent.LOGIN_SUCCESS)
    
                } else {
                    sys.localStorage.setItem("authorization","")
                    this.requestGuestLogin(callback)
                }
    
            } else {
                sys.localStorage.setItem("authorization","")
                this.requestGuestLogin(callback)
            }
        } else {
            this.requestGuestLogin(callback)
        }
    }

    static async  requestGuestLogin(callback) {
        let t = (sys.now()*1000+ Math.floor(Math.random()*1000)).toString()
        let fg = sys.localStorage.getItem('guestFinger')
        if(t == fg || fg == null){
            sys.localStorage.setItem('guestFinger',t)
            fg = t
        } 
        let params = {
            finger : fg 
        }

        console.log('requestGuestLogin')
        let resultData:HttpResultData = await NetManager.doRequest(HttpCmd.LoginGuest, params)
        if (resultData.isSuccess && resultData.resultCode == 0) {
            let response = resultData.response;
            console.log('response', response)
            let mid = Number(response.mid)
            if (mid > 0) {
                gAccountData.parseGuestLoginData(response)
                if(callback) {
                    callback()
                }
                EventDispatcher.dispatch(LogicEvent.LOGIN_SUCCESS)
            }
        }
       
        console.log('requestGuestLogin 2')
    }


    static async  requestBoyaaLimited(callback) {
        let params = {
     
        }

        console.log('requestBoyaaLimited')
        let resultData:HttpResultData = await NetManager.doRequest(HttpCmd.BoyaaLimited, params)
        if (resultData.isSuccess && resultData.resultCode == 0) {
            let response = resultData.response;
            console.log('response', response)
           
            gAccountData.parseBoyaaLimitedData(response)
            if(callback) {
                callback()
            }
            
        }
       
    }
    
}




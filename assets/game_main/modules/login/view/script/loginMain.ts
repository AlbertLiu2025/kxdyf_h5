import { sys } from 'cc';
import { _decorator, Component, Node } from 'cc';
import { BasePopup } from 'common/base/BasePopup';
import { PopupManager } from 'common/base/PopupManager';
import { PopupId } from 'common/data/config/PopupConfig';
import { LogicEvent } from 'common/event/LogicEvent';
import { EventDispatcher } from 'framework/event/EventDispatcher';
import { PhpSocketCmd } from 'framework/net/socket/PhpSocketCmd';
import { LoginCtr } from 'modules/login/control/LoginCtr';
import { kLoginLogic } from 'modules/login/control/loginLogic';
import { kLoginDataInterface } from 'modules/login/data/LoginDataInterface';
const { ccclass, property } = _decorator;

@ccclass('loginMain')
export class loginMain extends BasePopup {

    private m_completeCallback: Function = null;
    private _isLoinging: boolean = false;
    private loginCtr: LoginCtr = null;


    protected onLoad(): void {
        super.onLoad();
        this.loginCtr = new LoginCtr();
        EventDispatcher.register(LogicEvent.LOGIN_SUCCESS, this.onLoginSuccess, this);
    }

    protected onDestroy(): void {
        super.onDestroy();
        EventDispatcher.unregister(LogicEvent.LOGIN_SUCCESS, this.onLoginSuccess, this);
    }

    start() {

    }


    show(arg?: any): void {
        super.show(arg);

        this._isLoinging = false;

        let isAutoLogin = this.autoLogin();
        // console.log("loginMain show ~ ~", isAutoLogin)
        this.childIsShow(isAutoLogin);

    }


    private childIsShow(isAutoLogin: boolean) {
        this.node.getChildByName("mask").active = !isAutoLogin;
        this.node.getChildByName("content").active = !isAutoLogin;
    }

    //自动登录  目前只有上次有cid就自动登
    autoLogin() {
        //改成默认就游客登录
        // let lastCid = sys.localStorage.getItem("lastCid") == '';

        let isLogout = kLoginDataInterface.getIsLogout();

        let isAutoLogin = isLogout == false;
        if (isAutoLogin) {
            this.requestAutoLogin();
        }else{
            kLoginDataInterface.setIsLogout(false);
        }

        return isAutoLogin;
    }


    setCompleteCall(callback: Function) {
        this.m_completeCallback = callback;
    }

    onLoginSuccess() {
        this._isLoinging = false;
    }


    private requestAutoLogin() {
        if (this._isLoinging)
            return
        this._isLoinging = true;
        kLoginLogic.requestAutoLogin();
    }


    onBtn_click(event: any, data: string) {
        let name = event.target.name;

        switch (name) {
            case 'btn_back':
                break;
            case 'btn_phone':
                PopupManager.show(PopupId.LOGIN_PHONE_EMAIL, { type: 'phone' })
                break;
            case 'btn_email':
                PopupManager.show(PopupId.LOGIN_PHONE_EMAIL, { type: 'email' })
                break;
            case 'btn_guest':
                kLoginLogic.requestGuestLogin();
                break;
            case 'btn_telegram':
                break;
            case 'btn_register':
            case "rich_register":
                PopupManager.show(PopupId.REGISTER, { type: 'phone' })
                break;
            case 'btn_google':
                break;
            case 'btn_facebook':
                this.loginCtr.requestFBLogin();
                break;
            default:
                break;
        }
    }



}



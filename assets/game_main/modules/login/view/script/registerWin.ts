import { sys } from 'cc';
import { ScrollView } from 'cc';
import { instantiate } from 'cc';
import { EditBox } from 'cc';
import { Label } from 'cc';
import { _decorator, Component, Node } from 'cc';
import { BasePopup } from 'common/base/BasePopup';
import { PopupManager } from 'common/base/PopupManager';
import { PopupId } from 'common/data/config/PopupConfig';
import { LogicEvent } from 'common/event/LogicEvent';
import { ToastManager } from 'common/manager/ToastManager';
import { EventDispatcher } from 'framework/event/EventDispatcher';
import { PhpSocketCmd } from 'framework/net/socket/PhpSocketCmd';
import { Md5 } from 'framework/utils/Md5';
import { kLoginLogic, LoginLogic } from 'modules/login/control/loginLogic';
import { loginType, uType } from 'modules/login/data/LoginConstants';
import { kLoginDataInterface } from 'modules/login/data/LoginDataInterface';
import { loginScrollPhoneCode } from './loginScrollPhoneCode';
import { Button } from 'cc';
import { LoginCtr } from 'modules/login/control/LoginCtr';
import { CheckCodeConfig } from 'modules/login/data/LoginConfig';
import { Sprite } from 'cc';
import { Utils } from 'framework/utils/Utils';
import { Vec3 } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('registerWin')
export class registerWin extends BasePopup {

    @property(Node)
    n_scroll_phone_code: Node = null;

    @property(Node)
    n_phoneHead: Node = null;

    @property(Node)
    n_phone_bg: Node = null;

    @property(Label)
    lbl_code: Label = null;

    @property(Label)
    lbl_send: Label = null;

    @property(Label)
    lbl_account: Label = null;

    @property(EditBox)
    ed_email: EditBox = null;

    @property(EditBox)
    ed_password: EditBox = null;

    @property(EditBox)
    ed_phone: EditBox = null;

    @property(EditBox)
    ed_verificationCode: EditBox = null;

    @property(Button)
    btn_send_code: Button = null;

    private m_type_str: string = '';

    private loginCtr: LoginCtr = null;


    initEvents() {
        // this._eventFuncMap =  Object.create(null);
        // this._eventFuncMap[LogicEvent.LOGIN_SEND_CODE_RESULT] = [this.onEventSendCodeResult,this]
    }

    protected onLoad(): void {
        super.onLoad();
        this.loginCtr = new LoginCtr();
        kLoginLogic.setObserver(this);
    }

    onDestroy() {
        super.onDestroy();
        kLoginLogic.clearObserver(this);
    }

    start() {
    }


    show(arg?: any): void {
        super.show(arg);
        this.chooseType(arg.type);
        this.schedule(this.update_code_time, 1);
    }

    private initPhoneCode() {
        let str = this.lbl_code.string;
        let ts = this.n_scroll_phone_code.getComponent(loginScrollPhoneCode);
        ts.initCom(1, str.trim(),
            (data, type) => {
                this.hideChoosePannel();
                this.lbl_code.string = "+" + data.code;
            },null
        );
    }

    private chooseType(type: string) {
        this.m_type_str = type;
        this.ed_email.node.active = this.m_type_str == 'email';
        this.n_phone_bg.active = this.m_type_str == 'phone';
        this.lbl_account.string = this.m_type_str == 'email' ? '電郵號碼' : "手機號碼";
    }


    private register_login() {
        let phone = this.ed_phone.string.trim();
        let password = this.ed_password.string.trim();
        let email = this.ed_email.string.trim();
        let code = this.ed_verificationCode.string.trim();
        let zone = this.lbl_code.string.trim();

        if (this.m_type_str == 'phone') {
            if (!phone || !password || !code) {
                ToastManager.showToast('輸入信息不能為空');
                return
            }
            let pwd = password;
            kLoginLogic.requestHkRegPhone(phone, 0, pwd, code, -1, null, zone);
            return
        } else {
            if (!email || !password || !code) {
                ToastManager.showToast('輸入信息不能為空');
                return
            }
            
            if(!Utils.isValidEmail(email)){
                ToastManager.showToast('電郵格式不正確');
                return
            }
            
            let pwd = password;
            kLoginLogic.requestEmailReg(email, code, pwd, 2);
            return
        }
        // this.loginCtr.requestRegister(ty,acode,phone,email,password,code);
    }


    onRegPhoneCallBack(args: any) {
        console.log("---------------onRegPhoneCallBack:", args)
        this.autoLogin(args);
    }

    onGetEmailReg(args: any) {
        console.log("---------------onGetEmailReg:", args)
        this.autoLogin(args);
    }

    private autoLogin(args: any) {
        if (args.isSure) {
            let lType = loginType.Notoken;
            let userType = uType.None;
            let in_extParam: any = Object.create(null);
            let in_param: any = Object.create(null);
            let phone = this.ed_phone.string.trim();
            let pwd = this.ed_password.string.trim();
            let email = this.ed_email.string.trim();

            if (this.m_type_str == 'phone') {
                lType = loginType.PhoneLogin;
                userType = uType.Phone;
                in_extParam.zone = this.lbl_code.string;
                in_param.flag = '0';
                in_param.phone = phone;
                in_param.pwd = pwd;
            } else {

                lType = loginType.EmailLogin;
                userType = uType.Email;
                in_param.flag = '0';
                in_param.email = email;
                in_param.pwd = pwd;
            }
            kLoginLogic.requestLoginParamData(lType, uType, in_param, in_extParam)
        } else {
            ToastManager.showToast(args.errInfo.extraInfo.msg)
        }
    }

    private send_code() {
        let ty = 2;
        let fr = CheckCodeConfig.REGISTER;
        let email = this.ed_email.string;
        let password = this.ed_password.string;
        let phone = this.ed_phone.string;
        let zone = this.lbl_code.string.trim();
        this.btn_send_code.interactable = false;
        if (this.m_type_str == 'phone') {
            // ty = 1;
            // let lbl_code = this.lbl_code.string.replace("+","");
            // acode = parseInt(lbl_code);
            kLoginLogic.checkIsPhoneRegister(phone, zone);
            // 
        } else {

            //邮件的检测接口好像有问题 一直返回报错 直接跳过
            // kLoginLogic.checkIsEmailRegister(email);
            //(1升级 2注册)
            kLoginLogic.requestEmailCode(email, 2);
        }
        // this.loginCtr.requestPhoneCheckCode(ty,fr,acode,phone,email,password);


    }

    public onCheckIsEmailRegisterCallBack(args) {
        console.log("---------------onCheckIsEmailRegisterCallBack:", args)
        if (args.isSure) {
            let email = args.phpRequestParam.email;
            kLoginLogic.checkIsEmailRegister(email);
        } else {
            this.btn_send_code.interactable = true;
            ToastManager.showToast(args.errInfo.extraInfo.msg)
        }
    }

    public onCheckIsPhoneRegisterCallBack(args) {
        console.log("---------------onCheckIsEmailRegisterCallBack:", args)
        if (args.isSure) {
            let phone = args.phpRequestParam.phone;
            let zone = args.phpRequestParam.zone;
            kLoginLogic.requestPhoneCode(phone, 1, zone);
        } else {
            this.btn_send_code.interactable = true;
            ToastManager.showToast(args.errInfo.extraInfo.msg)
        }
    }

    public onGetRegisteVerifyCode(args: any) {
        console.log("---------------onGetRegisteVerifyCode:", args)
        let str = '驗證碼發送成功';
        if (!args.isSuccess) {
            str = '驗證碼發送失敗';
        }
        ToastManager.showToast(str);
        this.dealSendCodeResult(args.isSuccess);
    }

    private update_code_time() {
        let endTime = sys.localStorage.getItem('lastCodeTime');
        let nowTime = new Date().getTime();
        if (!endTime || nowTime > endTime) {
            this.unschedule(this.update_code_time)
            this.resetSendCode();
            return
        }

        let grayscale = this.btn_send_code.getComponent(Sprite).grayscale;
        if (!grayscale)
            this.btn_send_code.getComponent(Sprite).grayscale = true;

        let s = Math.floor((endTime - nowTime) / 1000);
        this.lbl_send.string = `重新發送(${s}s)`;
    }

    private resetSendCode() {
        this.btn_send_code.interactable = true;
        this.lbl_send.string = '發送驗證碼';
        this.btn_send_code.getComponent(Sprite).grayscale = false;
    }

    private dealSendCodeResult(isSuccess: boolean) {
        if (isSuccess) {
            sys.localStorage.setItem('lastCodeTime', new Date().getTime() + 60 * 1000);
            this.schedule(this.update_code_time, 1);
        } else {
            this.btn_send_code.interactable = true;
        }
    }

    private touch_delete(){
        this.ed_email.string = '';
        this.ed_password.string = '';
        this.ed_phone.string = '';
    }

    private hideSanjiao(){
        let n_sanjiao = this.node.getChildByPath('content/n_phoneBG/n_phoneHead/sanjiao2');
        let sacle = new Vec3(1, 1, 1);
        n_sanjiao.scale = sacle;
    }


    private hideChoosePannel(){
        if (this.n_scroll_phone_code.active){
            this.n_scroll_phone_code.active = false;
            this.hideSanjiao();
        }
    }

    private showChoosePannel(type: number) {
        let isShow = !this.n_scroll_phone_code.active;
        this.n_scroll_phone_code.active = isShow;
        let n_sanjiao = this.node.getChildByPath('content/n_phoneBG/n_phoneHead/sanjiao2');
        let y = isShow ? -1 : 1;
        n_sanjiao.scale = new Vec3(1, y, 1);

        if (isShow) {
            this.initPhoneCode();
        }
    }


    onBtn_click(event: any, data: string) {
        let name = event.target.name;

        switch (name) {
            case 'btn_back':
                this.hideChoosePannel();
                this.hidden();
                break;
            case 'btn_register_login':
                this.register_login();
                break;
            case 'btn_regist':
                PopupManager.show(PopupId.REGISTER, { type: this.m_type_str })
                break;
            case 'n_phoneHead':
                this.showChoosePannel(1);
                break;
            case 'btn_send_code':
                this.send_code();
                break
            case 'btn_phoneDelete':
                this.touch_delete();
                break;
                break;
            case 'btn_emailDelete':
                this.touch_delete();
                break;
            case 'mask':
                this.hideChoosePannel();
                break;
            default:
                break;
        }
    }



}



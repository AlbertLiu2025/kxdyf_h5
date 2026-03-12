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
import { CheckCodeConfig } from 'modules/login/data/LoginConfig';
import { Sprite } from 'cc';
import { Utils } from 'framework/utils/Utils';
import { Vec3 } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('forgetWin')
export class forgetWin extends BasePopup {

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
    lbl_tips: Label = null;

    @property(Label)
    lbl_account: Label = null;

    @property(Label)
    lbl_title_tips: Label = null;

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

    private m_cur_step: number = 0;



    initEvents() {
        // this._eventFuncMap =  Object.create(null);
        // this._eventFuncMap[LogicEvent.LOGIN_SEND_CODE_RESULT] = [this.onEventSendCodeResult,this]
    }

    protected onLoad(): void {
        super.onLoad();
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
        this.m_cur_step = 0;
        this.m_type_str = type;
        this.syncStatus();

    }

    private syncStatus() {

        this.lbl_title_tips.node.parent.active = this.m_cur_step == 0;
        this.lbl_account.string = this.m_type_str == 'email' ? '電郵號碼' : "手機號碼";
        this.lbl_title_tips.string = this.m_type_str == 'phone' ? '通過手機驗證找回' : '通過電郵驗證找回'
        this.ed_email.node.active = this.m_type_str == 'email' && this.m_cur_step == 0;
        // this.ed_phone.node.active = this.m_type_str == 'phone' && this.m_cur_step == 0;
        this.n_phone_bg.active = this.m_type_str == 'phone' && this.m_cur_step == 0;

        this.lbl_tips.node.parent.active = this.m_cur_step == 1;
        this.ed_password.node.parent.active = this.m_cur_step == 1;

        console.log("syncStatus:", this.ed_password.node)

        this.ed_verificationCode.node.active = this.m_cur_step == 1;

        let email = this.ed_email.string.trim() || "";
        let phone = this.lbl_code.string + this.ed_phone.string.trim() || "";
        this.lbl_tips.string = this.m_type_str == 'email' ? `已向${email}發送驗證碼` : `已向${phone}發送驗證碼`

        this.node.getChildByPath('content/lbl_password').active = this.m_cur_step == 1;
        this.node.getChildByPath('content/lbl_verificationCode').active = this.m_cur_step == 1;
    }


    private nextStep() {
        this.m_cur_step = 1;
        this.syncStatus();
    }

    private checkIsAccount() {
        let phone = this.ed_phone.string.trim();
        let zone = this.lbl_code.string.trim();
        let email = this.ed_email.string.trim();

        if (this.m_type_str == 'phone') {
            if (!phone) {
                ToastManager.showToast('輸入信息不能為空');
                return
            }

            kLoginLogic.checkIsPhoneRegister(phone, zone);
        } else {
            if (!email) {
                ToastManager.showToast('輸入信息不能為空');
                return
            }
            kLoginLogic.checkIsEmailRegister(email);
        }
    }

    onGetPhoneResetTokenCallBack(args) {
        console.log("---------------onRegPhoneCallBack:", args)
        if (args.isSure) {
            ToastManager.showToast('重置密碼成功');
            this.hidden();
        } else {
            ToastManager.showToast(args.errInfo.extraInfo.msg)
        }
    }

    onResetEmailPswdCallBack(args) {
        console.log("---------------onRegPhoneCallBack:", args)
        if (args.isSure) {
            ToastManager.showToast('重置密碼成功');
            this.hidden();
        } else {
            ToastManager.showToast(args.errInfo.extraInfo.msg)
        }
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
            kLoginLogic.requestPhoneResetToken(phone, zone, code, pwd);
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
            // kLoginLogic.requestEmailReg(email,code,pwd,2);
            kLoginLogic.requestEmailResetPswd(email, code, pwd, null);
            return
        }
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
            kLoginLogic.requestEmailRegisteVerifyCode(email);
        }
        // this.loginCtr.requestPhoneCheckCode(ty,fr,acode,phone,email,password);
    }

    onGetEmailRegisteVerifyCode(args) {
        this.onGetRegisteVerifyCode(args);
    }

    public onCheckIsEmailRegisterCallBack(args) {
        console.log("---------------onCheckIsEmailRegisterCallBack:", args)
        if (args.isSure) {
            let email = args.phpRequestParam.email;
            kLoginLogic.requestEmailRegisteVerifyCode(email);
        } else {
            this.btn_send_code.interactable = true;
            ToastManager.showToast(args.errInfo.extraInfo.msg)
        }
    }

    public onCheckIsPhoneRegisterCallBack(args) {
        console.log("---------------onCheckIsPhoneRegisterCallBack:", args)
        if (args.isSure) {
            ToastManager.showToast('手機號碼未注冊')
        } else {
            if (args.errInfo.extraInfo.type == 1039) {
                let phone = args.phpRequestParam.phone;
                let zone = args.phpRequestParam.zone;
                kLoginLogic.requestPhoneCode(phone, 0, zone);
            } else {
                ToastManager.showToast('手機號碼驗證失敗')
            }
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
            this.nextStep();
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
            this.node.getChildByPath('content/btn_register_login').active = true;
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
        this.node.getChildByPath('content/btn_register_login').active = !isShow;
    }


    onBtn_click(event: any, data: string) {
        let name = event.target.name;

        switch (name) {
            case 'btn_back':
                // let desType = this.m_type_str == 'phone' ? 'email' : 'phone';
                // this.chooseType(desType);
                this.hideChoosePannel();
                this.hidden();
                break;
            case 'btn_register_login':
                if (this.m_cur_step == 0) {
                    this.checkIsAccount();
                    // this.nextStep();
                } else {
                    this.register_login();
                }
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



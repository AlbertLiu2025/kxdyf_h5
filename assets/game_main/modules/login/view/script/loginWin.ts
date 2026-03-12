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
import { Utils } from 'framework/utils/Utils';
import { v2 } from 'cc';
import { v3 } from 'cc';
import { Vec3 } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('loginWin')
export class loginWin extends BasePopup {

    @property(Node)
    n_scroll_phone_code: Node = null;

    @property(Node)
    n_phoneHead: Node = null;

    @property(Node)
    n_phone_bg: Node = null;

    @property(Label)
    lbl_title: Label = null;

    @property(Label)
    lbl_account: Label = null;

    @property(Label)
    lbl_change: Label = null;

    @property(Label)
    lbl_code: Label = null;

    @property(EditBox)
    ed_email: EditBox = null;

    @property(EditBox)
    ed_password: EditBox = null;

    @property(EditBox)
    ed_phone: EditBox = null;


    private m_type_str: string = '';

    protected onLoad(): void {
        super.onLoad();
    }

    protected onDestroy(): void {
        super.onDestroy();
    }

    start() {

    }

    fillEditBox() {
        let histroy: any = kLoginDataInterface.getAccountHistory();
        console.log("histroyhistroyhistroy:", histroy)
        if (histroy) {
            this.ed_email.string = '';
            this.ed_phone.string = '';
            this.ed_password.string = '';

            if (this.m_type_str == 'email') {
                let fillHistory = kLoginDataInterface.getFillAcccountHistory('email');
                if (fillHistory.length) {
                    this.ed_email.string = fillHistory[0].email;
                    this.ed_password.string = kLoginDataInterface.getPsdByAccount(fillHistory[0].email);
                }
            } else if (this.m_type_str == 'phone') {

                let fillHistory = kLoginDataInterface.getFillAcccountHistory('phone');
                if (fillHistory.length) {
                    this.lbl_code.string = fillHistory[0].zone || "+86";
                    this.ed_phone.string = fillHistory[0].phone || "";
                    this.ed_password.string = kLoginDataInterface.getPsdByAccount(fillHistory[0].phone);
                }
            }
        }
    }


    show(arg?: any): void {
        super.show(arg);
        this.chooseType(arg.type);
        // this.initPhoneCode();
    }

    private initPhoneCode(type: number = 1) {
        let str = '';
        if (type == 1) {
            str = this.lbl_code.string;
        } else if (type == 2) {
            str = this.ed_phone.string;
        } else if (type == 3) {
            str = this.ed_email.string;
        }
        let ts = this.n_scroll_phone_code.getComponent(loginScrollPhoneCode);
        ts.initCom(type, str.trim(),
            (data, type) => {
                this.hideChoosePannel();
                if (type == 1) {
                    this.lbl_code.string = "+" + data.code;
                } else {
                    if (type == 2) {
                        this.ed_phone.string = data.phone;
                        this.lbl_code.string = data.zone;
                    } else if (type == 3) {
                        this.ed_email.string = data.email;
                    }
                    this.ed_password.string = data.password || data.loginPsd;
                }
            },
            () => {
                this.initPhoneCode(type);
            }
        );
    }

    private chooseType(type: string) {
        this.m_type_str = type;
        this.lbl_title.string = this.m_type_str == 'email' ? '電郵登入' : "手機登入";
        this.lbl_account.string = this.m_type_str == 'email' ? '電郵號碼' : "手機號碼";
        this.ed_email.node.active = this.m_type_str == 'email';
        this.n_phone_bg.active = this.m_type_str == 'phone';
        this.lbl_change.string = this.m_type_str == 'email' ? '切換到手機登入>>' : "切換到電郵登入>>";
        this.fillEditBox();
    }

    private login() {
        let lType = loginType.Notoken;
        let userType = uType.None;
        let in_extParam: any = Object.create(null);
        let in_param: any = Object.create(null);

        let phone = this.ed_phone.string.trim();
        let pwd = this.ed_password.string.trim();
        let email = this.ed_email.string.trim();

        if (this.m_type_str == 'phone') {

            if (!phone || !pwd) {
                ToastManager.showToast('輸入信息不能為空');
                return
            }

            lType = loginType.PhoneLogin;
            userType = uType.Phone;
            in_extParam.zone = this.lbl_code.string;
            in_param.flag = '0';
            in_param.phone = this.ed_phone.string;
            in_param.pwd = pwd;
        } else {

            if (!email || !pwd) {
                ToastManager.showToast('輸入信息不能為空');
                return
            }

            if (!Utils.isValidEmail(email)) {
                ToastManager.showToast('電郵格式不正確');
                return
            }

            lType = loginType.EmailLogin;
            userType = uType.Email;
            in_param.flag = '0';
            in_param.email = this.ed_email.string;
            in_param.pwd = pwd;
        }
        LoginLogic.getInstance().requestLoginParamData(lType, userType, in_param, in_extParam);
    }

    private touch_delete() {
        this.ed_email.string = '';
        this.ed_password.string = '';
        this.ed_phone.string = '';
    }

    private hideSanjiao() {
        let n_sanjiao = this.node.getChildByPath('content/n_phoneBG/n_phoneHead/sanjiao2');
        let n_sanjiao1 = this.node.getChildByPath('content/n_phoneBG/edit_phone/btn_phoneList/sanjiao1');
        let n_sanjiao2 = this.node.getChildByPath('content/edit_email/btn_emailList/sanjiao1');
        let sacle = new Vec3(1, 1, 1);
        n_sanjiao.scale = sacle;
        n_sanjiao1.scale = sacle;
        n_sanjiao2.scale = sacle;
    }

    private showChoosePannel(type: number) {
        let isShow = !this.n_scroll_phone_code.active;
        this.n_scroll_phone_code.active = isShow;
        let n_sanjiao: Node = null;
        if (type == 1) {
            n_sanjiao = this.node.getChildByPath('content/n_phoneBG/n_phoneHead/sanjiao2');
        } else if (type == 2) {
            n_sanjiao = this.node.getChildByPath('content/n_phoneBG/edit_phone/btn_phoneList/sanjiao1');
        } else if (type == 3) {
            n_sanjiao = this.node.getChildByPath('content/edit_email/btn_emailList/sanjiao1');
        }

        let y = isShow ? -1 : 1;
        n_sanjiao.scale = new Vec3(1, y, 1);

        if (isShow) {
            this.initPhoneCode(type);
        }
    }

    private hideChoosePannel() {
        if (this.n_scroll_phone_code.active) {
            this.n_scroll_phone_code.active = false;
            this.hideSanjiao();
        }
    }


    onBtn_click(event: any, data: string) {
        let name = event.target.name;

        switch (name) {
            case 'btn_back':
                this.hideChoosePannel();
                this.hidden();
                break;
            case 'btn_login':
                this.login();
                break;
            case 'btn_register':
            case "rich_register":
                PopupManager.show(PopupId.REGISTER, { type: this.m_type_str })
                break;
            case 'n_phoneHead':
                this.showChoosePannel(1);
                break;
            case 'btn_change':
                let desType = this.m_type_str == 'phone' ? 'email' : 'phone';
                this.chooseType(desType);
                break;
            case 'btn_forget':
                PopupManager.show(PopupId.FORGETWIN, { type: this.m_type_str })
                break;
            case 'btn_phoneDelete':
                this.touch_delete();
                break;
            case 'btn_phoneList':
                this.showChoosePannel(2);
                break;
            case 'btn_emailDelete':
                this.touch_delete();
                break;
            case 'btn_emailList':
                this.showChoosePannel(3);
                break;
            case 'btn_eye':
                this.ed_password.inputFlag = this.ed_password.inputFlag == 0 ? 5 : 0;
                break;
            case 'mask':
                this.hideChoosePannel();
                break;
            default:
                break;
        }
    }



}



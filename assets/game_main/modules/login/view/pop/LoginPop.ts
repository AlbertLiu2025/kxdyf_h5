import { Button } from 'cc';
import { EditBox } from 'cc';
import { Layout } from 'cc';
import { Label } from 'cc';
import { _decorator, Component, Node } from 'cc';
import { BasePopup } from 'common/base/BasePopup';
import { LogicEvent } from 'common/event/LogicEvent';
import { LoginCtr } from '../../control/LoginCtr';
import { Color } from 'cc';
import { PopupManager } from 'common/base/PopupManager';
import { PopupId } from 'common/data/config/PopupConfig';
import { ToastManager } from 'common/manager/ToastManager';
import { LoginRegister } from './LoginRegister';
import { instantiate } from 'cc';
import { Prefab } from 'cc';
import { PhoneItem } from './PhoneItem';
import { RegisterConfig } from 'modules/login/data/LoginConfig';
import { ScrollView } from 'cc';
import { EmailItem } from './EmailItem';
import { log } from 'cc';
import { Localization } from 'common/localization/Localization';
import { UITransform } from 'cc';
import { Vec3 } from 'cc';
import { tween } from 'cc';
import { Tween } from 'cc';
import { easing } from 'cc';
import { Sprite } from 'cc';
import { LoginNormal } from './LoginNormal';
import { LoginForget } from './LoginForget';
import { DEBUG } from 'cc/env';
import { View } from 'cc';
import { NodeUtils } from 'framework/utils/NodeUtil';
import { gAccountData } from 'common/data/AccountData/AccountData';
const { ccclass, property } = _decorator;

@ccclass('LoginPop')
export class LoginPop extends BasePopup {



    // 忘记密码
    @property(Node)
    NodeForget: Node = null!;

    // 登录和注册
    @property(Node)
    NodeLoginAndRegister: Node = null!;

    // 登录
    @property(Node)
    NodeLogin: Node = null!;

    // 注册
    @property(Node)
    NodeRegister: Node = null!;

    // 关闭
    @property(Button)
    BtnClose: Button = null!;

    // 登录
    @property(Button)
    BtnLogin: Button = null!;

    // 注册
    @property(Button)
    BtnRegister: Button = null!;

    // 登录
    @property(Label)
    LabelLogin: Label = null!;
    
    // 注册
    @property(Label)
    LabelRegister: Label = null!;

    //
    @property(Prefab)
    PrefabPhoneItem: Prefab = null!;

    //
    @property(Prefab)
    PrefabEmailItem: Prefab = null!;


    //
    @property(Layout)
    LayoutPhone: Layout = null!;

    //
    @property(Layout)
    LayoutEmail: Layout = null!;


    // 邮件 右边下拉框
    @property(ScrollView)
    ScrollViewPhone: ScrollView = null!;

    // 邮件 右边下拉框
    @property(ScrollView)
    ScrollViewEmail: ScrollView = null!;


    // 邮件 右边下拉框
    @property(Node)
    NodeScrollViewPhone: Node = null!;

    // 邮件 右边下拉框
    @property(Node)
    NodeScrollViewEmail: Node = null!;


    @property(Sprite)
    SpriteLogin1: Sprite = null!;

    @property(Sprite)
    SpriteLogin2: Sprite = null!;

    @property(Sprite)
    SpriteSign1: Sprite = null!;

    @property(Sprite)
    SpriteSign2: Sprite = null!;

    loginCtr : LoginCtr = null;

    labelCurPhonePre:Label = null;
    labelCurEmailSuffix:Label = null;

        
    initEvents() {
        log('LoginPop initEvents');
        this._eventFuncMap =  Object.create(null);
        this._eventFuncMap[LogicEvent.LOGIN_REGISTER] = [this.onEventRegister,this]
        this._eventFuncMap[LogicEvent.LOGIN_GET_CHECK_CODE] = [this.onEventGetCheckCode,this]
        this._eventFuncMap[LogicEvent.LOGIN_SIGN_IN] = [this.onEventLogin,this]
        this._eventFuncMap[LogicEvent.LOGIN_FB_SIGN_IN] = [this.onEventFBLogin,this]
        this._eventFuncMap[LogicEvent.LOGIN_APPLE_SIGN_IN] = [this.onEventAppleLogin,this]
        this._eventFuncMap[LogicEvent.LOGIN_GOOGLE_SIGN_IN] = [this.onEventGoogleLogin,this]
        this._eventFuncMap[LogicEvent.LOGIN_FOX_SIGN_IN] = [this.onEventFoxLogin,this]
        this._eventFuncMap[LogicEvent.LOGIN_CHANGE_NAME_AND_ENTER] = [this.onEventChangeNameAndEnter,this]
        this._eventFuncMap[LogicEvent.LOGIN_SEND_CODE_RESULT] = [this.onEventSendCodeResult,this]
        this._eventFuncMap[LogicEvent.LOGIN_SHOW_PHONE_OR_EMAIL] = [this.onEventShowPhoneOrEmail,this]
        this._eventFuncMap[LogicEvent.LOGIN_SUCCESS] = [this.onEventLoginSuccess,this]
        this._eventFuncMap[LogicEvent.LOGIN_FAIL] = [this.onEventLoginFail,this]
        this._eventFuncMap[LogicEvent.LOGIN_FORGET_PASSWORD] = [this.onEventForgetPassword,this]
        this._eventFuncMap[LogicEvent.FIND_PASSWORD_SUCCESS] = [this.onEventFindPasswordSuccess,this]
        
     
    }


    protected onLoad(): void {


        this.loginCtr = new LoginCtr();
       // this.loginCtr.requestFBLogin()

    }

    initPhoneList() {
        let list = Object.create(null) ;
        list[886]=[Localization.getString('login_phone_taiwan'),886]
        list[853]=[Localization.getString('login_phone_aomen'),853]
        list[65]=[Localization.getString('login_phone_xinjiapo'),65]
        list[66]=[Localization.getString('login_phone_taiguo'),66]
        list[61]=[Localization.getString('login_phone_aodaliya'),61]
        list[852]=[Localization.getString('login_phone_xiangguang'),852]
        list[60]=[Localization.getString('login_phone_malaixiya'),60]
        list[62]=[Localization.getString('login_phone_yinne'),62]
        if(DEBUG || gAccountData.isBoyaaIp ) {
            list[86]=[Localization.getString('login_phone_zhongguodalu'),86]
        }

        let flag = false;

        let count = 0
        for(let k in list){
            let num = parseInt(k);
            let node = instantiate(this.PrefabPhoneItem)
            this.LayoutPhone.node.addChild(node)
            let item = node.getComponent(PhoneItem)
            node.active = true
            item.setData(list[k][0],list[k][1])
            item.setCallback(this,()=>{
                let children = this.LayoutPhone.node.children
                for(let i = 0; i < children.length; i++) {
                    children[i].getComponent(PhoneItem).showSelectBg(false)
                }

                if(this.labelCurPhonePre) {
                    this.labelCurPhonePre.string = '+'+k
                }
                this.NodeScrollViewPhone.active = false
            })

            if(!flag) {
                flag = true
                item.onClickSelect()
            }
            count = count + 1
        }

        // setTimeout(() => {
        //     this.LayoutPhone.updateLayout(true)

            let h = count*60//ut.contentSize.height
            let nodeConentUT = this.ScrollViewPhone.content.getComponent(UITransform)
            nodeConentUT.setContentSize(nodeConentUT.contentSize.width,h);

           // let ut = this.LayoutPhone.node.getComponent(UITransform)
           // let h = list.length*60+4//ut.contentSize.height
           // let nodeConentUT = this.ScrollViewPhone.content.getComponent(UITransform)
           // nodeConentUT.setContentSize(nodeConentUT.contentSize.width,h);
     
       // }, 2000);


        
    

    }

    initEmailList() {
        let list = Object.create(null) ;

        list[1]=['@yahoo.com']
        list[2]=['@163.com']
        list[3]=['@hotmail.com']
        list[4]=['@qq.com']
        list[5]=['@gmail.com']

        if(DEBUG || gAccountData.isBoyaaIp) {
            list[6]=['@boyaa.com']
        }
        



        for(let k in list){
            let num = parseInt(k);
            let node = instantiate(this.PrefabEmailItem)
            this.LayoutEmail.node.addChild(node)
            let item = node.getComponent(EmailItem)
            item.setData(list[k][0])
            item.setCallback(this,()=>{
                if(this.labelCurEmailSuffix) {
                    this.labelCurEmailSuffix.string = list[k][0]
                }
                this.NodeScrollViewEmail.active = false
            })
        }

        //setTimeout(() => {
            //this.LayoutEmail.updateLayout(true)
            //let ut = this.LayoutEmail.node.getComponent(UITransform)
            let h = list.length*60-20//ut.contentSize.height
            let nodeConentUT = this.ScrollViewEmail.content.getComponent(UITransform)
            nodeConentUT.setContentSize(nodeConentUT.contentSize.width,h);
     
       // }, 2000);

    }


    
    start() {
        this.initPhoneList()
        this.initEmailList()
    }

    update(deltaTime: number) {  
 
        // let s = this.node.scale.x + 0.1
        // if(s>1) {
        //     s = 1
        // }
        // this.node.scale = new Vec3(s, s, s);
    }

    resetInfo() {
        let re = this.NodeRegister.getComponent(LoginRegister);
        re.resetInfo()

        let ln = this.NodeLogin.getComponent(LoginNormal);
        ln.resetInfo()

        let f = this.NodeForget.getComponent(LoginForget);
        f.resetInfo()
    }


    private showEnterAnim() {
        this.node.scale = new Vec3(0.8,0.8,0.8)
        tween(this.node)
        .to(0.15, { scale:Vec3.ONE},{easing:'sineOut'})
        .start();
    }


    show(arg?: any) {
        super.show(arg)
        this.showEnterAnim();
        this.NodeForget.active = false;
        this.NodeLoginAndRegister.active = true;


        if(arg.type == 2) {
            this.onClickLogin();
        } else {
            this.onClickRegister();
        }
        NodeUtils.updateEditBoxs()
 
        this.resetInfo();
    }

    dealSendCodeResult(from: number,isFail=false) {
        if(isFail) {
            if(from == 1) {
                let re = this.NodeRegister.getComponent(LoginRegister);
                re.resetSendCode()
           } else {
                let re = this.NodeForget.getComponent(LoginRegister);
                re.resetSendCode()
           }
        }
        
    }


    onClickClose() {  
        this.hidden()
    }

    onClickLogin() {  
      this.NodeLogin.active = true;
      this.NodeRegister.active = false;
      this.LabelLogin.color = new Color(25,233,26);

      this.LabelRegister.color =  Color.WHITE;
      this.NodeScrollViewEmail.active = false
      this.NodeScrollViewPhone.active = false
      this.SpriteLogin1.node.active = false
      this.SpriteLogin2.node.active = true
      this.SpriteSign1.node.active = true
      this.SpriteSign2.node.active = false
      //PopupManager.show(PopupId.REGISTER_SUCCESS)
    }

    onClickRegister() {  
        this.NodeLogin.active = false;
        this.NodeRegister.active = true;

        this.LabelLogin.color = Color.WHITE;

        this.LabelRegister.color =  new Color(25,233,26);
        this.NodeScrollViewEmail.active = false
        this.NodeScrollViewPhone.active = false

        this.SpriteLogin1.node.active = true
        this.SpriteLogin2.node.active = false
        this.SpriteSign1.node.active = false
        this.SpriteSign2.node.active = true
    }

    onClickClosePhoneOrEmailPop() {  

        this.NodeScrollViewEmail.active = false
        this.NodeScrollViewPhone.active = false
    }


    onEventRegister(args)
    {
        if(this.loginCtr) {
            this.loginCtr.requestRegister(args[0],args[1],args[2],args[3],args[4],args[5]);
        }
    }


    onEventGetCheckCode(args)
    {
        if(this.loginCtr) {
            this.loginCtr.requestPhoneCheckCode(args[0],args[1],args[2],args[3],args[4],args[5]);
        }

    }

    onEventLogin(args)
    {
        if(this.loginCtr) {
            this.loginCtr.requestLogin(args[0],args[1],args[2],args[3],args[4],args[5],args[6]);
        }
    }

    onEventFBLogin(args)
    {
        this.loginCtr.requestFBLogin();
    }

    onEventAppleLogin(args)
    {
        this.loginCtr.requestAppleLogin();
    }

    onEventGoogleLogin(args)
    {
        this.loginCtr.requestGoogleLogin();
    }

    onEventFoxLogin(args) {
        this.loginCtr.requestFoxLogin();
    }
    
    
    onEventChangeNameAndEnter(args)
    {
        this.loginCtr.requestModifyUserInfo(args[0]?1:0,args[1]);

    }

    onEventSendCodeResult(args)
    {
        if(this.loginCtr) {
            //this.loginCtr.requestLogin(args[0],args[1],args[2],args[3],args[4],args[5],args[6]);
            if(args[0] == true) {
                ToastManager.showToast(Localization.getString('login_code_send_success'));
                this.dealSendCodeResult(args[1])
            } else {

                this.dealSendCodeResult(args[1],true)
                //ToastManager.showToast('发送失败');
            }
        }

    }

    updateSelectPhone(str) {

        let children = this.LayoutPhone.node.children
        for(let i = 0; i < children.length; i++) {
            let item = children[i].getComponent(PhoneItem)
            item.showSelectBg(false)
            if (str == item.getStr()) {
                item.showSelectBg(true)
            }
        }
            
    }
    

    updateSelectEmail(str) {

        tween(this.node)
        .delay(0.05)
        .call(()=>{
            this.LayoutEmail.updateLayout(true)
            let ut = this.LayoutEmail.node.getComponent(UITransform)
            let h = ut.contentSize.height
            let nodeConentUT = this.ScrollViewEmail.content.getComponent(UITransform)
            nodeConentUT.setContentSize(nodeConentUT.contentSize.width,h);
        })
        .start()
     
        let children = this.LayoutEmail.node.children
        for(let i = 0; i < children.length; i++) {
            let item = children[i].getComponent(EmailItem)
            item.showSelectBg(false)
            if (str== item.getStr()) {
                item.showSelectBg(true)
            }
        }
    }
    
    onEventShowPhoneOrEmail(args) {
        if(this.loginCtr) {
           if(args[0] == RegisterConfig.PHONE) {
            this.NodeScrollViewEmail.active = false  
            
            this.NodeScrollViewPhone.active = !this.NodeScrollViewPhone.active
            this.labelCurPhonePre = args[1]
            this.updateSelectPhone(this.labelCurPhonePre.string)
            
           } else {
            this.NodeScrollViewEmail.active = !this.NodeScrollViewEmail.active  
            this.NodeScrollViewPhone.active = false
            this.labelCurEmailSuffix = args[1]
            this.updateSelectEmail(this.labelCurEmailSuffix.string)
           }

        }

    }  

    onEventLoginSuccess(args) {
        this.hidden()
        if(this.loginCtr) {

        }

    }  

    onEventLoginFail(args) {
        if(this.loginCtr) {
            
        }

    }  

    onEventForgetPassword(args) {
        if(this.loginCtr) {
            this.loginCtr.requestFindPassword(args[0],args[1],args[2],args[3],args[4],args[5])
        }

    }  

    onEventFindPasswordSuccess(args) {
        this.NodeForget.active = false;
        this.NodeLoginAndRegister.active = true;
        //this.onClickLogin()
        PopupManager.show(PopupId.FIND_PASSWORD,this.NodeForget.getComponent(LoginForget). getAutoLoginArgs())
    }  
    

}



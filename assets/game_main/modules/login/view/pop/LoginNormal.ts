import { Button } from 'cc';
import { EditBox } from 'cc';
import { Toggle } from 'cc';
import { log } from 'cc';
import { View } from 'cc';
import { ScrollView } from 'cc';
import { Layout } from 'cc';
import { sys } from 'cc';
import { Label } from 'cc';
import { _decorator, Component, Node } from 'cc';
import { BasePopup } from 'common/base/BasePopup';
import { PopupManager } from 'common/base/PopupManager';
import { PopupId } from 'common/data/config/PopupConfig';
import { LogicEvent } from 'common/event/LogicEvent';
import { Localization } from 'common/localization/Localization';
import { ToastManager } from 'common/manager/ToastManager';
import { EventDispatcher } from 'framework/event/EventDispatcher';
import { NodeUtils } from 'framework/utils/NodeUtil';
import { Utils } from 'framework/utils/Utils';
import { RegisterConfig } from 'modules/login/data/LoginConfig';
const { ccclass, property } = _decorator;

@ccclass('LoginNormal')
export class LoginNormal extends Component {


    // 忘记密码
    @property(Node)
    NodeForget: Node = null!;

    // 登录和注册
    @property(Node)
    NodeLoginAndRegister: Node = null!;

    //  email
    @property(Node)
    NodeEmail: Node = null!;

    //  电子邮件输入框
    @property(EditBox)
    EditBoxEmail: EditBox = null!;

    //  邮件 右边下拉框按钮
    @property(Button)
    BtnEmailArrow: Button = null!;

    // 邮件 右边下拉框
    @property(ScrollView)
    ScrollViewEmail: ScrollView = null!;

    //  phone
    @property(Node)
    NodePhone: Node = null!;

    //  输入框
    @property(EditBox)
    EditBoxLoginPhone: EditBox = null!;


    // 邮件 右边下拉框
    @property(ScrollView)
    ScrollViewPhone: ScrollView = null!;

    //  密码框
    @property(EditBox)
    EditBoxPassword: EditBox = null!;



    //  已阅读
    @property(Toggle)
    ToggleAgree: Toggle = null!;

    //  电子邮件
    @property(Label)
    LabelEmail: Label = null!;

    //  手机号
    @property(Label)
    LabelPhone: Label = null!;

    // 密码框
    @property(Label)
    LabelPassword: Label = null!;

    // 忘记密码
    @property(Label)
    LabelForgetPassword: Label = null!;

    // 已阅读
    @property(Label)
    LabelHadRead: Label = null!;

    // 登录
    @property(Label)
    LabelLogin: Label = null!;

    // 更多方式
    @property(Label)
    LabelMore: Label = null!;

//     // Facebook
//     @property(Label)
//     LabelFacebook: Label = null!;

     // Email 后缀
     @property(Label)
     LabelEmailSuffix: Label = null!;

     // phone 前缀
     @property(Label)
     LabelPonePrefix: Label = null!;

         // eye1
    @property(Node)
    NodeEye1: Node = null!;

    // eye1
    @property(Node)
    NodeEye1Close: Node = null!;

     _phoneString: string;
     _emailString: string;
     _passwordString: string;


    resetInfo() {
        this.EditBoxLoginPhone.string = ""
        this.EditBoxPassword.string = ""
        this.EditBoxEmail.string = ""
        this.NodeEye1.active = false
        this.NodeEye1Close.active = true
    }

    registerEditBox() {
        this.EditBoxLoginPhone.node.on('editing-did-began', this.editBoxBegan, this);
        this.EditBoxPassword.node.on('editing-did-began', this.editBoxBegan, this);
        this.EditBoxEmail.node.on('editing-did-began', this.editBoxBegan, this);
    }

    editBoxBegan() {
         NodeUtils.updateEditBoxs()
     }

    protected onLoad(): void {
         this.registerEditBox()
        
    }

    onClickEmailArrow() {   
     EventDispatcher.dispatch(LogicEvent.LOGIN_SHOW_PHONE_OR_EMAIL,RegisterConfig.EMAIL,this.LabelEmailSuffix)
        log('onClickEmailArrow');
    }

    onClickSwitchToPhone() {  
     this.NodePhone.active = true;
     this.NodeEmail.active = false; 
        log('onClickSwitchToPhone')
    }

    onClickPhoneArrow() { 
     EventDispatcher.dispatch(LogicEvent.LOGIN_SHOW_PHONE_OR_EMAIL,RegisterConfig.PHONE,this.LabelPonePrefix)
        log('onClickSwitchToPhone')  
    }

    onClickSwitchToEmail() {  
     this.NodePhone.active = false;
     this.NodeEmail.active = true;
         log('onClickSwitchToEmail') 
    }

    onClickForget() {  
         this.NodeForget.active = true;
         this.NodeLoginAndRegister.active = false;
         log('onClickForget') 
    }

    onClickRemember() {  
         log('onClickRemember') 
    }

    onClickAuto() {  
         log('onClickAuto') 
    }

    onClickAgree() {  
         PopupManager.show(PopupId.LOGIN_GAME_SERVICE);
    // sys.openURL(Localization.getString('agreement_url'))
         log('onClickAgree') 
    }

    checkCode() {  
     log('checkCode start') 
     // grecaptcha.ready(function() {
     //      grecaptcha.execute('6LeU1FwpAAAAAHYcN1iOy37lYwX0F7uszP_FJ02j', {action: 'submit'}).then(function(token) {
     //          // Add your logic to submit to your backend server here.
     //          log('checkCode success') 
     //      });
     //    });

        log('checkCode end') ;
    }



    onClickSure() {  

     if(this.NodePhone.active) {
          if (this.EditBoxLoginPhone.string == "") {
               //this.LabelError.string = ""
               ToastManager.showToast(Localization.getString('login_enter_phone'))
               return
          }
     }

     if(this.NodeEmail.active) {
          if (this.EditBoxEmail.string == "") {
               //this.LabelError.string = ""
               ToastManager.showToast(Localization.getString('login_enter_email'))
               return
          }
     }




     if (this.EditBoxPassword.string == "") {
          //this.LabelError.string = ""
          ToastManager.showToast(Localization.getString('login_enter_password'))
          return
     }

     if(!this.ToggleAgree.isChecked) {
          ToastManager.showToast(Localization.getString('login_sure_and_argree'))
          return
     }

     if(this.NodeEmail.active) {
       
          EventDispatcher.dispatch(LogicEvent.LOGIN_SIGN_IN,2,0,0,this.EditBoxEmail.string+this.LabelEmailSuffix.string,this.EditBoxPassword.string)
     } else {
          EventDispatcher.dispatch(LogicEvent.LOGIN_SIGN_IN,1,parseInt(this.LabelPonePrefix.string) ,this.EditBoxLoginPhone.string,this.EditBoxEmail.string,this.EditBoxPassword.string)
     }
         log('onClickSure') 
    }

    onClickFacebook() {  
         EventDispatcher.dispatch(LogicEvent.LOGIN_FB_SIGN_IN)
     
         log('onClickFacebook') 
    }

    onClickGoogle() {  
         EventDispatcher.dispatch(LogicEvent.LOGIN_GOOGLE_SIGN_IN)
         log('onClickGoogle') 
    }

    onClickApple() {  
         EventDispatcher.dispatch(LogicEvent.LOGIN_APPLE_SIGN_IN)
         log('onClickApple') 
    }

    onClickFox() {  
         EventDispatcher.dispatch(LogicEvent.LOGIN_FOX_SIGN_IN)
         log('onClickFox') 
    }



    onClickEyeFrist() {   
     this.NodeEye1.active = !this.NodeEye1.active
     this.NodeEye1Close.active = !this.NodeEye1.active
     if(this.NodeEye1.active) {
         this.EditBoxPassword.inputFlag = 5          
     } else {   
         this.EditBoxPassword.inputFlag = 0  
     }
}

    onToggleAgreeChanged() {  

        this.ToggleAgree.isChecked = !this.ToggleAgree.isChecked;
    }

    
    

    start() {
     this.checkCode();
    }

    stimString(preString,edit) {
      
    }

    update(deltaTime: number) {
     if(this._phoneString != this.EditBoxLoginPhone.string) {
          let t = Utils.string_trim(this.EditBoxLoginPhone.string)
          this._phoneString = t.toString()
          this.EditBoxLoginPhone.string = this._phoneString
          
       }

       if(this._emailString != this.EditBoxEmail.string) {
          let t = Utils.string_trim(this.EditBoxEmail.string)
          this._emailString = t.toString()
          this.EditBoxEmail.string = this._emailString
          
       }


       if(this._passwordString != this.EditBoxPassword.string) {
          let t = Utils.string_trim(this.EditBoxPassword.string)
          this._passwordString = t.toString()
          this.EditBoxPassword.string = this._passwordString
          
       }


       View.instance.emit('update-resize');
    }
}



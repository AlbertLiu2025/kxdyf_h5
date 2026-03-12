import { Button } from 'cc';
import { EditBox } from 'cc';
import { Toggle } from 'cc';
import { ScrollView } from 'cc';
import { log } from 'cc';
import { Layout } from 'cc';
import { sys } from 'cc';
import { tween } from 'cc';
import { Label } from 'cc';
import { View } from 'cc';
import { _decorator, Component, Node } from 'cc';
import { BasePopup } from 'common/base/BasePopup';
import { LogicEvent } from 'common/event/LogicEvent';
import { Localization } from 'common/localization/Localization';
import { ToastManager } from 'common/manager/ToastManager';
import { EventDispatcher } from 'framework/event/EventDispatcher';
import { NodeUtils } from 'framework/utils/NodeUtil';
import { Utils } from 'framework/utils/Utils';
import { CheckCodeData } from 'modules/login/data/CheckCodeData';
import { CheckCodeConfig, RegisterConfig } from 'modules/login/data/LoginConfig';
const { ccclass, property } = _decorator;

@ccclass('LoginForget')
export class LoginForget extends Component {


    // 忘记密码
    @property(Node)
    NodeForget: Node = null!;

    // 登录和注册
    @property(Node)
    NodeLoginAndRegister: Node = null!;

    // email
    @property(Node)
    NodeEmail: Node = null!;

    // 电子邮件输入框
    @property(EditBox)
    EditBoxEmail: EditBox = null!;


    // 邮件 右边下拉框
    @property(ScrollView)
    ScrollViewEmail: ScrollView = null!;



    // phone
    @property(Node)
    NodePhone: Node = null!;

    // phone arrow
    @property(Node)
    NodePhoneArrow: Node = null!;

    // 输入框
    @property(EditBox)
    EditBoxLoginPhone: EditBox = null!;



    // 右边下拉框
    @property(ScrollView)
    ScrollViewPhone: ScrollView = null!;


    // 密码框
    @property(EditBox)
    EditBoxPassword: EditBox = null!;

     // 确认密码框
    @property(EditBox)
    EditBoxSurePassword: EditBox = null!;

    // 验证码
    @property(EditBox)
    EditBoxCheck: EditBox = null!;

    // 获取验证码
    @property(Button)
    BtnGetCode: Button = null!;

    // 验证码倒计时重发
    @property(Button)
    ButtonCountdown: Button = null!;


    //  电子邮件
    @property(Label)
    LabelEmail: Label = null!;

    //  手机号
    @property(Label)
    LabelPhone: Label = null!;

    // 密码框
    @property(Label)
    LabelPassword: Label = null!;

    // 确认密码框
    @property(Label)
    LabelSurePassword: Label = null!;

    // 验证码
    @property(Label)
    LabelCheck: Label = null!;


    // 倒计时
    @property(Label)
    LabelCheckCountdown: Label = null!;

    // 倒计时
    @property(Label)
    LabelGetCode: Label = null!;

    //错误提示
    @property(Label)
    LabelError: Label = null!;

    // 确认
    @property(Label)
    LabelSure: Label = null!;

    // Email 后缀
    @property(Label)
    LabelEmailSuffix: Label = null!;

    // 电话号码前区
    @property(Label)
    LabelPonePrefix: Label = null!;


     // eye1
     @property(Node)
     NodeEye1: Node = null!;

     // eye1
     @property(Node)
     NodeEye1Close: Node = null!;

     // eye2
     @property(Node)
     NodeEye2: Node = null!;

     // eye2
     @property(Node)
     NodeEye2Close: Node = null!;
     private _tweenAction: any;

     _timestep:number = 0


     _phoneString: string;
     _emailString: string;
     _passwordString: string;
     _passwordString2: string;
 
     registerEditBox() {
          this.EditBoxLoginPhone.node.on('editing-did-began', this.editBoxBegan, this);
          this.EditBoxPassword.node.on('editing-did-began', this.editBoxBegan, this);
          this.EditBoxSurePassword.node.on('editing-did-began', this.editBoxBegan, this);
          this.EditBoxCheck.node.on('editing-did-began', this.editBoxBegan, this);
          this.EditBoxEmail.node.on('editing-did-began', this.editBoxBegan, this);
      }
     
      editBoxBegan() {
           NodeUtils.updateEditBoxs()
       }

     resetInfo() {
          this.EditBoxLoginPhone.string = ""
          this.EditBoxCheck.string = ""
          this.EditBoxPassword.string = ""
          this.EditBoxEmail.string = ""
          this.EditBoxSurePassword.string = ""
          this.NodeEye1.active = false
          this.NodeEye1Close.active = true
          this.NodeEye2.active = false
          this.NodeEye2Close.active = true
  
          
      }

    protected onLoad(): void {
     this.registerEditBox()
    }
    protected onDestroy(): void {
     this.stopCodeCountdown()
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


    onClickBack() {  
     this.NodeForget.active = false;
     this.NodeLoginAndRegister.active = true;
    }
    

    getAutoLoginArgs() {  

      
     if(this.NodeEmail.active) {
         let args = [2,0,0,this.EditBoxEmail.string+this.LabelEmailSuffix.string,this.EditBoxPassword.string]
         return args;
         // EventDispatcher.dispatch(LogicEvent.LOGIN_FORGET_PASSWORD,2,0,0,this.EditBoxEmail.string+this.LabelEmailSuffix.string,this.EditBoxPassword.string,this.EditBoxCheck.string)
     } else {
          let args = [1,parseInt(this.LabelPonePrefix.string),this.EditBoxLoginPhone.string,this.EditBoxEmail.string,this.EditBoxPassword.string]
          return args;
          //EventDispatcher.dispatch(LogicEvent.LOGIN_FORGET_PASSWORD,1,parseInt(this.LabelPonePrefix.string),this.EditBoxLoginPhone.string,this.EditBoxEmail.string,this.EditBoxPassword.string,this.EditBoxCheck.string)
     }
    }

    onClickAgree() {  
          sys.openURL(Localization.getString('agreement_url'))
         log('onClickAgree') 
    }

    onGetCheckCode() {  


     let t = Date.parse(new Date().toString())

     log('onGetCheckCode',t)
        if(t -this._timestep < 2000) {
         
          return 
        }
        this._timestep = t

     if(this.NodePhone.active) {
          if (this.EditBoxLoginPhone.string == "") {
               ToastManager.showToast(Localization.getString('login_enter_phone'))
               return
          }
     }

     if(this.NodeEmail.active) {
          if (this.EditBoxEmail.string == "") {
               ToastManager.showToast(Localization.getString('login_enter_email'))
               return
          }
     }

     if (this.EditBoxPassword.string =='' || this.EditBoxSurePassword.string == '') {
          //this.LabelError.string = ""
          ToastManager.showToast(Localization.getString('login_enter_password'))
          return
     }

     if (this.EditBoxPassword.string != this.EditBoxSurePassword.string) {
          //this.LabelError.string = ""
          ToastManager.showToast(Localization.getString('login_enter_password_not_same'))
          return
     }

     
     if (!(this.EditBoxPassword.string.length >=6 && this.EditBoxPassword.string.length <=18)) {
          //this.LabelError.string = ""
          ToastManager.showToast(Localization.getString('login_enter_password_error_1'))
          return
     }

     this.dealSendCodeResult()
     if(this.NodeEmail.active) {
       
          EventDispatcher.dispatch(LogicEvent.LOGIN_GET_CHECK_CODE,2,CheckCodeConfig.FORGET,0,0,this.EditBoxEmail.string+this.LabelEmailSuffix.string,this.EditBoxPassword.string)
     } else {
          EventDispatcher.dispatch(LogicEvent.LOGIN_GET_CHECK_CODE,1,CheckCodeConfig.FORGET,parseInt(this.LabelPonePrefix.string),this.EditBoxLoginPhone.string,this.EditBoxEmail.string,this.EditBoxPassword.string)
     }

     //EventDispatcher.dispatch(LogicEvent.LOGIN_GET_CHECK_CODE,2,0,0,this.EditBoxEmail.string,this.EditBoxPassword.string)
     log('onGetCheckCode') 
    }


    onClickSure() {  

     if (this.EditBoxPassword.string =='' || this.EditBoxSurePassword.string == '') {
          //this.LabelError.string = ""
          ToastManager.showToast(Localization.getString('login_enter_password'))
          return
     }

     if (this.EditBoxPassword.string != this.EditBoxSurePassword.string) {
          //this.LabelError.string = ""
          ToastManager.showToast(Localization.getString('login_enter_password_not_same'))
          return
     }

     
     if (!(this.EditBoxPassword.string.length >=6 && this.EditBoxPassword.string.length <=18)) {
          //this.LabelError.string = ""
          ToastManager.showToast(Localization.getString('login_enter_password_error_1'))
          return
     }


     
     if(this.NodeEmail.active) {
       
          EventDispatcher.dispatch(LogicEvent.LOGIN_FORGET_PASSWORD,2,0,0,this.EditBoxEmail.string+this.LabelEmailSuffix.string,this.EditBoxPassword.string,this.EditBoxCheck.string)
     } else {
          EventDispatcher.dispatch(LogicEvent.LOGIN_FORGET_PASSWORD,1,parseInt(this.LabelPonePrefix.string),this.EditBoxLoginPhone.string,this.EditBoxEmail.string,this.EditBoxPassword.string,this.EditBoxCheck.string)
     }
         log('onClickSure') 
    }
    stopCodeCountdown() {
     if(this._tweenAction) {
       this._tweenAction.stop()
     } 
 }

 startCodeCountdown() {  
     let codeData = new CheckCodeData();
     codeData.value = 120
     this._tweenAction =  tween(codeData)
 
    
     this._tweenAction.to(120, {value:0 },{ onUpdate:() => {
        let v = Math.floor(codeData.value)
        this.LabelCheckCountdown.string = v+Localization.getString('login_code_resend')
     }
     })
     .call(()=>{
       this.BtnGetCode.node.active = true ;
       this.ButtonCountdown.node.active = false ;
     })
     .start();
 }

 dealSendCodeResult() {  
      this.BtnGetCode.node.active = false ;
      this.ButtonCountdown.node.active = true ;
      
     this.startCodeCountdown()
 }
 resetSendCode() {  
     this.BtnGetCode.node.active = true ;
     this.ButtonCountdown.node.active = false ;
     
     this.stopCodeCountdown()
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

onClickEyeSecond() {   
 this.NodeEye2.active = !this.NodeEye2.active
 this.NodeEye2Close.active = !this.NodeEye2.active
 if(this.NodeEye2.active) {
  this.EditBoxSurePassword.inputFlag = 5          
 } else {   
  this.EditBoxSurePassword.inputFlag = 0  
 }
}


    start() {
        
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

       if(this._passwordString2 != this.EditBoxSurePassword.string) {
          let t = Utils.string_trim(this.EditBoxSurePassword.string)
          this._passwordString2 = t.toString()
          this.EditBoxSurePassword.string = this._passwordString2
          
       }

       View.instance.emit('update-resize');
    }
}



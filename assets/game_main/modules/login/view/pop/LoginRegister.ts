import { Button } from 'cc';
import { EditBox } from 'cc';
import { Toggle } from 'cc';
import { ScrollView } from 'cc';
import { log } from 'cc';
import { tween } from 'cc';
import { math } from 'cc';
import { Color } from 'cc';
import { sys } from 'cc';
import { Sprite } from 'cc';
import { Layout } from 'cc';
import { Label } from 'cc';
import { View } from 'cc';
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
import { CheckCodeData } from 'modules/login/data/CheckCodeData';
import { CheckCodeConfig, RegisterConfig } from 'modules/login/data/LoginConfig';
const { ccclass, property } = _decorator;

@ccclass('LoginRegister')
export class LoginRegister extends Component {

    //  email
    @property(Node)
    NodeEmail: Node = null!;

    //  电子邮件输入框
    @property(EditBox)
    EditBoxEmail: EditBox = null!;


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


     // 验证码
     @property(Button)
     ButtonCheck: Button = null!;

     // 验证码倒计时重发
     @property(Button)
     ButtonCountdown: Button = null!;

     // 
     @property(Button)
     ButtonSure: Button = null!;

    //  密码框
    @property(EditBox)
    EditBoxPassword: EditBox = null!;

     //  确认密码框
     @property(EditBox)
     EditBoxSurePassword: EditBox = null!;

     //  确认密码框
     @property(EditBox)
     EditBoxCheck: EditBox = null!;




    //  已阅读
    @property(Toggle)
    ToggleAgree: Toggle = null!;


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

    // 已阅读
    @property(Label)
    LabelHadRead: Label = null!;

    // 隐私策略
    @property(Label)
    LabelPrivate: Label = null!;

    //错误提示
    @property(Label)
    LabelError: Label = null!;

    // 登录
    @property(Label)
    LabelRegister: Label = null!;

    // Email 后缀
    @property(Label)
    LabelEmailSuffix: Label = null!;

    // phone 前缀
    @property(Label)
    LabelPonePrefix: Label = null!;

    // 注册
    @property(Label)
    LabelSignUp: Label = null!;



    _phoneString: string;
    _emailString: string;
    _passwordString: string;
    _passwordString2: string;

    private _tweenAction: any;

    private _timestep :number = 0;


    protected onLoad(): void {

     this.registerEditBox()

       // this.ToggleAgree.node.on(Toggle.EventType.TOGGLE, this.onToggleAgreeChanged, this);


        this.LabelError.node.active = false;
        
    }




    protected onDestroy(): void {
         this.stopCodeCountdown()
    }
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

    stopCodeCountdown() {
        if(this._tweenAction) {
          this._tweenAction.stop()
          this._tweenAction = null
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
          this.ButtonCheck.node.active = true ;
          this.ButtonCountdown.node.active = false ;
        })
        .start();
    }

    dealSendCodeResult() {  
         this.ButtonCheck.node.active = false ;
         this.ButtonCountdown.node.active = true ;
         
        this.startCodeCountdown()
    }

    resetSendCode() {  
     this.ButtonCheck.node.active = true ;
     this.ButtonCountdown.node.active = false ;
     
     this.stopCodeCountdown()
}
    

    onClickEmailArrow() {   
          EventDispatcher.dispatch(LogicEvent.LOGIN_SHOW_PHONE_OR_EMAIL,RegisterConfig.EMAIL,this.LabelEmailSuffix)
     

        log('onClickEmailArrow');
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
         log('onClickForget') 
    }

    onClickRemember() {  
         log('onClickRemember') 
    }

    onClickAuto() {  
         log('onClickAuto') 
    }

    onClickAgree() {  
        // sys.openURL(Localization.getString('agreement_url'))
        PopupManager.show(PopupId.LOGIN_GAME_SERVICE);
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
       
          EventDispatcher.dispatch(LogicEvent.LOGIN_GET_CHECK_CODE,2,CheckCodeConfig.REGISTER,86,0,this.EditBoxEmail.string+this.LabelEmailSuffix.string,this.EditBoxPassword.string)
     } else {
          EventDispatcher.dispatch(LogicEvent.LOGIN_GET_CHECK_CODE,1,CheckCodeConfig.REGISTER,parseInt(this.LabelPonePrefix.string),this.EditBoxLoginPhone.string,this.EditBoxEmail.string,this.EditBoxPassword.string)
     }



     //EventDispatcher.dispatch(LogicEvent.LOGIN_GET_CHECK_CODE,2,0,0,this.EditBoxEmail.string,this.EditBoxPassword.string)
     log('onGetCheckCode') 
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

     if(this.EditBoxCheck.string == '') {
          ToastManager.showToast(Localization.getString('login_enter_code'))
     }

     if (!(this.EditBoxPassword.string.length >=6 && this.EditBoxPassword.string.length <=18)) {
          //this.LabelError.string = ""
          ToastManager.showToast(Localization.getString('login_enter_password_error_1'))
          return
     }


     if(this.NodeEmail.active) {
          
          EventDispatcher.dispatch(LogicEvent.LOGIN_REGISTER,2,0,0,this.EditBoxEmail.string+this.LabelEmailSuffix.string,this.EditBoxPassword.string,this.EditBoxCheck.string)
     } else {
          EventDispatcher.dispatch(LogicEvent.LOGIN_REGISTER,1,parseInt(this.LabelPonePrefix.string),this.EditBoxLoginPhone.string,this.EditBoxEmail.string,this.EditBoxPassword.string,this.EditBoxCheck.string)
     }
          
         log('onClickSure') 
    }

    onClickFacebook() {  
         log('onClickFacebook') 
    }




    onToggleAgreeChanged() {  
         log('onToggleAgreeChanged') 
         this.ToggleAgree.isChecked = !this.ToggleAgree.isChecked;
    }


    start() {
        
    }

    isAvailbelToSignUp(){

     let ret = true
     if(this.NodePhone.active) {
          if (this.EditBoxLoginPhone.string == "") {
               ret = false
          }
     }

     if(this.NodeEmail.active) {
          if (this.EditBoxEmail.string == "") {
               ret = false
          }
     }

     if (this.EditBoxPassword.string =='' || this.EditBoxSurePassword.string == '') {
          ret = false
     }

     if (this.EditBoxPassword.string != this.EditBoxSurePassword.string) {
          ret = false
     }

     if(this.EditBoxCheck.string == '') {
          ret = false
     }
     return ret
    }

    update(deltaTime: number) {
     // if(this.isAvailbelToSignUp()) {
     //     if(!this.ButtonSure.interactable){
     //      this.ButtonSure.interactable = true
     //      this.ButtonSure.node.getComponent(Sprite).color = Color.WHITE
     //      this.LabelSignUp.color  = Color.WHITE
     //     }
     // } else {
     //      if(this.ButtonSure.interactable){
     //           this.ButtonSure.interactable = false
     //           this.ButtonSure.node.getComponent(Sprite).color = Color.GRAY
     //           this.LabelSignUp.color  = Color.GRAY
     //      }
     // }
     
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



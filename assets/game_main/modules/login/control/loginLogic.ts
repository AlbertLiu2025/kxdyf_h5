
import {loginType, uType, eRegType, eRegisterErr, eKickoutErr, eLoginFailErr, eVerifyCodeType, eLoginState, eLoginError, eServerError, eBindingGuideType, loginTypeStr} from "../data/LoginConstants";
import { kSocketManager } from "framework/net/socket/SocketManager";
import {EventDispatcher} from "framework/event/EventDispatcher"
import {PhpSocketCmd,SUCCESS,ERROR,TIME_OUT } from "framework/net/socket/PhpSocketCmd"
import { kLoginDataInterface } from "../data/LoginDataInterface";
import { Encrypt } from "framework/utils/Encrypto";
import { Md5 } from "framework/utils/Md5";
import { kUserInfoData } from "common/data/UserData/UserInfoData";
import { DataInterfaceBase } from "common/base/DataInterfaceBase";
import { Platform } from "common/data/Platform";
import { Utils } from "framework/utils/Utils";
import { LogicEvent } from "common/event/LogicEvent";
import { LoginSocketReader } from "../data/LoginSocketReader";
import { LoginSocketWriter } from "../data/LoginSocketWriter";
import { platform } from "os";
import AppConst, { EAppEnvironment } from "common/config/AppConst";
import { sys } from "cc";
import { ToastManager } from "common/manager/ToastManager";
//测试Guid
// let kTestGuid = "{297E8AC3-775C-4F9E-9773-03A61D4F7AA0}2";

export class LoginLogic extends DataInterfaceBase{
    SendLogin_Timer:string = "SendLogin_Timer";
    LOGINMAXNUM:number = 3;
    m_logFileName:string = "LoginLogic";
    m_loginCheck = null;
    m_requestLoginNum:number = 0;
    // m_loginDataInterface:LoginDataInterface;
    private static m_instance: LoginLogic;
    // declare m_socketManager: SocketManager;
    m_socketReader:LoginSocketReader;
    m_socketWriter:LoginSocketWriter;
    m_loginAccount:string = "";
    m_loginPswd:string = "";
    m_requestLoginParamData = {};
    m_switchAccountParam;
    m_phoneNum:string = "";
    
    Delegate = {
        onLogining     : "onLogining",
        onLoginSuccess : "onLoginSuccess",
        onLoginFailed : "onLoginFailed",
        onLoginTimeout : "onLoginTimeout",
        onRegPhoneCallBack : "onRegPhoneCallBack",

        onCheckIsRegisterCallBack : "onCheckIsRegisterCallBack",
        onGetVerifyCodeCallBack : "onGetVerifyCodeCallBack",
        onResetPswdCallBack : "onResetPswdCallBack",
        onIdiomFresh : "onIdiomFresh",
        onGetRegisteVerifyCode : "onGetRegisteVerifyCode",
        onGetRegisteVerifyCodeByVoice : "onGetRegisteVerifyCodeByVoice",

        ////////////////////////////-邮箱登录专用////////////////////-
        onCheckIsEmailRegisterCallBack : "onCheckIsEmailRegisterCallBack",
        onGetEmailVerifyCodeCallBack : "onGetEmailVerifyCodeCallBack",
        onResetEmailPswdCallBack : "onResetEmailPswdCallBack",
        onGetEmailRegisteVerifyCode : "onGetEmailRegisteVerifyCode",
        onGetEmailReg: "onGetEmailReg",

        ////////////////////////////-香港手机登录专用////////////////////-
        onCheckIsPhoneRegisterCallBack : "onCheckIsPhoneRegisterCallBack",
        onGetPhoneResetTokenCallBack : "onGetPhoneResetTokenCallBack",

        ////////////////////////////-Apple 登录////////////////////-
        onAppleLoginCallBack : "onAppleLoginCallBack",
        onLoginCallBack:'onLoginCallBack',
    };
    
    s_nativeEventFuncMap = {
        doQueryInventory					: "__onDoQueryInventory",
        doQueryInventoryHMS					: "__onDoQueryInventoryHMS",
        onAppleLoginCallBack				: "__onDoQueryInventoryHMS",
    };

    s_socketCmdFuncMap = {
        [PhpSocketCmd.PHP_CORE_LOGIN] 		         	    : this.onLoginCallBack.bind(this),
        [PhpSocketCmd.PHP_IDIOM_FRESH] 		         	    : this.onLoginCallBack.bind(this),

        // [PhpSocketCmd.SOCKET_CONNECT_SUCCESS]                = LoginLogic.onSocketConnectSuccess;
        // [PhpSocketCmd.SOCKET_RECONNECT_SUCCESS] 				= LoginLogic.onSocketReConnected;

        [PhpSocketCmd.PHP_LOGIN_LOGIC_checkReg] 			: this.onCheckIsRegisterCallBack.bind(this),
        [PhpSocketCmd.PHP_LOGIN_sendResetToken]	 			: this.onGetVerifyCodeCallBack.bind(this),
        [PhpSocketCmd.PHP_LOGIN_resetPwd]					: this.onResetPswdCallBack.bind(this),
        [PhpSocketCmd.PHP_REGISTER_GETCODE] 				: this.onGetRegisteVerifyCode.bind(this),
        [PhpSocketCmd.PHP_LOGIN_SENDEMAILCODE] 				: this.onGetRegisteVerifyCode.bind(this),
        [PhpSocketCmd.PHP_REGISTER_GETCODE_BY_VOICE] 		: this.onGetRegisteVerifyCodeByVoice.bind(this),
        [PhpSocketCmd.PHP_LOGIN_checkReg] 		            : this.onCheckRegisterCallBack.bind(this),
        [PhpSocketCmd.PHP_LOGIN_EMAILREG] 		            : this.onGetEmailReg.bind(this),
        [PhpSocketCmd.PHP_REGISTER_SEND_PHONE_CODE] 	    : this.onGetRegisteVerifyCode.bind(this),

        
        // [PhpSocketCmd.PHP_DEBITSNOTICE_FORWARDNOTICE] 		: this.__onCheckOutSendGoodsCallBack.bind(this),
        // [PhpSocketCmd.PHP_DEBITSNOTICE_FORWARDNOTICE_HMS] 	: this.__onCheckOutSendGoodsCallBackHMS.bind(this),

        //////////////////////////////-邮箱登录专用////////////////////
        [PhpSocketCmd.PHP_LOGIN_EAMIL_checkReg] 			: this.onCheckIsEmailRegisterCallBack.bind(this),
        [PhpSocketCmd.PHP_LOGIN_EAMIL_sendResetToken]	    : this.onGetEmailVerifyCodeCallBack.bind(this),
        [PhpSocketCmd.PHP_LOGIN_EAMIL_resetPwd]				: this.onResetEmailPswdCallBack.bind(this),
        [PhpSocketCmd.PHP_REGISTER_EAMIL_GETCODE]			: this.onGetEmailRegisteVerifyCode.bind(this),
        //////////////////////////////-茶餐厅专用////////////////////
        // [PhpSocketCmd.PHP_SJ_BIND_PLAYER]					: this.OnSjBindCallBack.bind(this),
        // [PhpSocketCmd.PHP_RECEIVE_TICKET] 					: this.onRewardInfoCallback.bind(this),
        // [PhpSocketCmd.PHP_HAS_EXCHANGE_TICKET] 				: this.onHasExchangeTicketCallback.bind(this),
        [PhpSocketCmd.PHP_REPORT_DIALOG] 					: this.onReprotDialogCallback.bind(this),
        //////////////////////////////-香港手机登录专用////////////////////
        [PhpSocketCmd.PHP_LOGIN_PHONE_CHECK_REG_PHONE] 		: this.onCheckIsPhoneRegisterCallBack.bind(this),
        [PhpSocketCmd.PHP_LOGIN_PHONE_RESET_TOKEN] 			: this.onGetPhoneResetTokenCallBack.bind(this),

        [PhpSocketCmd.PHP_REGISTER_REG_PHONE] 			    : this.onRegPhoneCallBack.bind(this),
        
    }

    constructor(){
        super();
        // this.m_socketManager = SocketManager.getInstance();
        // this.m_loginDataInterface = LoginDataInterface.getInstance();
        // kLoginDataInterface.setObserver(this);
        // ThirdPartyLoginManager.getInstance().setObserver(this);
        // EventDispatcher.getInstance().register(Event.Call,this,this.onNativeEvent);
        this.addSocketTools();
        this.resetLoginNum();
        EventDispatcher.register(LogicEvent.SOCKET_RECV_MSG, this.onSocketConnectSuccess, this);
    }

    protected onDestroy(): void {
        console.log('SocketHandlerBase.onDestroy')
        // kLoginDataInterface.clearObserver(this);
        // ThirdPartyLoginManager.getInstance().clearObserver(this);
        // EventDispatcher.getInstance().unregister(Event.Call,this,this.onNativeEvent);
        // delete(this.m_loginCheck);
        this.m_loginCheck = null;

        // this._clearTimeoutTimer();

        // this.__releaseDelayAnim();

        EventDispatcher.unregister(LogicEvent.SOCKET_RECV_MSG,this.onSocketConnectSuccess,this);
        this.removeSocketTools();
    }

    onNativeEvent (param,data){
        if (this.s_nativeEventFuncMap[param]) {
            console.log("LoginLogic.onNativeEvent ////////");
            this.s_nativeEventFuncMap[param](this,data);
        }
    }

    public static getInstance():LoginLogic{
        if(LoginLogic.m_instance == null){
            LoginLogic.m_instance = new LoginLogic();
        }
        return LoginLogic.m_instance;
    }

    public static releaseInstance(){
        console.log("LoginLogic releaseInstance");
        if(LoginLogic.m_instance){
            // LoginLogic.clear()
            // document.removeEventListener("visibilitychange",LoginLogic.m_instance.onVisibilitychange)
            LoginLogic.m_instance = null;
        }
    }

    addSocketTools (){
        this.m_socketReader = new(LoginSocketReader);
        kSocketManager.addSocketReader(this.m_socketReader);

        this.m_socketWriter = new(LoginSocketWriter);
        kSocketManager.addSocketWriter(this.m_socketWriter);
    }

    removeSocketTools (){
        kSocketManager.removeSocketReader(this.m_socketReader);
        kSocketManager.removeSocketWriter(this.m_socketWriter);

        // // delete(this.m_socketReader);
        this.m_socketReader = null;

        // // delete(this.m_socketWriter);
        this.m_socketWriter = null;
    }

    ////////////////////////////////////////////////////////////////////////
    ////-判断是否为华为渠道
    isHuaWeiChannel (){
        // require("hall/gameData/regionConfigDataInterface")
        // return RegionConfigDataInterface.getInstance().isHuaWeiChannel();
        return false;
    }

    ////////////////////////////////////////////////////////////////////////
    ////自动登录
    requestAutoLogin (){
        let lastUType = kLoginDataInterface.getLastUType();
        console.log("requestAutoLogin, lastUType = ", lastUType);

        if(lastUType == -1){
            this.requestGuestLogin();
        }else{
            this.requestLastLogin();
        }
    }

    requestLastLogin(){

        let lastInfo = kLoginDataInterface.getLastLoginInfo();
        console.log("requestLastLoginlastInfo = ", lastInfo);


        let lType = lastInfo['loginType'];
        let userType = lastInfo['uType'];
        let in_extParam: any = Object.create(null);
        let in_param: any = Object.create(null);

        in_param.flag = '0';
        in_param['phone'] = lastInfo['phone'];
        in_param['email'] = lastInfo['email'];
        in_param['pwd'] = kLoginDataInterface.getPsdByAccount(lastInfo['phone'] || lastInfo['email']);

        in_extParam['zone'] = lastInfo['zone'];
        this.requestLoginParamData(lType, userType,in_param,in_extParam);

    }

    ////试玩登录
    requestGuestLogin(){
        console.log("requestGuestLogin");

        let lType = loginType.Notoken;
        let userType = uType.Guest;

        let lastUType = kLoginDataInterface.getLastUType();
        if (lastUType == uType.Guest) {
            let token = kLoginDataInterface.getLastToken();
            if (token !== "") {
                lType = loginType.Token;
            }
        }

        // console.log("requestGuestLogin this.m_requestLoginNum:", this.m_requestLoginNum);
        this.requestLoginParamData(lType, userType);
    }


    checkRegister(phone){
        console.log("checkRegister","phone = ",phone);
        kSocketManager.sendMsg(PhpSocketCmd.PHP_LOGIN_checkReg,{type:"PHONE",byacc:phone});
    }


    onCheckRegisterCallBack(data){
        console.log("onCheckRegisterCallBack","isSuccess = ",data);
        if(data.isSure){
            if(data.info.flag == 0){
                this.requestRegisteVerifyCode(data.phpRequestParam.byacc);
            }else{
                console.error('onCheckRegisterCallBack___error00:')
            }
        }else{
            console.error('onCheckRegisterCallBack___error:')
        }

    }


    requestPhoneCode(phone,send_type,zone){
        console.log("requestPhoneCode","phone = ",phone);
        let data = {};
        data['phone'] = phone;
        data['send_type'] = send_type;
        data['zone'] = zone;
        kSocketManager.sendMsg(PhpSocketCmd.PHP_REGISTER_SEND_PHONE_CODE,data);
    }

    //登陆获取验证码
    requestRegisteVerifyCode (phone){
        console.log("requestRegisteVerifyCode","phone = ",phone);
        let data = {};
        data['phone'] = phone;

        kSocketManager.sendMsg(PhpSocketCmd.PHP_REGISTER_GETCODE,data);
    }

    //回调
    onGetRegisteVerifyCode(data){
        console.log("onGetRegisteVerifyCode","isSuccess = ",data);
        let isSuccess = data.isSure;
        // if (data.isSure) {
        //     let flag = Number(data.info.flag);
        //     isSuccess = flag == 1;
        // }
        this.notify(this.Delegate.onGetRegisteVerifyCode,{isSuccess});
    }

    requestEmailCode(email,send_type){
        let data = {};
        data['email'] = email;
        data['send_type'] = send_type || 0;
        kSocketManager.sendMsg(PhpSocketCmd.PHP_LOGIN_SENDEMAILCODE,data);
    }



    requestRegisterVerifyCodeByVoice (phone){
        console.log("requestRegisterVerifyCodeByVoice","phone = ",phone);
        let data = {};
        data['phone'] = phone;
        data['flag']=3;

        kSocketManager.sendMsg(PhpSocketCmd.PHP_REGISTER_GETCODE_BY_VOICE,data);
    }

    onGetRegisteVerifyCodeByVoice( isSuccess, info){
        console.log("RegisterLogic", "isSuccess = ", isSuccess, " info = ", info);
        if (isSuccess) {
            let flag = Number(info.flag);
            isSuccess = flag == 1;
        }

        this.notify(this.Delegate.onGetRegisteVerifyCodeByVoice, {isSuccess});
    }

    requestLoginAddParam (p_oriParam, p_addParam){
        console.log("LoginLogic.requestLoginAddParam");

        // p_addParam = table.verify(p_addParam);

        for (let k in p_addParam) {
            let v = p_addParam[k];
            if (v) {
                p_oriParam[k] = v;
            }
        }

        if (typeof(p_oriParam.extraData) == 'function') {

            p_oriParam['extraData']['bid'] = null;
            p_oriParam['extraData']['accesstoken'] = null;
        }

        p_oriParam['seq'] = null;
        p_oriParam['cmd'] = null;
        p_oriParam['timestamp'] = null;
        p_oriParam['ssid'] = null;
        p_oriParam['app'] = null;

        this._sendLoginMsg(p_oriParam);
    }
    ////////////////////////////////////////////////-香港手机登录专用start//////////////////////////////////////////////////////////


    requestHkRegPhone(phone,mid,pwd,verifyCode,registrationCode,reg_type,zone){
        let data = {};
        data['phone'] = phone;
        data['zone']  = zone;
        data['mid'] = mid;
        data['pwd']  = pwd;
        data['phone_code']  = verifyCode;
        data['agentcode']  = registrationCode;
        data['reg_type']  = reg_type;
        kSocketManager.sendMsg(PhpSocketCmd.PHP_REGISTER_REG_PHONE,data);
    }

    onRegPhoneCallBack(args:any){
        console.log("onRegPhoneCallBackonRegPhoneCallBack:",args);
        this.notify(this.Delegate.onRegPhoneCallBack, args);
    }






    // 请求hk手机登录
    requestPhonePassportLogin (){
        console.log("requestPhonePassportLogin");

        let lastLoginByacc = kLoginDataInterface.getLastPhone();
        let zone = kLoginDataInterface.getRegionCode();
        let loginAccount,loginPsd,bid,access_token;
        let mType = 0;

        // lastLoginByacc = string.trim(lastLoginByacc);
        if (lastLoginByacc !== "") {
            loginAccount = lastLoginByacc;
            let loginInfo = kLoginDataInterface.getLoginInfoByAccount(loginAccount);
            loginPsd = loginInfo['loginPsd'];
            bid = loginInfo['bid'] || kLoginDataInterface.getLastBid();
            access_token = loginInfo['access_token'] || kLoginDataInterface.getLastToken();

            if (loginAccount && loginPsd) { // 有账号有密码，则春雷通行证登录
                mType = 1;
            }else if (loginAccount && bid !== "" && access_token !== "") { // 有账号没有密码，则使用bid和accessToken登录
                mType = 2;
            }else{
                mType = 3;
            }
        }

        if (mType == 1) { // 有账号有密码，则春雷通行证登录
            console.log("requestPhonePassportLogin"," account + pswd ==> _boyaaPassportLogin");
            this._phonePassportLogin(loginAccount,loginPsd,bid,access_token,null,null,zone);
        }else if (mType == 2) { // 有账号没有密码，则使用bid和accessToken登录
            console.log("requestPhonePassportLogin"," account + bid + token ==> _boyaaPassportBidTokenLogin");
            this._phonePassportBidTokenLogin(loginAccount,loginPsd,bid,access_token,zone);
        }else{
            console.log("requestPhonePassportLogin","nothing ==> requestGuestLogin");
            this.requestGuestLogin();
        }
    }

    //请求hk手机登录
    requesetPhoneLogin (account,password,reg_type,verifyCode,zone){
        console.log("requesetPhoneLogin","account = ",account,"password = ",password,"zone= ",zone);
        this._phonePassportLogin(account,password,null,null,reg_type,verifyCode,zone);
    }

    //手机登入（帳號+密码）
    _phonePassportLogin (account,password,bid,access_token,reg_type,verifyCode,zone){
        console.log("_phonePassportLogin","account = ",account,"password = ",password, "bid = ", bid, "access_token = ", access_token,"zone= ",zone);

        let lType = loginType.PhoneLogin;
        let userType = uType.Phone;
        this.m_loginAccount = account;
        this.m_loginPswd = password;
        // 密码要MD5加密
        password = password;

        let data = {};
        data['phone'] = account;
        data['pwd'] = password;
        data['flag']  = 0;


        let extraData = {};
        extraData['bid'] = bid;
        extraData['accesstoken'] = access_token;
        extraData['zone'] =zone;
        this.requestLoginParamData(lType,userType,data,extraData,reg_type,verifyCode);
    }

    _phonePassportBidTokenLogin (account,password,bid,access_token,zone){
        console.log("_phonePassportBidTokenLogin","account = ",account,"bid = ",bid,"access_token = ",access_token,"zone= ",zone);

        let lType = loginType.PhoneLogin;
        let userType = uType.Phone;

        let data = {};
        data['phone'] = account;
        data['pwd'] = password;
        data['flag']  = 0;

        let extraData = {};
        extraData['bid'] = bid;
        extraData['accesstoken'] = access_token;
        extraData['zone'] = zone;

        this.m_loginAccount = account;
        this.requestLoginParamData(lType,userType,data,extraData);
    }

    //检查手机账号是否注册
    checkIsPhoneRegister (phone,zone){
        console.log("checkIsPhoneRegister","phone = ",phone,"zone= ",zone);
        kSocketManager.sendMsg(PhpSocketCmd.PHP_LOGIN_PHONE_CHECK_REG_PHONE,{phone:phone,zone:zone});
    }

    // PHP_LOGIN_PHONE_CHECK_REG_PHONE
    onCheckIsPhoneRegisterCallBack (args){
        console.log("onCheckIsPhoneRegisterCallBack","isSuccess = ",args);
        // let isRegister = true;
        // if (isSuccess) {
        //     isRegister = (info.flag !== 0);
        // }
        this.notify(this.Delegate.onCheckIsPhoneRegisterCallBack,args);
    }

    //重置手机密码
    requestPhoneResetToken (phone,zone,phone_code,pwd){
        console.log("requestPhoneResetToken","phone = ",phone);
        kSocketManager.sendMsg(PhpSocketCmd.PHP_LOGIN_PHONE_RESET_TOKEN,{phone:phone,zone:zone,phone_code:phone_code,pwd:pwd});
    }

    // PHP_LOGIN_PHONE_RESET_TOKEN
    onGetPhoneResetTokenCallBack ( isSuccess, info){
        console.log("onGetPhoneResetTokenCallBack","isSuccess = ",isSuccess,"info = ", info);

        this.notify(this.Delegate.onGetPhoneResetTokenCallBack,isSuccess);
    }

    ////////////////////////////////////////////////-香港手机登录专用end//////////////////////////////////////////////////////////

    ////////////////////////////////////////////////-邮箱登录专用//////////////////////////////////////////////////////////
    // 请求邮箱登录
    requestEmailPassportLogin (){
        console.log("requestEmailPassportLogin");

        let lastLoginByacc = kLoginDataInterface.getLastEmail();
        let loginAccount,loginPsd,bid,access_token;
        let mType = 0;

        // lastLoginByacc = string.trim(lastLoginByacc);
        if (lastLoginByacc !== "") {
            loginAccount = lastLoginByacc;
            let loginInfo = kLoginDataInterface.getLoginInfoByAccount(loginAccount);
            loginPsd = loginInfo['loginPsd'];
            bid = loginInfo['bid'] || kLoginDataInterface.getLastBid();
            access_token = loginInfo['access_token'] || kLoginDataInterface.getLastToken();

            if (loginAccount && loginPsd) { // 有账号有密码，则春雷通行证登录
                mType = 1;
            }else if (loginAccount && bid !== "" && access_token !== "") { // 有账号没有密码，则使用bid和accessToken登录
                mType = 2;
            }else{
                mType = 3;
            }
        }

        if (mType == 1) { // 有账号有密码，则春雷通行证登录
            console.log("requestBoyaaPassportLogin"," account + pswd ==> _boyaaPassportLogin");
            // this:_boyaaPassportLogin(loginAccount,loginPsd,bid,access_token);
            this._emailPassportLogin(loginAccount,loginPsd,bid,access_token);
        }else if (mType == 2) { // 有账号没有密码，则使用bid和accessToken登录
            console.log("requestBoyaaPassportLogin"," account + bid + token ==> _boyaaPassportBidTokenLogin");
            // this:_boyaaPassportBidTokenLogin(loginAccount,loginPsd,bid,access_token);
            this._emailPassportBidTokenLogin(loginAccount,loginPsd,bid,access_token);

        }else{
            console.log("requestBoyaaPassportLogin","nothing ==> requestGuestLogin");
            this.requestGuestLogin();
        }
    }

    //请求邮箱登录
    requesetEmailLogin (account,password,reg_type,verifyCode){
        console.log("requesetEmailLogin","account = ",account,"password = ",password);
        this._emailPassportLogin(account,password,null,null,reg_type,verifyCode);
    }

    //邮箱登入（帳號+密码）
    _emailPassportLogin (account, password?, bid?, access_token?, reg_type?, verifyCode?){
        console.log("_emailPassportLogin","account = ",account,"password = ",password, "bid = ", bid, "access_token = ", access_token);
        let lType = loginType.EmailLogin;
        let userType = uType.Email;
        this.m_loginAccount = account;
        this.m_loginPswd = password;
        // 密码要MD5加密
        password = password;

        let data = {};
        data['email'] = account;
        data['pwd'] = password;
        data['flag']  = 0;

        let extraData = {};
        extraData['bid'] = bid;
        extraData['accesstoken'] = access_token;

        this.requestLoginParamData(lType,userType,data,extraData,reg_type,verifyCode);
    }

    _emailPassportBidTokenLogin (account,password,bid,access_token){
        console.log("_boyaaPassportBidTokenLogin","account = ",account,"bid = ",bid,"access_token = ",access_token);

        let lType = loginType.EmailLogin;
        let userType = uType.Email;

        let data = {};
        data['email'] = account;
        data['pwd'] = password;
        data['flag']  = 0;

        let extraData = {};
        extraData['bid'] = bid;
        extraData['accesstoken'] = access_token;

        this.m_loginAccount = account;

        this.requestLoginParamData(lType,userType,data,extraData);
    }

    //检查邮箱账号是否注册
    checkIsEmailRegister (email){
        console.log("checkIsRegister","email = ",email);
        kSocketManager.sendMsg(PhpSocketCmd.PHP_LOGIN_EAMIL_checkReg,{email:email});
    }

    onCheckIsEmailRegisterCallBack(args){
        console.log("onCheckIsEmailRegisterCallBack","isSuccess = ",args);

        // let isRegister = true;
        // if (isSuccess) {
        //     isRegister = (info.flag !== 0);
        // }

        this.notify(this.Delegate.onCheckIsEmailRegisterCallBack,args);
    }

    //获取邮箱验证码
    requestEmailVerifyCode (email){
        console.log("requestEmailVerifyCode","email = ",email);
        kSocketManager.sendMsg(PhpSocketCmd.PHP_LOGIN_EAMIL_sendResetToken,{email:email});
    }

    onGetEmailVerifyCodeCallBack (isSuccess, info){
        console.log("onGetEmailVerifyCodeCallBack","isSuccess = ",isSuccess,"info = ", info);

        // let isSuccess = info.errorType == LoginConstants.eVerifyCodeType.ResetPswd
        // 				  or info.errorType == LoginConstants.eVerifyCodeType.Register;
        let msg = "";
        if (isSuccess)  {
            msg = "發送驗證碼成功";
        }else{
            msg = info.errorTips || "發送驗證碼失敗";
        }
        // Toast.getInstance().showText(msg,50,30,kAlignLeft,"",24,200,175,110);
        this.notify(this.Delegate.onGetEmailVerifyCodeCallBack,{isSuccess,info});
    }

    //重置密码
    requestEmailResetPswd (account,verifycode,newpassword,errorType){
        console.log("requestEmailResetPswd","account = ",account,"verifycode = ",verifycode,"newpassword = ",newpassword,"errorType = ",errorType);

        let data = {};
        data['email'] = account;
        data['pwd'] = newpassword;
        data['email_code'] = verifycode;
        kSocketManager.sendMsg(PhpSocketCmd.PHP_LOGIN_EAMIL_resetPwd, data);
    }

    onResetEmailPswdCallBack (isSuccess, info){
        console.log("onResetPswdCallBack","isSuccess = ",isSuccess,"info = ", info);

        this.notify(this.Delegate.onResetEmailPswdCallBack,isSuccess);
    }
        
    //simon
    requestEmailRegisteVerifyCode(email){
        console.log("requestRegisteVerifyCode","email = ",email);
        let data = {};
        data['email'] = email;

        kSocketManager.sendMsg(PhpSocketCmd.PHP_REGISTER_EAMIL_GETCODE,data);
    }

    onGetEmailRegisteVerifyCode (args){
        console.log("onGetRegisteVerifyCode","isSuccess = ",args);
        let isSuccess = args.isSure
        // if (isSuccess) {
        //     let flag = Number(info.flag);
        //     isSuccess = flag == 1;
        // }
        this.notify(this.Delegate.onGetRegisteVerifyCode,{isSuccess});
    }


    //-- (1升级 2注册)
    requestEmailReg (email,code,pwd,reg_type){
        console.log("requestEmailReg","email = ",email);
        let data = {};
        data['email'] = email;
        data['code'] = code;
        data['reg_type'] = reg_type;
        data['pwd'] = pwd;
        kSocketManager.sendMsg(PhpSocketCmd.PHP_LOGIN_EMAILREG,data);
    }

    onGetEmailReg(args){
        console.log("onGetEmailReg:",args);
        let isSuccess = args.isSure
        this.notify(this.Delegate.onGetEmailReg,args);
    }



    ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////-

    //春雷通行证登录
    requestBoyaaPassportLogin (){
        console.log("requestBoyaaPassportLogin");

        let lastLoginByacc = kLoginDataInterface.getLastEmail();
        let loginAccount,loginPsd,bid,access_token;
        let mType = 0;

        // lastLoginByacc = string.trim(lastLoginByacc);
        if (lastLoginByacc !== ""){
            loginAccount = lastLoginByacc;
            let loginInfo = kLoginDataInterface.getLoginInfoByAccount(loginAccount);
            loginPsd = loginInfo['loginPsd'];
            bid = loginInfo['bid'] || kLoginDataInterface.getLastBid();
            access_token = loginInfo['access_token'] || kLoginDataInterface.getLastToken();

            if (loginAccount && loginPsd) { // 有账号有密码，则春雷通行证登录
                mType = 1;
            }else if (loginAccount && bid !== "" && access_token !== "") { // 有账号没有密码，则使用bid和accessToken登录
                mType = 2;
            }else{
                mType = 3;
            }
        }

        if (mType == 1) { // 有账号有密码，则春雷通行证登录
            console.log("requestBoyaaPassportLogin"," account + pswd ==> _boyaaPassportLogin");
            this._boyaaPassportLogin(loginAccount,loginPsd,bid,access_token);

        }else if (mType == 2) { // 有账号没有密码，则使用bid和accessToken登录
            console.log("requestBoyaaPassportLogin"," account + bid + token ==> _boyaaPassportBidTokenLogin");
            this._boyaaPassportBidTokenLogin(loginAccount,loginPsd,bid,access_token);

        }else{
            console.log("requestBoyaaPassportLogin","nothing ==> requestGuestLogin");
            this.requestGuestLogin();
        }
    }

    //密码账户登录
    requestAccPswdLogin (account,password,reg_type,verifyCode){
        console.log("requestLoginWithPassword","account = ",account,"password = ",password);
        this._boyaaPassportLogin(account,password,null,null,reg_type,verifyCode);
    }

    //验证码登陆
    requestAccVerifyCodeLogin (account,reg_type,verifyCode, verify_login, captchaCode, agentcode){
        console.log("requestLoginWithPassword","account = ",account);
        this._boyaaPassportLogin(account,null,null,null,reg_type,verifyCode, verify_login, captchaCode, agentcode);
    }

    //春雷通行证登录（账号+密码）
    _boyaaPassportLogin (account,password?,bid?,access_token?,reg_type?,verifyCode?,verify_login?, captchaCode?, agentcode?){
        console.log("_boyaaPassportLogin","account = ",account,"password = ",password, "bid = ", bid, "access_token = ", access_token);

        let lType = loginType.BoyaaPassportLogin;
        let userType = uType.BoyaaPassport;

        let data = {};
        data['phone'] = account;
        data['pwd'] = password;
        data['flag']  = 0;

        let extraData = {};
        extraData['bid'] = bid;
        extraData['accesstoken'] = access_token;

        this.m_loginAccount = account;
        this.m_loginPswd = password;

        this.requestLoginParamData(lType,userType,data,extraData,reg_type,verifyCode,verify_login, captchaCode, agentcode);
    }

    ////春雷账号登录（账户+bid+token）
    _boyaaPassportBidTokenLogin (account,password,bid,access_token){
        console.log("_boyaaPassportBidTokenLogin","account = ",account,"bid = ",bid,"access_token = ",access_token);

        let lType = loginType.BoyaaPassportLogin;
        let userType = uType.BoyaaPassport;

        let data = {};
        data['phone'] = account;
        data['pwd'] = password;
        data['flag']  = 0;

        let extraData = {};
        extraData['bid'] = bid;
        extraData['accesstoken'] = access_token;

        this.m_loginAccount = account;

        this.requestLoginParamData(lType,userType,data,extraData);
    }

    //检查账号是否注册
    checkIsRegister (phone){
        console.log("checkIsRegister","phone = ",phone);
        kSocketManager.sendMsg(PhpSocketCmd.PHP_LOGIN_LOGIC_checkReg,{type:"PHONE",byacc:phone});
    }

    onCheckIsRegisterCallBack (isSuccess,info,requestParam){
        console.log("onCheckIsRegisterCallBack","isSuccess = ",isSuccess,"info = ",info);

        let isRegister = true;
        if (isSuccess) {
            isRegister = (info.flag !== 0);
        }

        this.notify(this.Delegate.onCheckIsRegisterCallBack,{isRegister});
    }

    //请求常用设备验证码
    requestDeviceVerifyCode (phone,type) { //type : "sms"消息  “voice”语音
        console.log("requestDeviceVerifyCode","phone = ",phone);
        kSocketManager.sendMsg(PhpSocketCmd.PHP_VERIFY_DEVICE,{phone:phone,sendType:type});
    }

    //获取验证码
    requestVerifyCode (phone){
        console.log("requestVerifyCode","phone = ",phone);
        kSocketManager.sendMsg(PhpSocketCmd.PHP_LOGIN_sendResetToken,{type:"PHONE",byacc:phone});
    }

    onGetVerifyCodeCallBack (isSuccess, info){
        console.log("onGetVerifyCodeCallBack","isSuccess = ",isSuccess,"info = ", info);

        let isSuccess1 = (info['errorType'] == eVerifyCodeType.ResetPswd || info['errorType'] == eVerifyCodeType.Register);

        this.notify(this.Delegate.onGetVerifyCodeCallBack,{isSuccess,info});
    }

    //重置密码
    requestResetPswd (account,verifycode,newpassword,errorType){
        console.log("requestResetPswd","account = ",account,"verifycode = ",verifycode,"newpassword = ",newpassword,"errorType = ",errorType);

        let data = {};
        data['byacc'] = account;
        data['pwd'] = newpassword;
        data['token'] = verifycode;
        data['type'] = "PHONE";
        kSocketManager.sendMsg(PhpSocketCmd.PHP_LOGIN_resetPwd, data);
    }

    onResetPswdCallBack (isSuccess, info){
        console.log("onResetPswdCallBack","info = ", info);

        let isSuccess1 = info['errorType'] == 1030;//(1030:密码重置成功)
        this.notify(this.Delegate.onResetPswdCallBack,{isSuccess,info});
    }

    //请求第三方登录
    requestThirdPartyLogin (isBinding){
        console.log("requestThirdPartyLogin");
    
    }

    //请求第三方登出
    requestThirdPartyLogout (loginType){
        console.log("requestThirdPartyLogout");
    }

    //茶餐厅弹窗上报
    requestReportDialog (reportType){
        kSocketManager.sendMsg(PhpSocketCmd.PHP_REPORT_DIALOG, {df_shangjia : 1, type : reportType || 0})
    }

    //回调么啥用
    onReprotDialogCallback (isSuccess, info){}


    //第三方登录成功回调
    onThirdPartyLoginCallBack (isSuccess, loginType, uType, token, param, extraData,regType){
    }

    //请求第三方切换账号
    requestThirdPartySwitchAccount (){
    }

    //第三方切换账号回调
    onThirdPartySwitchAccountCallBack (isSuccess, loginType, uType, token, param, extraData, reg_type){
    }

    _getLoginCheckInfo (param_data,curTime,loginType,uType,token,imei,imsi){
    }

    ////////////////////////////////////////////////////////////////////////////////////////////////////-
    requestLoginParamData (loginType, uType, in_param?:object, in_extParam?:object, reg_type?:number, verifyCode?:number, verify_login?:number, captchaCode?:number, agentcode?:string){
        let param1024 = {
            ['loginType'] 		: loginType,
            ['uType'] 			: uType,
            ['in_param']  		: in_param,
            ['in_extParam']  	: in_extParam,
            ['reg_type']  		: reg_type,
            ['verifyCode']  	: verifyCode,
            ['verify_login']  	: verify_login,
            ['captchaCode']  	: captchaCode,
            ['agentcode']  		: agentcode,
        }
        
        // console.log("requestLoginParamData","loginType = ",loginType,"uType = ",uType, "param1024 = ", param1024);
        // kClientInfo.getPhoneInfo();

        let curTime = Utils.timeEx();
        let param_data = this.__getDefaultParamData();
        // this._getLoginCheckInfo(param_data,curTime,loginType,uType,this.m_loginDataInterface.getLastToken(),kClientInfo.getImei(),kClientInfo.getImsi());

        if (reg_type){
            param_data['reg_type'] = reg_type;
        }
        if (loginType) {
            param_data['login_type'] = loginType;
        }
        if (uType) {
            param_data['utype'] = uType;
        }
        param_data['access_token'] = kLoginDataInterface.getLastToken();
        param_data['mid'] = kLoginDataInterface.getLastMid();

        if (verifyCode) {
            param_data['verify_code'] = verifyCode;
        }

        if (agentcode && agentcode !== "") {
            param_data['agentcode'] = agentcode;
        }

        if (captchaCode) {
            param_data['captcha'] = captchaCode;
        }

        if (verify_login) {
            param_data['verify_login'] = verify_login;
        }

        // if (String(s_guid) !== "") {
        //     param_data['guid'] = "{9303A256-9325-49D1-9799-8B0B8D24E398}99";
        // }
        //把in_param 参数赋值到外层
        for (let k in (in_param || {})) {
            let v = in_param[k];
            if (k && v) {
                param_data[k] = v;
            }
        }

        let extParam_data = this.__getDefaultExtramParam();
        extParam_data['timestamp'] = curTime;
        for (let k in (in_extParam || {})) {
            let v = in_extParam[k];
            if (k && v) {
                extParam_data[k] = v;
            }
        }

        param_data['param'] = Encrypt.JsonEncode(extParam_data);

        // kLoginDataInterface.setCurLoginType(loginType);
        kLoginDataInterface.saveLoginAccountInfo(param_data);


        if(in_param && in_param['pwd']){
            let pwd = in_param['pwd'];
            this.m_loginPswd = pwd;
            let md5Pwd = Md5(pwd);
            param_data['pwd'] = md5Pwd;
        }

        // console.log("requestLoginParamData", "param_data = ", param_data);
        
        this._sendLoginMsg(param_data);
    }

    __getDefaultParamData (){
        let param_data = {};

        param_data['api_ver'] = 2; //接口版本号
        param_data['channel_id'] = ""//kClientInfo.getChannelId();
        param_data['channelKey'] = ""//kClientInfo.getChannelKey();
        param_data['mac'] = ""//kClientInfo.getMachineId();
        param_data['machine_type'] = "iPhone"//kClientInfo.getPhoneModel();
        param_data['os'] = "android_4.0.0"//kClientInfo.getOSVersion();
        param_data['resolution'] = "925*450"//string.format("%d*%d",System.getScreenWidth(),System.getScreenHeight());
        param_data['imsi'] = ""//kClientInfo.getImsi();
        param_data['operator'] = -1//kClientInfo.getPhoneCardType();
        param_data['net'] = -1//kClientInfo.getNetworkType();
        param_data['guid'] = Platform.DeviceID//"{9303A256-9325-49D1-9799-8B0B8D24E398}99"//kClientInfo.getGuid();
        param_data['nick'] = "iPhone"//kClientInfo.getPhoneModel();
        param_data['appid'] = 6603000//kClientInfo.getAppId();
        param_data['version'] = "";
        param_data['hall_version'] = 4200;
        param_data['login_type'] = 4;
        param_data['utype'] = 1;
        param_data['sex'] = 0;
        param_data['phone'] = this.m_phoneNum || "";
        param_data['access_token'] = "";
        param_data['pwd'] = "";
        param_data['verify_code'] = -1;
        param_data['verify_msg'] = "";
        param_data['verify_word'] = "";
        // if (System.getPlatform() == kPlatformAndroid) {
        //     param_data['screenInch'] = NativeDevice.DisplayInfo.getInches();
        // }

        param_data['param'] = "";

        return param_data;
    }

    __getDefaultExtramParam (){
        let extraParam = {};
        extraParam['iccid'] = ""//kClientInfo.getIccid();
        extraParam['imei']  = ""//kClientInfo.getImei();
        extraParam['imsi']  = ""//kClientInfo.getImsi();
        extraParam['timestamp'] = String(Utils.timeEx());
        extraParam['safecode'] = ""//kClientInfo.getSignDeviceId();
        extraParam['safecode_mac'] = ""//kClientInfo.getSignMacAddress();
        extraParam['safecode_guid'] = ""//kClientInfo.getSignGuid();
        extraParam['factoryid'] = ""//kClientInfo.getFactoryId();
        extraParam['update_site_realtime'] = 1; //客户端是否支持登录接口更新请求入口配置（切服务器）
        // extraParam['bundleId'] = kClientInfo.getBundleId();
        extraParam['openId'] = kLoginDataInterface.getLastOpenId();
        // console.log('__getDefaultExtramParam extraParam =', extraParam)
        return extraParam;
    }

    _sendLoginMsg (param_data){
        // console.log('LoginLogic_sendLoginMsg adIdentifier =', param_data.adIdentifier, param_data)
        this.notify(this.Delegate.onLogining);
        // if (kLoginDataInterface.getIsLoginSuccess()) {
        //     this._switchAccount(param_data);
        // }else{
            this._LoginAccount(param_data);
        // }
    }

    // 登录请求
    _LoginAccount (param_data){
        
        // if (this.m_requestLoginNum < this.LOGINMAXNUM) {
            // DataReport.getInstance().report(DataReportConfig.kLoginRequest);
            this.m_requestLoginNum = this.m_requestLoginNum + 1;
            kLoginDataInterface.setLoginState(eLoginState.Logining);
            kLoginDataInterface.setRegisterIsFirstLogin(false);
            this.m_requestLoginParamData = param_data;
            // this._startTimeoutTimer(6*1000);
            // this.m_socketManager.resetHeartTimeOut(10000);
            kSocketManager.sendMsg(PhpSocketCmd.PHP_CORE_LOGIN,param_data);
            // console.log("LoginLogic._LoginAccount param_data:", param_data);
            // this.reportLoginLog("f:login");
            return true;
        // }else{
        //     console.log("LoginLogic._LoginAccount","m_requestLoginNum",this.m_requestLoginNum);
        //     this.m_requestLoginNum = 0;
        // }
        // return false;
    }

    // 当前登录失败，再次请求登陆
    _reRequestLogin (data){
        if (data && this.m_requestLoginNum < this.LOGINMAXNUM) {
            return this._LoginAccount(data);
        }
        this.reportLoginLog("f=error");
        return false;
    }

    resetLoginNum (){
        this.m_requestLoginNum = 0;
        this.m_requestLoginParamData = {};
    }

    //切换账号
    _switchAccount (param_data){
        kLoginDataInterface.setLoginState(eLoginState.Switching);
        kLoginDataInterface.setSwitchFlag(true);
    }


    onLoginCallBack (data:any){
        // this.notify(this.Delegate.onLoginCallBack,data);
        if (data){
            this._clearTimeoutTimer();
            let isSucess = data['isSure'];
            let info =  data['info'];
            let param =  data['phpRequestParam'];
            console.log("onLoginCallBack","isSucess = ",isSucess, (info || {}));
    
            let resultInfo = {};
            if (!isSucess) {
                console.log("onLoginCallBack", "failed for not isSuccess");
    
                resultInfo = info;
                this.uploadLoginErr(eLoginError.ERR_TIME_OUT);
                this.uploadErrLog(eServerError.SER_ERR_LOGIN_TIME_OUT);
    
                if (param.login_type == loginType.AppleLogin) {
                    // NativeEvent.getInstance().clearAppleLogin();
                }

                if(data.errInfo.extraInfo.msg){
                    ToastManager.showToast(data.errInfo.extraInfo.msg);
                    return false
                }
            }else{
                if (!info.game || !info.user || !info.account) {
                    console.log("onLoginCallBack", "failed for empty param");
                    this.uploadLoginErr(eLoginError.ERR_RETURN_DATA);
                    this.uploadErrLog(eServerError.SER_ERR_RETURN_DATA);
                    isSucess = false;
                    resultInfo = {};
                    
                }else{
                    console.log("onLoginCallBack", "success");
    
                    // kUserInfoData:cleanup();
                    // kClientInfo:setRegionId(info.user.region);
                    // WelfareDataInterface.getInstance().setActImg(info.user.actImg);
                    kLoginDataInterface.setLoginState(eLoginState.None);
    
                    // LotteryBoxDataInterface.getInstance().setLotteryBoxCurVersion(info.switch.lotteryBoxVersion);
                    let {user, game, account, gswitch} = this._initLoginInfo(info.user,info.game,info.account);
                    this.saveCurLoginInfo(user, game, account);
    
                    isSucess = true;
                    this.m_switchAccountParam = null;
    
                    resultInfo = {["user"] : user, ["game"] : game, ["account"] : account, ["switch"] : gswitch};
                }
            }
    
            kLoginDataInterface.setForbidLogin(false);
            if (isSucess) {
                kLoginDataInterface.setLoginState(eLoginState.LoginSuccess);
                this.onLoginSuccess(resultInfo['user'], resultInfo['game'], resultInfo['account'], resultInfo['switch']);
                this.resetLoginNum();
            }else{
    
                //走注册接口活绑定接口成功后，第一次登录失败后，去掉动画。
                if (kLoginDataInterface.isRegisterFirstLogin()) {
                    // LayerManagerIsolater.getInstance().hide("register_money_anim");
                }
    
                if (resultInfo && resultInfo['errorType'] == TIME_OUT) {
                    this.onLoginTimeout();
                }else{
                    kLoginDataInterface.setLoginState(eLoginState.LoginFailed);
                    this.onLoginFailed(resultInfo,param);
                    this.resetLoginNum();
                }
            }

            if(isSucess){
                this.m_loginAccount = null;
                kLoginDataInterface.setSwitchFlag(false);
                kSocketManager.startHeartBeat();
                EventDispatcher.dispatch(LogicEvent.LOGIN_SUCCESS);
            }
            // HallDataInterface.getInstance().getAdPosConfig()	
    
            return true;
        }
    }

    // 更新开关数据
    updateSwitchInfo ( switchInfo){
        if (!switchInfo) {
            return;
        }
        
        console.log("LoginLogic_switchInfo", switchInfo)

        if (switchInfo.petPaySwitch) {
            // PetPayDataInterface.getInstance().setPetPaySwitch(switchInfo.petPaySwitch);
        }

        if (switchInfo.miniGameSwitch) {
            // MiniGameDataInterface.getInstance().setSwitch(switchInfo.miniGameSwitch)
        }
    }

    onLoginSuccess (userinfo,gameinfo,accountinfo, switchInfo){
        console.log("LoginLogic.onLoginSuccess", userinfo,gameinfo,accountinfo,switchInfo)
        // DataReport.getInstance().report(DataReportConfig.kLoginSuccess);
        console.log("onLoginSuccess");
        this.uploadErrLog();

        // GetuiInfo.getInstance().getCurrentClientId();

        //清除数据
        this.__cleanUpCacheData();

        if (userinfo && userinfo.headFrame) {
            // MoneyTreeDataInterface.getInstance().initHeadFrameInfo(userinfo.headFrame)
        }

        if (switchInfo) {
            this.updateSwitchInfo(switchInfo);
        }

        if (gameinfo && gameinfo.dailyGiftPackageReward) {
            // HallDataInterface.getInstance().setDailyGiftPackageReward(gameinfo.dailyGiftPackageReward);
        }

        if (!this.isHuaWeiChannel() && userinfo) {
            let adLevel = Number(userinfo.adLevel) || 0;
            let nobleLevel = Number(userinfo.nobleLevel) || 0;
        }
        
        this._setAppsFlyerCustomerId(userinfo.mid)

        let reportData = {};
        reportData["userCid"] = userinfo.cid;
        reportData["userMid"] = userinfo.mid;
        let reportStr = Encrypt.JsonEncode(reportData);
        if (accountinfo.register && accountinfo.register == 1) {
            // //新注册用户 统计一下
            // NativeEvent.getInstance().appsflyerStatistics("af_complete_registration",reportStr);
            // if(accountinfo.login_type == 16 && accountinfo.utype == 12) {
            //     //FB账号新注册上报到fb和af
            //     NativeEvent.getInstance().facebookStatistics("fb_fblogin_registration");
            // }
        }
        

        // HallDataInterface.getInstance().setLoginData(userinfo,gameinfo,accountinfo);
        if (!kLoginDataInterface.isFirstLogin()) {
            this.checkRequestLoginData();
        }

        this.notify(this.Delegate.onLoginSuccess,{userinfo, gameinfo, accountinfo, switchInfo});

    }

    _setAppsFlyerCustomerId (mid){
    }

    checkRequestLoginData (){
    }

    __cleanUpCacheData (){
        this.__releaseDelayAnim();
    }

    __requestData (userinfo){
        this.__requestDataImmediately(userinfo);
        this.__requestDataDelay();

        // HallDataInterface.getInstance().setLoginData();
    }

    __requestDataImmediately( userinfo){
    }

    __requestDataDelay (){
        // let requestQueue = [];
        // let pushRequestToQueue = function(delay, this, func, data){
        //     let item = {deadTime : (System.getBootTime() + delay), this : this, func : func, args : data };
        //     requestQueue.push(item);
        // }

        // //核心数据
        // pushRequestToQueue(100, HallDataInterface.getInstance(), "requestGetCoreInitInfo");
        this.__releaseDelayAnim();
        
    }

    __releaseDelayAnim (){
        console.log("__releaseDelayAnim");
        this.unscheduleAllCallbacks();
    }

    onLoginFailed (errInfo,param){
    }

    // socket连成功
    onSocketConnectSuccess (){
        console.log("onSocketConnectSuccess~~~~~~~~~~~~~~~~~~~~~~~~~~~~",kLoginDataInterface.getLoginState());

        // if(AppConst.environment == EAppEnvironment.TEST){

        // }else{
        //     this.requestAutoLogin();
        // }
        // this.__checkSwitchAccount();

        if (kLoginDataInterface.getLoginState() == eLoginState.LoginSuccess) {
            this.requestAutoLogin();
        }


    }

    // socket重连成功
    onSocketReConnected () {
        console.log("--------------onSocketReConnected");
        //经测试，在win32上时切换账号时，会迅速的接收到这个消息，但在android上则会收到连接失败的消息
        //目测是2个socket库不一致
        // this.requestAutoLogin();
        // this.__checkSwitchAccount();
    }

    __checkSwitchAccount (){
        console.log("enter __checkSwitchAccount");
        // this.requestAutoLogin();
    }

    __isAccountSwitching (){
        console.log("__isAccountSwitching", "loginstate = ", kLoginDataInterface.getLoginState() );
        // return kLoginDataInterface.getLoginState() == eLoginState.Switching && this.m_switchAccountParam;
        return true;
    }

    requestRefreshIdiom (p_lastId){
        kSocketManager.sendMsg(PhpSocketCmd.PHP_IDIOM_FRESH,{id:p_lastId});
    }

    onIdiomFresh (isSuccess, info){
        // LoadingView.getInstance().hidden();
        this.notify(this.Delegate.onIdiomFresh,{isSuccess,info});
    }

    ////////////////////////////////////////////////////////////////////////////////////////////////-
    _startTimeoutTimer (time){
        console.log("_startTimeoutTimer");
    }

    _clearTimeoutTimer (){
    }

    onLoginTimeout (){
    }

    _initLoginInfo (user, game?, account?, gswitch?){

        user.mid = Number(user.mid) || -1;
        user.appid = Number(user.appid) || -1;
        user.nick = user.nick || "";
        user.avatar_s = user.avatar_s || "";
        user.avatar_m = user.avatar_m || "";
        user.avatar_b = user.avatar_b || "";
        user.status = Number(user.status) || -1;
        user.lastlogin = Number(user.lastlogin);
        user.sex = Number(user.sex);
        user.join = Number(user.join);
        user.ssid = user.ssid || "";
        user.hometown = user.hometown;
        user.city = user.city;
        user.platformid = user.platformid || "";
        user.byacc = user.byacc;
        user.isOnlyName = Number(user.isOnlyName) || 0;
        user.headFrame = user.headFrame;
        user.updatePhone = Number(user.updatePhone) || 0;

        game.exp = Number(game.exp);
        game.money = Number(game.money);
        game.safebox = Number(game.safebox);
        game.totalmoney = Number(game.totalmoney);
        game.bdiamond = Number(game.bdiamond);
        game.silver = Number(game.silver);

        account.access_token = account.access_token || "";
        account.bid = account.bid;
        account.login_type = Number(account.login_type);
        account.guid = account.guid || "";
        account.register = Number(account.register);

        account.utype = Number(account.utype);
        gswitch = gswitch || {};

        return {user:user, game:game, account:account, gswitch:gswitch};
    }

    saveCurLoginInfo (userInfo,gameInfo,accountInfo){
        console.log("saveCurLoginInfo");
        if ((!userInfo) || (!gameInfo) || (!accountInfo)) {
            console.log("saveCurLoginInfo", "failed");
            return;
        }

        // sys.localStorage.setItem("lastCid",userInfo.cid || userInfo.mid)

        kUserInfoData.setNotifyStatus(false);

        kUserInfoData.setHallVersion(4200);
        kUserInfoData.setUserId(userInfo.mid);
        kUserInfoData.setUserCid(userInfo.cid || userInfo.mid);
        kUserInfoData.setNickname(userInfo.nick);
        kUserInfoData.setAppId(userInfo.appid);
        kUserInfoData.setFriendDes(userInfo.friend_des);
        kUserInfoData.setUType(userInfo.utype);
        kUserInfoData.setAvatar_s(userInfo.avatar_s);
        kUserInfoData.setAvatar_m(userInfo.avatar_m);
        kUserInfoData.setAvatar_b(userInfo.avatar_b);
        kUserInfoData.setOnlyName(userInfo.isOnlyName)
        kUserInfoData.setUserIP(userInfo.ip)
        kUserInfoData.setUserUpdatePhone(userInfo.updatePhone)

        let isForbidGuestLogin = (userInfo.is_guide_by == 1) && true || false;
        kLoginDataInterface.setShieldGuestLogin(isForbidGuestLogin);

        kUserInfoData.setStatus(userInfo.status);
        kUserInfoData.setLastLoginTime(userInfo.lastlogin);
        kUserInfoData.setSex(userInfo.sex);
        kUserInfoData.setCity(userInfo.city);
        kUserInfoData.setRegisterTime(userInfo.join);
        kUserInfoData.setSsid(userInfo.ssid);

        kUserInfoData.setExp(gameInfo.exp);
        kUserInfoData.setMoney(gameInfo.money);
        kUserInfoData.setSafeBoxCurMoney(gameInfo.safebox);
        kUserInfoData.setDiamond(gameInfo.bdiamond);
        kUserInfoData.setCrystal(gameInfo.crystal);
        kUserInfoData.setSafeBoxCurCrystal(gameInfo.crystalsafebox);

        kUserInfoData.setHometown(userInfo.hometown);
        kUserInfoData.setPlatformid(userInfo.platformid);
        kUserInfoData.setIsCurRegister(accountInfo.register == 1);

        // kClientInfo.setPhoneCardType(accountInfo.operator);

        kUserInfoData.setIsSVIP(Number(userInfo.isSuperVip) == 1)

        kUserInfoData.setNotifyStatus(true);

        // dict_set_int(kDFQPGame , kUserId , kUserInfoData.getUserId());
        // dict_save(kDFQPGame);

        // kPropManager.clear();

        let data = {};
        data['imsi'] = Platform.DeviceID//kClientInfo.getImsi();
        data['mid'] = userInfo.mid;
        data['byacc'] = userInfo.byacc;
        data['nick'] = userInfo.nick;
        data['sex'] = userInfo.sex;
        data['uType'] = accountInfo.utype;
        data['token'] = accountInfo.access_token;
        data['bid'] = accountInfo.bid;
        data['phoneNum'] = accountInfo.phone;
        data['loginType'] = accountInfo.login_type;
        data['openId'] = accountInfo.openId;
        data['email'] = userInfo.email;
        data['phone'] = userInfo.phone;
        data['zone'] = accountInfo.zone;

        kLoginDataInterface.setLastLoginInfo(data);

        console.log("saveCurLoginInfo", "data = ", data);
        if (data['uType'] == uType.BoyaaPassport) {
            kLoginDataInterface.addLoginInfo(userInfo.byacc,this.m_loginPswd,accountInfo.bid,accountInfo.access_token);
        }

        if (data['uType'] == uType.Email) {
            kLoginDataInterface.addLoginInfo(userInfo.email,this.m_loginPswd,accountInfo.bid,accountInfo.access_token,userInfo.email);
        }else if (data['uType'] == uType.Phone) {
            kLoginDataInterface.addLoginInfo(userInfo.phone,this.m_loginPswd,accountInfo.bid,accountInfo.access_token,null,userInfo.phone,accountInfo.zone);
        }

        // let login_type = kLoginDataInterface.getCurLoginType();
        // let param = kLoginDataInterface.getLoginAccountInfo();
        // if(login_type == loginType.PhoneLogin){
        //     kLoginLogic.addAccountInfo(1,param.phone,param.pwd)
        // }else if(login_type == loginType.EmailLogin){
        //     kLoginLogic.addAccountInfo(2,param.email,param.pwd)
        // }
    }
    ////////////////////////////////////////错误日志上报//////////////////////////////////
    uploadLoginErr (errorType?){
    }

    //上报错误日志到后台
    uploadErrLog (errType?){
    }

    // 登陆异常时上报信息
    reportLoginLog (exMsg,isPing?,isReport?){
        // SocketReport.getInstance().report(null,exMsg,isPing,isReport);
    }

    // //type 1:手機  2郵件
    // addAccountInfo(type:number,account:string,password:string){
    //     let saveKey = type == 1 ? 'phoneSaveInfo' : 'emailSaveInfo'
    //     let info = sys.localStorage.getItem(saveKey);
    //     info = info || `[]`;
    //     let infoJson:Array<any> = JSON.parse(info);

    //     let it = infoJson.find(item => item.account == account);

    //     if(it !== undefined)
    //         return

    //     let data = {
    //         account:account,
    //         password:password
    //     }
    //     infoJson.push(data);
    //     sys.localStorage.setItem(saveKey,JSON.stringify(infoJson));
    // }

    // deleteAccountInfo(type:number,account:string){
    //     let saveKey = type == 1 ? 'phoneSaveInfo' : 'emailSaveInfo'
    //     let info = sys.localStorage.getItem(saveKey);
    //     info = info || `[]`;
    //     let infoJson:Array<any> = JSON.parse(info);

    //     for(let i=0; i<infoJson.length;i++){
    //         if(infoJson[i].account == account){
    //             infoJson.splice(i,1);
    //             break
    //         }
    //     }
    //     sys.localStorage.setItem(saveKey,JSON.stringify(infoJson));
    // }

    // getAccountInfo(type:number){
    //     let saveKey = type == 1 ? 'phoneSaveInfo' : 'emailSaveInfo';
    //     let info = sys.localStorage.getItem(saveKey);
    //     info = info || `[]`;
    //     let infoJson:Array<any> = JSON.parse(info);
    //     return infoJson;
    // }
}

export const kLoginLogic = LoginLogic.getInstance()
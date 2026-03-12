/**
 * 
 * @FileName. CustomComponent.ts
 * @ClassName. CustomComponent
 * @Author. windliujie
 * @CreateDate. Fri Mar 29 2024 16.45.16 GMT+0800 (中国标准时间)
 * @FilePath. db.//assets/game_main/modules/login/data/CustomComponent.ts
 * @Description. 
 * 
 */
import {loginType, uType, eRegType, eRegisterErr, eKickoutErr, eLoginFailErr, eVerifyCodeType, eLoginState, eLoginError, eServerError, eBindingGuideType, loginTypeStr} from "./LoginConstants";
import { kSocketManager } from "framework/net/socket/SocketManager";
import { PhpSocketCmd } from "framework/net/socket/PhpSocketCmd";
import { AccountHistory } from "./AccountHistory";
import {DataInterfaceBase} from "common/base/DataInterfaceBase"
import { LastLoginInfo } from "./LastLoginInfo";
import { _decorator, Component, Node } from 'cc';
import { EventDispatcher } from "framework/event/EventDispatcher";
import { LogicEvent } from "common/event/LogicEvent";
import { ToastManager } from "common/manager/ToastManager";
const { ccclass, property } = _decorator;

@ccclass('LoginDataInterface')
export class LoginDataInterface extends DataInterfaceBase {
    
    private static m_instance: LoginDataInterface;
    // private m_socketManager:SocketManager;
    m_firstLogin:boolean = false;
    m_registerFirstLogin:boolean = false;
    m_isShiledGuestLogin:boolean = false;
    m_isForbidLogin:boolean = false;
    m_isSwitchAccount:boolean = false;
    m_isChangeAccountForExit:boolean = false;
    m_loginState:number = 0;
    m_accountHistory:AccountHistory;
    m_lastLoginInfo:LastLoginInfo;
    m_curLoginType:number = 0;
    m_switchFlag:number =0;
    m_isChangeAccount:number =0;
    m_isCloseAccount:number =0;
    m_loginAccountInfo:any = {};
    m_isLogout:boolean  = false;
    Delegate = {
        onServerRequestReLogin : "onServerRequestReLogin",
        onLoginStateChanged : "onLoginStateChanged",
    };

    s_socketCmdFuncMap = {
        // [PhpSocketCmd.PHP_LOGIN_SENDEMAILCODE] : this.onRequestPhoneCheckCode.bind(this),
    }

    constructor() {
        super();
        this._initData();
        // kClientInfo.setObserver(this);
    }

    public static getInstance():LoginDataInterface{
        if(this.m_instance == null){
            this.m_instance = new LoginDataInterface();
        }
        return this.m_instance;
    }

    public static releaseInstance(){
        console.log("LoginDataInterface releaseInstance");
        if(this.m_instance){
            this.m_instance = null;
        }
    }

    protected onDestroy?(): void{
        // kClientInfo.clearObserver(this);

        // // delete(this.m_accountHistory);
        // this.m_accountHistory = null;

        // // delete(this.m_imsiPhoneHistory);
        // this.m_imsiPhoneHistory = null;

        // // delete(this.m_lastLoginInfo);
        // this.m_lastLoginInfo = null;

        // // delete(this.m_accountHistoryThirdParty);
        // this.m_accountHistoryThirdParty = null;
    }


    _initData (){
        // this.m_accountHistory = new(AccountHistory,this);
        // this.m_accountHistoryThirdParty = new(AccountHistoryThirdParty,this);
        // this.m_imsiPhoneHistory = new(ImsiPhoneHistory,this);	
        this.m_accountHistory = new AccountHistory();	
        this.m_lastLoginInfo = new LastLoginInfo ();
        // this.m_socketManager = SocketManager.getInstance();
    }
    ////////////////////////////////////////////////////////////////////////////////////////-
    setFirstLogin (p_bool){
        console.log("setFirstLogin", p_bool);
        this.m_firstLogin = p_bool;
    }

    isFirstLogin ():boolean{
        console.log("isFirstLogin", this.m_firstLogin);
        return this.m_firstLogin ;
    }

    setRegisterIsFirstLogin (p_bool){
        this.m_registerFirstLogin = p_bool;
    }

    isRegisterFirstLogin ():boolean{
        return this.m_registerFirstLogin ;
    }

    //玩家登录状态
    setLoginState (state){
        // console.log("setLoginState state =", state, " this.m_loginState = ", this.m_loginState);
        if (state == eLoginState.MultiDeviceLogin) {
            console.log("MultiDeviceLogin ","setLoginState MultiDeviceLogin");
        } 

        if (state == eLoginState.ServerStop) {
            console.log("setLoginState server stop");
            kSocketManager.setServerStoped();
        }

        if (this.m_loginState !== state) {
            console.log("setLoginState enter");
            let lastLoginState = this.m_loginState;
            this.m_loginState = state;
            this.notify(this.Delegate.onLoginStateChanged, {state : this.m_loginState, last : lastLoginState});
        }
    }

    getLoginState (){
        return this.m_loginState || eLoginState.None;
    }

    getIsLoging (){
        let loginState = this.getLoginState();
        return loginState == eLoginState.Logining || loginState == eLoginState.Switching;
    }

    getIsLoginSuccess (){
        let loginState = this.getLoginState();
        return loginState == eLoginState.LoginSuccess;
    }

    getIsMultiLogin (){
        let loginState = this.getLoginState();
        return loginState == eLoginState.MultiDeviceLogin;
    }

    getIsPhpKickout (){
        let loginState = this.getLoginState();
        return loginState == eLoginState.PhpKickout;	
    }

    getIsPhpSessionTimeOut (){
        let loginState = this.getLoginState();
        return loginState == eLoginState.SessionTimeOut;	
    }

    getIsOffline (){
        let loginState = this.getLoginState();
        return loginState == eLoginState.Offline;
    }

    getIsStopServer (){
        let loginState = this.getLoginState();
        return loginState == eLoginState.ServerStop;
    }

    getNetWorkAvalible (){
        // return kClientInfo.getNetWorkAvalible();
    }

    openNetSettings (){
        // NativeEvent.getInstance().openNetSettings();
    }


    //server通知重新登录
    onServerRequestReLogin (){
        this.setLoginState(eLoginState.None);
        this.notify(this.Delegate.onServerRequestReLogin, {});
    }
    ////////////////////////////////////////////////////////////////////////////////////////-
    //获取账户登录的历史记录
    getAccountHistory ():any[]{		
        return this.m_accountHistory.getAccount();
    }

    getFillAcccountHistory(key:string):any[]{
        let history:any[] = this.getAccountHistory();
        let fillData = [];
        for(let i = 0; i<history.length; i++){
            if(history[i][key]){
                fillData.push(history[i]);
            }
        }
        return fillData;
    }

    //根据账号获取密码
    getPsdByAccount (loginAccount){
        if(!loginAccount)
            return '';
        
        let data:any[] = this.getAccountHistory();
        for (let i in data) {
            let v = data[i];
            if (v && v.loginAccount == loginAccount) {
                return v.loginPsd;
            }
        }

        return "";
    }

    //新增账户登录信息
    addLoginInfo (loginAccount,loginPsd,bid?,access_token?,email?,phone?,zone?)	{	
        if ((! loginAccount) || (loginAccount == "")) {
            return; 	
        } 

        let data:any[] = this.getAccountHistory();
        for (let i in data) {
            let v = data[i];
            if (v && v.loginAccount == loginAccount) {
                data.splice(Number(i), 1);
                break;
            }
        }

        let temp = {["loginAccount"] : loginAccount,["loginPsd"]:loginPsd,["bid"]:bid,["access_token"]:access_token,["email"]:email,["phone"]:phone,["zone"]:zone};
        data.push(temp);

        this.m_accountHistory.updateData(true, data);
    }

    addLoginInfoThirdParty (loginTag,token,loginParams){
        // if (! loginTag || loginType == "") {
        //     return;
        // }

        // let data = {loginTag = loginTag, token = token, loginParams = loginParams}
        // this.m_accountHistoryThirdParty.updateData(true, data)

        // console.log("addLoginInfoThirdParty",loginTag,token,loginParams)
    }

    getLoginInfoThirdParty (loginTag){
        if (! loginTag || loginTag == "") {
            return;
        }

        // let data = this.m_accountHistoryThirdParty.getAccount();
        // if (data) {
        //     let loginInfo = data[loginTag];
        //     if (loginInfo) {
        //         console.log("getLoginInfoThirdParty",loginInfo.token,loginInfo.loginParams)
        //         return loginInfo.token, loginInfo.loginParams;
        //     }
        // }
        return;
    }

    clearLoginInfoThirdParty (){
        // this.m_accountHistoryThirdParty.cleanup();
    }

    //删除账户登录信息
    delLoginInfoByAccount (phone){
        phone = phone || "";
        phone = phone.trim();
        if (phone == "") {
            return;
        }
        
        let {isExsit,key,temp} = this.checkIsExsitLoginInfo(phone);	
        if (isExsit) {
            let data = this.getAccountHistory();
            data.splice(key,1);
            this.m_accountHistory.updateData(true,data);
        }
    }

    getLoginInfoByAccount (account){
        let {isExsit,key,temp} = this.checkIsExsitLoginInfo(account);
        return temp;
    }

    //根据账户检查是否存在，如果存在则返回该条记录
    checkIsExsitLoginInfo (account){
        let isExsit = false;
        let key;
        let temp = {};
        let accountList = this.getAccountHistory();
        for (let i in accountList) {
            let v = accountList[i];
            if (v) {
                if (v.loginAccount == account) {
                    isExsit = true;
                    key = i;
                    temp = v;
                    break;
                } 
            }
        }

        return {isExsit,key,temp};
    }
    //////////////////////////////////////////////////////////////-
    getImsiPhoneHistory (){
        // return this.m_imsiPhoneHistory.getImsiPhone();
    }
    addImsiPhone (imsi,phone){
        // imsi = imsi || "";
        // phone = phone || "";
        // imsi = string.trim(imsi);
        // phone = string.trim(phone);
        // if (imsi == "") || (phone == "") {
        //     return; 	
        // } 

        // let data = this.getImsiPhoneHistory();
        // let isInList = false;
        // for i,v in ipairs(data) do
        //     if v and v.imsi == imsi {
        //         if v.phone == phone {
        //             isInList = true;
        //         else
        //             table.remove(data,i);
        //         }
        //         break;
        //     }
        // }

        // if not isInList {
        //     let temp = {["imsi"]=imsi,["phone"]=phone};
        //     table.insert(data,temp);

        //     this.m_imsiPhoneHistory.updateData(true,data);
        // }
    }

    //获取手机号码
    getRecordPhoneNumByImsi (readImsi){	
        readImsi = readImsi || "";
        // readImsi = string.trim(readImsi);
        // if readImsi ~= "" {
        //     let imsiPhoneTable = this.getImsiPhoneHistory();
        //     for i,v in ipairs(imsiPhoneTable) do
        //         if v.imsi == readImsi {
        //             return v.phone;
        //         }
        //     }
        // }
        return "";
    }

    //获取imsi
    getRecordImsiByPhoneNum (phone)	{
        // phone = phone || "";
        // phone = string.trim(phone);	
        // if phone ~= "" {
        //     let imsiPhoneTable = this.getImsiPhoneHistory();
        //     for i,v in ipairs(imsiPhoneTable) do
        //         if v.phone == phone {
        //             return v.imsi;
        //         }
        //     }
        // }
        return "";
    }

    //判断是否换了sim卡,true改变了，fasle未改变 ，该方法不是很准
    isChangeSimCard (phone)	{
        // phone = phone || "";
        // phone = string.trim(phone);
        // if phone == "" {
        //     return true;
        // }

        // let curPhone = kClientInfo.getPhoneNum();
        // curPhone = curPhone || "";
        // curPhone = string.trim(curPhone);
        // if curPhone ~= "" {
        //     return not (phone == curPhone)//能读取到手机号
        // else

        //     let readImsi = kClientInfo.getImsi();
        //     readImsi = readImsi || "";
        //     readImsi = string.trim(readImsi);
        //     if readImsi ~= "" {
        //         //检查历史记录
        //         let imsiPhoneTable = this.getImsiPhoneHistory();
        //         for i,v in ipairs(imsiPhoneTable) do
        //             if v.imsi == readImsi {
        //                 return not (v.phone == phone);
        //             }
        //         }
        //     }
        // }

        return false;
    }

    //////////////////////////////////////////////////////////////////////////////-
    getLastLoginInfo (){
        return this.m_lastLoginInfo.getLastLoginInfo();
    }

    setLastLoginInfo (data){
        this.m_lastLoginInfo.updateData(true,data);
    }

    clearLastLoginInfo (){
        this.m_lastLoginInfo.clearLastLoginInfo();
    }

    getLastMid (){
        let lastInfo = this.getLastLoginInfo(); 
        return lastInfo['mid'] || 0;
    }

    getLastCid (){
        let lastInfo = this.getLastLoginInfo();
        return lastInfo['cid'] || 0;
    }

    getLastUType (){
        let lastInfo = this.getLastLoginInfo(); 
        // console.log("getLastUType lastInfo:", lastInfo);
        if (lastInfo && lastInfo['uType']){
            console.log("getLastUType", lastInfo['uType']);
            return lastInfo['uType'] || -1;
        }else{
            return -1;
        }
    }

    getLastImsi (){
        let lastInfo = this.getLastLoginInfo(); 
        return lastInfo['imsi'] || "";
    }

    getLastByacc (){
        let lastInfo = this.getLastLoginInfo(); 
        return lastInfo['byacc'] || "";
    }

    getLastEmail (){
        let lastInfo = this.getLastLoginInfo(); 
        return lastInfo['email'] || "";
    }

    getLastPhone (){
        let lastInfo = this.getLastLoginInfo(); 
        return lastInfo['phone'] || "";
    }

    getLastNickName (){
        let lastInfo = this.getLastLoginInfo(); 
        return lastInfo['nick'] || "";
    }

    getLastToken (){
        let lastInfo = this.getLastLoginInfo(); 
        return lastInfo['token'] || "";
    }

    getLastBid (){
        let lastInfo = this.getLastLoginInfo(); 
        return lastInfo['bid'] || "";
    }

    getLastPhoneNum (){
        let lastInfo = this.getLastLoginInfo(); 
        return lastInfo['phoneNum'] || "";
    }

    getLastSex (){
        let lastInfo = this.getLastLoginInfo(); 
        return lastInfo['sex'] || 0;
    }

    getLastOpenId (){
        let lastInfo = this.getLastLoginInfo(); 
        // console.log("getLastOpenId", lastInfo['openId']);
        return lastInfo['openId'] || "";
    }

    // setCurLoginType ( loginType){
    //     // console.log("setCurLoginType loginType = ", loginType);
    //     this.m_curLoginType = loginType;
    // }

    // getCurLoginType (){
    //     return this.m_curLoginType;
    // }


    saveLoginAccountInfo( info:any ){
        this.m_loginAccountInfo = info;
    }

    getLoginAccountInfo(){
        return this.m_loginAccountInfo;
    }

    //////////////////////////////////////////////////////////////////////////////-
    //检查手机号码是否是获取到的手机号
    isSelfPhone (phone)	{
        // let curPhoneNum = kClientInfo.getPhoneNum();
        // if (curPhoneNum == phone) { 
        //     return string.checkPhoneNumber(phone);
        // }else {
        //     return false;
        // } 
    }
    //////////////////////////////////////////////////////////////////////////////////

    //屏蔽试玩登录相关逻辑

    //是否屏蔽试玩登录
    setShieldGuestLogin ( isShiledGuestLogin){
        this.m_isShiledGuestLogin = isShiledGuestLogin;
    }

    isShiledGuestLogin():boolean {
        // return this.m_isShiledGuestLogin;
        return true; //690屏蔽试玩登录入口
    }

    //是否强制登录
    setForbidLogin ( isForbidLogin){
        this.m_isForbidLogin = isForbidLogin;
    }

    isForbidLogin (){
        return this.m_isForbidLogin;
    }

    //////////////////////////////////////////////////////////////////////////////////-
    // 设置切换账号标志
    setSwitchFlag ( flag){
        this.m_switchFlag = flag;
    }

    // 获取切换账号标志
    getSwitchFlag ( flag){
        return this.m_switchFlag;
    }

    // 判断是否绑定过微信
    hasUpgrade (){
        return this.m_lastLoginInfo.hasUpgrade();
    }

    // 判断是否登录过游客
    hasLoginGuest (){
        return this.m_lastLoginInfo.hasLoginGuest();
    }

    // 判断是否退出账号回到登陆选择界面，重新选择账号登陆
    setSwitchAccount (account){
        this.m_isSwitchAccount = account;
    }

    isSwitchAccount (){
        return this.m_isSwitchAccount;
    }

    // 是否从切换账号退出到登录入口
    setIsChangeAccountForExit (exit){
        this.m_isChangeAccountForExit = exit;
    }

    getIsChangeAccountForExit (){
        return this.m_isChangeAccountForExit;
    }

    // 获取地区区号
    getRegionCode (){
        let lastInfo = this.getLastLoginInfo(); 
        return lastInfo['zone'] || "";
    }

    setChangeAccount ( val){
        this.m_isChangeAccount = val;
    }

    getChangeAccount (){
        return this.m_isChangeAccount
    }

    // 请求注销账号
    setCloseAccount ( val){
        this.m_isCloseAccount = val
    }

    getCloseAccount (){
        return this.m_isCloseAccount
    }


    setIsLogout( islogout: boolean){
        this.m_isLogout = islogout;
    }

    getIsLogout(){
        return this.m_isLogout;
    }

    onRequestPhoneCheckCode( resultData:any ){
        // console.log("onRequestPhoneCheckCode:",resultData)
        // let params = resultData.phpRequestParam;
        
        // if (resultData.isSure) {
        //     ToastManager.showToast('驗證碼發送成功');
        //     EventDispatcher.dispatch(LogicEvent.LOGIN_SEND_CODE_RESULT,true,params.from)
        // } else {
        //     let msg = resultData.errInfo?.extraInfo?.msg || '发送失败';
        //     ToastManager.showToast(msg);
        //     EventDispatcher.dispatch(LogicEvent.LOGIN_SEND_CODE_RESULT,false,params.from)
        // }
    }
}
export const kLoginDataInterface = LoginDataInterface.getInstance()

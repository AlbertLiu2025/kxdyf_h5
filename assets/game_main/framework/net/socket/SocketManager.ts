import { Component, Tween, _decorator, log, tween } from "cc";
// import { gAccountData } from "common/data/UserInfo/UserDataInfo";
import { LogicEvent } from "common/event/LogicEvent";
import { Localization } from "common/localization/Localization";
import { ToastManager } from "common/manager/ToastManager";
import { HttpCmd } from "common/net/Http/HttpCmd";
import { HttpResultData } from "common/net/Http/HttpResultData";
import { NetManager } from "common/net/Http/NetManager";
import { EventDispatcher } from "framework/event/EventDispatcher";
import { LocalStorage } from "framework/localStorage/LocalStorage";
import { SocketData } from "framework/net/socket/SocketData";
import { QEHeadParser } from "framework/net/socketHeader/QEHeadParser";
import { Utils } from "framework/utils/Utils";
import { SocketReader } from "./SocketReader";
import { SocketWriter } from "./SocketWriter";
import { SocketProcesser } from "./SocketProcesser";
import { Encrypt } from "framework/utils/Encrypto";
import { SocketHandlersStack } from "common/net/socket/SocketHandlersStack";
// import { DetailData, PlayerInfo, gXCrashData } from "../../data/XCrashData";
// import { XCrashPathUtil } from "../../utils/XCrashPathUtil";
// import { XCrashPBConfig } from "./XCrashPBConfig";
import { MainSocket } from "./MainSocket";
import { PhpSocketCmd, PrefabPath, PHP_CMD_CONSTANT } from "./PhpSocketCmd";
import { SocketCmd } from "./SocketCmd";
import { PhpManager } from "./PhpManager";
import { DialogManager, DialogStyle } from "common/manager/DialogManager";
import { macro } from "cc";
import { CommonSocketWriter } from "common/net/socket/CommonSocketWriter";
import { CommonSocketReader } from "common/net/socket/CommonSocketReader";
import { kLoginLogic } from "modules/login/control/loginLogic";
import AppConst from "common/config/AppConst";
const { ccclass, property } = _decorator;

export enum SocketStatus {
    None = 0,
    Connecting = 1,
    Connected = 2,
    ConnectFailed = 3,
    HeartBeatTimeout = 4,
    Closing = 5,
    Closed = 6,
    Reconnecting = 7,
    Reconnected = 8,
    ReconnectFailed = 9,
}

export class SocketManager extends Component {
    private m_socket: MainSocket;
    private m_socketData: SocketData;
    public RecvFuncMap: Object = null;
    public RecvByteFuncMap: Object = null;
    private static m_instance: SocketManager;
    private m_heartBetTimes: number = 0;
    m_heartBetTimer: Tween<this>;
    onVisibilitychange: () => void;

    private sid: number = 0;
    private vertion: number = 0;
    private isPause: boolean = false;
    heartTimes: number;//当前心跳次数
    heartMaxTimes: number = 3;//心跳最大失败次数
    private m_socketStatus: number = 0;//socket当前连接状态
    private m_serverStoped: boolean = false;//是否停服
    private m_isSocketOpen: boolean = false;//是否打开了socket
    private m_socketWriter: CommonSocketWriter;
    private m_socketReader: CommonSocketReader;

    private m_packet_id = 0;//协议序列号
    private m_packets = {};//协议队列

    private m_socketReaders = [];//解析协议列表
    private m_socketWriters = [];//写入协议列表
    private m_socketProcessers = {};//执行协议列表

    private m_commonSocketReaders = {};//通用解析协议列表
    private m_commonSocketWriters = {};//通用写入协议列表
    private m_commonSocketProcessers = {};//通用执行协议列表

    private m_isClientClode: boolean = false;

    private constructor() {
        super();
        this.init();
    }

    public static getInstance(): SocketManager {
        if (SocketManager.m_instance == null) {
            SocketManager.m_instance = new SocketManager();
        }
        return SocketManager.m_instance;
    }

    public static releaseInstance() {
        console.log("SocketManager releaseInstance");
        if (SocketManager.m_instance) {
            SocketManager.clear()
            document.removeEventListener("visibilitychange", SocketManager.m_instance.onVisibilitychange)
            SocketManager.m_instance = null;
        }
    }

    static clear() {
        SocketManager.m_instance.stopHeartBeat()
        if (SocketManager.m_instance.m_socket) {
            SocketManager.m_instance.m_socket.closeSocket()
            SocketManager.m_instance.m_socket = null
        }
    }

    //连接socket
    public openSocket() {
        // console.log("SocketManager openSocket");
        if (this.m_serverStoped) {
            //停服后不再重新打开socket
            return
        }
        if (this.isSocketOpen() || this.isSocketOpening()) {
            return
        }
        this._setSocketStatus(SocketStatus.Connecting)
        this.connectServer()
    }

    //socket是否已经连接
    public isSocketOpen() {
        return this.m_isSocketOpen
    }

    //socket是否已经连接
    public isSocketOpening() {
        return false
    }

    //设置socket状态
    public _setSocketStatus(status: SocketStatus) {
        console.log("SocketManager _setSocketStatus status:", status);
        this.m_socketStatus = status ?? SocketStatus.None;
    }

    //设置停服
    public setServerStoped() {
        this.m_serverStoped = true;
    }

    closeSocket() {
        console.log("关闭socket")
        if (this.m_socket) {
            this.m_isClientClode = true;
            this.m_socket.closeSocket();
            this.m_socket = null
        }
        this.stopHeartBeat();
    }

    public init() {
        // console.log('SocketManager-init');
        // this.onVisibilitychange = () => {
        //     if (document.visibilityState == "visible") {
        //         this.sendRequestRoundData()
        //         this.isPause = false
        //     } else {
        //         this.isPause = true
        //     }
        // }

        if (PhpManager.getInstance()) {
            PhpManager.releaseInstance();
        }
        PhpManager.getInstance().init();
        PhpManager.getInstance().setReceivePhpPacket(this.onReceivePhpPacket.bind(this));
        // document.addEventListener("visibilitychange", this.onVisibilitychange)
        // this.asyncSmallGameGpsList();
        this.connectServer();

        // this.openSocket();

        this.m_socketWriter = new CommonSocketWriter();
        this.m_socketReader = new CommonSocketReader();
        this.addSocketWriter(this.m_socketWriter);
        this.addSocketReader(this.m_socketReader);
    }

    public connectServer() {
        console.log('SocketManager-connectServer')
        this.closeSocket();

        // //测试服
        // let webSocketAddr = 'wss://kxdh5proxy.boyaa.com:443'
        // let ip = "192.168.204.13"
        // let port = 14000

        // //正式服
        let webSocketAddr = AppConst.webSocketAddr;
        let ip = AppConst.ip;
        let port = AppConst.port;

        //192.168.170.57  21111  31111 41111 (11111 20202 Lua移动端使用)
        //外网写这个。端口先随便用一个

        this.m_socket = new MainSocket(webSocketAddr, ip, port, new QEHeadParser());
        this.m_socket.setCallBack(this.onMsgReceivePacket.bind(this),
            this.onReconnectFailed.bind(this),
            this.onReconnectError.bind(this),
            this.onReconnectAttempt.bind(this),
            this.onConnected.bind(this),
            this.onDisconnect.bind(this),
            this.onError.bind(this),
            this.onConnectErr.bind(this),
            this.onConnectTimeOut.bind(this));
    }

    reconnectSocket() {
        this.m_socket?.closeSocket()
        // let webSocketAddr = 'wss://kxdh5proxy.boyaa.com:443'
        // let ip = "192.168.204.13"
        // let port = 14000

        let webSocketAddr = AppConst.webSocketAddr;
        let ip = AppConst.ip;
        let port = AppConst.port;
        
        this.m_socket = new MainSocket(webSocketAddr, ip, port, new QEHeadParser());

        // this.m_socket.setCallBack(this.onMsgReceivePacket,
        // this.onReconnectFailed,
        // this.onReconnectError,
        // this.onReconnectAttempt,
        // this.onConnected,
        // this.onDisconnect,
        // this.onError,
        // this.onConnectErr,
        // this.onConnectTimeOut);
    }

    toHall() {
        console.log("to hall")
        this.closeSocket();
        EventDispatcher.dispatch(LogicEvent.ENTER_HALL)
    }

    showNetErrDialog() {
        DialogManager.reset()
            .setOKCallBack(() => {
                this.connectServer()
            })
            .setCancelCallBack(() => {
                this.toHall()
            })
            .setOKStr(Localization.getString("reconnect"))
            .setCancelStr(Localization.getString("to_hall"))
            .enableBgClose(false)
            .setStyle(DialogStyle.TWO_BUTTON)
            .showNetErr()
    }

    //连接成功回调
    public onConnected() {
        this._setSocketStatus(SocketStatus.Connected);
        this.m_isSocketOpen = true;
        this.m_heartBetTimes = 0;
        this.m_heartBetTimer?.stop();
        EventDispatcher.dispatch(LogicEvent.SOCKET_RECV_MSG);
    }

    onReconnectFailed() {
        // this.m_isKeepAlive = false;

        this.m_isSocketOpen = false;
        this._setSocketStatus(SocketStatus.ConnectFailed);
        this.showNetErrDialog();
    }

    onReconnectError() {
        this.m_isSocketOpen = false;
        this._setSocketStatus(SocketStatus.ConnectFailed);
        // this.showNetErrDialog();
    }

    onReconnectAttempt() {
        ToastManager.showToast(Localization.getString("str_net_reconnect"))
    }

    onDisconnect() {
        this.m_isSocketOpen = false;
        this._setSocketStatus(SocketStatus.Closed);
        this.stopHeartBeat();
        if (this.m_socket && !this.m_isClientClode) {
            this.showNetErrDialog();
        }
        this.m_isClientClode = false;
    }

    onConnectErr() {

    }

    onConnectTimeOut() {
        this.showNetErrDialog();
    }

    onError() {

    }

    getSocketData(): SocketData {
        if (this.m_socketData == null) {
            this.m_socketData = new SocketData(new QEHeadParser());
        }
        this.m_socketData.reset()
        return this.m_socketData;
    }

    startHeartBeat() {
        this.heartTimes = 0
        this.unschedule(this.processHeart)
        this.schedule(this.processHeart, 30)
    }

    processHeart() {
        this.heartTimes++;
        if (this.heartTimes >= this.heartMaxTimes) {
            // this.stopHeartBeat();
            this.heartTimesExceed();
            return
        }
        this.sendHeart();
    }

    onHeartBeat(obj: Object) {
        console.log("onHeartBeat", obj);
    }

    // 客户端主动心跳超过最大次数
    heartTimesExceed() {
        console.log("---heartTimesExceed---");
        this.stopHeartBeat()
        this.connectServer()
    }

    stopHeartBeat() {
        console.log("---stopHeartBeatstopHeartBeat");
        this.unschedule(this.processHeart);
        this.unscheduleAllCallbacks();
    }


    sendHeart() {
        let pkg = {};
        this.sendMsg(SocketCmd.CLIENT_COMMAND_HEART, pkg)
    }

    sendMsg(cmd: number, param: any, isPb?: boolean) {
        this.openSocket()
        if (this.isSocketOpen) {
            if (cmd < PHP_CMD_CONSTANT) {//svr协议
                if (this.m_socket) {
                    let pkg: SocketData = this.getMsgInfo(cmd, param, isPb);
                    this.m_socket.sendMsg(cmd, param, pkg)
                }
            } else {//php协议
                let { phpSendCmd, packetInfo } = PhpManager.getInstance().generatePhpPacket(cmd, param, 6000)
                if (phpSendCmd) {
                    let pkg: SocketData = this.getMsgInfo(phpSendCmd, packetInfo, isPb);
                    this.m_socket.sendMsg(phpSendCmd, packetInfo, pkg)
                }
            }
        }
    }

    //将一个容器封装成可发送的数据
    getMsgInfo(cmd: number, param: any, isPb?: boolean): SocketData {

        let pkg: SocketData = this.getSocketData()
        this.m_packet_id = this.m_packet_id + 1
        this.m_packets[this.m_packet_id] = pkg
        pkg.writeBegin(cmd)
        this.writePacket(this.m_packet_id, cmd, param, pkg);
        pkg.writeEnd(cmd, isPb)
        // console.log("SocketManager getMsgInfo pkg:", pkg.toString())
        // console.log("SocketManager getMsgInfo pkg.length:", pkg.length)
        return pkg
    }

    public sendLogin() {
        // let loginReq = {
        //     nick : "PC123456",
        //     verify_msg : "",
        //     guid : "{9303A256-9325-49D1-9799-8B0B8D24E398}99",
        //     machine_type : "PC123456",
        //     mid : 6006,
        //     os : "android_4.0.0",
        //     secret : "60eb52d47c6d3fc3536a9db74bad473f",
        //     hall_version : 4060,
        //     param : '{"imsi":"","safecode_guid":"","iccid":"","factoryid":"","openId":"","bundleId":"","safecode":"","update_site_realtime":1,"timestamp":1711104053,"imei":"","safecode_mac":""}',
        //     channel_id : "",
        //     verify_word : "",
        //     mac : "",
        //     access_token : "",
        //     verify_code : -1,
        //     pwd : "",
        //     net : -1,
        //     phone : "",
        //     utype : 1,
        //     operator : -1,
        //     sex : 0,
        //     appid : 6603000,
        //     version : "",
        //     api_ver : 2,
        //     imsi : "",
        //     login_type : 4,
        //     resolution : "925*450",
        //     channelKey : "",
        // }
        // loginReq['reg_type'] = 11
        // loginReq['login_type'] = 4 //notoken
        // loginReq['utype'] = 1 //Guest
        // loginReq['access_token'] = ""
        // loginReq['mid'] = gAccountData.uid
        // loginReq['verify_code'] = 0;
        // loginReq['agentcode'] = "";
        // loginReq['captcha'] = 0;
        // loginReq['verify_login'] = 0;


        // console.log("sendLogin",loginReq)
        // var socketData = this.getSocketData()
        // socketData.writeUnit8Array(xcrash.LoginReq.encode(loginReq).finish())
        // this.sendMsg(PhpSocketCmd.PHP_CORE_LOGIN,loginReq);
    }

    public sendLogout() {
        let logoutReq = new xcrash.LogoutReq();
        var socketData = this.getSocketData()
        // socketData.writeUnit8Array(xcrash.LoginReq.encode(logoutReq).finish())
        // this.sendMsg(XCrashSocketCmd.CMD_CS_LOGOUT,socketData);
    }

    public sendBet(bets: number[]) {
        let betReq = new xcrash.BetReq();
        betReq.bets = bets; //[Number(money)];
        var socketData = this.getSocketData()
        var array = xcrash.BetReq.encode(betReq).finish();
        // socketData.writeUnit8Array(array)
        // this.sendMsg(XCrashSocketCmd.CMD_CS_BET,socketData);
    }

    public sendRepeatBet(money: number) {
        let betReq = new xcrash.BetReq();
        // betReq.bets = [gXCrashData.curBet]; //[Number(money)];
        // var socketData = this.getSocketData()
        // var array = xcrash.BetReq.encode(betReq).finish();
        // socketData.writeUnit8Array(array)
        // this.sendMsg(XCrashSocketCmd.CMD_CS_BET,socketData);
    }


    // 兑出
    sendCashOut(rate: number, itemIds: number[]) {
        console.log("sendCashOut", rate, itemIds)
        let cashOutManualReq = new xcrash.CashOutManualReq();
        cashOutManualReq.itemIds = itemIds;
        cashOutManualReq.odd = rate;
        var socketData = this.getSocketData()
        var array = xcrash.CashOutManualReq.encode(cashOutManualReq).finish();
        // socketData.writeUnit8Array(array)
        // this.sendMsg(XCrashSocketCmd.CMD_CS_CASHOUT_MANUAL,socketData);
    }

    private needAnim: boolean;
    sendRequestRateHistory(needAnim: boolean = false) {
        let betHistoryReq = new xcrash.BetHistoriesReq();
        var socketData = this.getSocketData();
        var array = xcrash.CashOutManualReq.encode(betHistoryReq).finish();
        // socketData.writeUnit8Array(array);
        this.needAnim = needAnim;
        // this.sendMsg(XCrashSocketCmd.CMD_CS_BET_HISTORIES,socketData);
    }

    sendRequestDetail() {
        let curRoundReq = new xcrash.CurrentRoundReq();
        var socketData = this.getSocketData()
        var array = xcrash.CashOutManualReq.encode(curRoundReq).finish();
        // socketData.writeUnit8Array(array)
        // this.sendMsg(XCrashSocketCmd.CMD_CS_CURRENT_ROUND,socketData);
    }

    sendSetAutoCashOut(rate: number, typ: xcrash.OddOpTyp) {
        console.log("sendSetAutoCashOut", rate, typ);
        let setAutoCashOutReq = new xcrash.CashOutAutoOddReq();
        setAutoCashOutReq.odd = rate;
        setAutoCashOutReq.typ = typ;
        var socketData = this.getSocketData();
        var array = xcrash.CashOutAutoOddReq.encode(setAutoCashOutReq).finish();
        // socketData.writeUnit8Array(array);
        // this.sendMsg(XCrashSocketCmd.CMD_CS_CASHOUT_AUTO_ODD,socketData);
    }

    sendRequestUserInfo() {
        let userInfoReq = new xcrash.UsersInfoReq();
        var socketData = this.getSocketData();
        var array = xcrash.CashOutAutoOddReq.encode(userInfoReq).finish();
        // socketData.writeUnit8Array(array);
        // this.sendMsg(XCrashSocketCmd.CMD_CS_USERS_INFO,socketData);
    }

    // 请求游戏信息
    sendRequestRoundData() {
        // console.log("sendRequestRoundData");
        // var socketData = this.getSocketData();
        // this.sendMsg(XCrashSocketCmd.CMD_CS_PUSH_ROUND_DATA_NOTIFY,socketData);
    }

    public GetRecvMsgType(cmd: number): any {
        if (this.RecvFuncMap.hasOwnProperty(cmd)) {
            return this.RecvFuncMap[cmd];
        }
        return null;
    }

    public DealRecvMsg(cmd: number, bytes: Uint8Array, size: number = 0) {
        this.heartTimes = 0;
        // 如果处于后台则不处理消息
        if (this.isPause) { return; }
        let cb = this.GetRecvMsgType(cmd);
        if (cb != null) {
            // let o = cb(bytes);
            // if(this.cmdMap[cmd]){
            //     this.cmdMap[cmd](o);
            // }
        }
    }

    onMsgReceivePacket(cmd: number, pkg: SocketData) {
        this.heartTimes = 0;
        this.startHeartBeat();
        // console.log("SocketManager onMsgReceivePacket cmd: 0x", cmd.toString(16), pkg.toString())
        // let _cmd = cmd > 0 and number.formatToHex(cmd) ?? cmd

        // if self.m_isStartDelayReceiver then 
        //     self:log("onReceivePacket","StartDelayReceiver ==> _addPacketToDelayReceiver cmd = " ,_cmd);
        //     self:_addPacketToDelayReceiver(cmd,info);
        // else 	
        //     self:log("onReceivePacket","==> _handleReceivePacket");	
        let data = this.readPacket(pkg, this.m_packet_id, cmd)
        this._handleReceivePacket(cmd, data);
        // this._handleReceivePacket(cmd,data);
    }


    startWaitMsg() {
        this.m_socket.startWaitMsg();
    }

    async stopWaitMsg() {
        this.m_socket.stopWaitMsg();
    }



    _handleReceivePacket(cmd: number, data: any) {
        if (cmd == SocketCmd.RESPONSE_PHP_REQUEST || cmd == SocketCmd.RESPONSE_PHP_REQUEST_NEW) {
            PhpManager.getInstance().pushCmdToRecQueue(cmd, data);
            // let {phpCmd, info} = PhpManager.getInstance().__parsePhpPacket(cmd, data);
            // console.log("SocketManager _handleReceivePacket phpCmd:", phpCmd.toString(16));
            // console.log("SocketManager _handleReceivePacket info:", info);
        }
        else {
            // local _cmd = cmd > 0 and number.formatToHex(cmd) or cmd;
            // if table.isTable(info) && info.ispb__ {

            // }
            // else{
            //     console.log("_handleReceivePacket", "receive server cmd = ", cmd, " info = ", info);
            // }
            this._handlePacket(cmd, data?.packetInfo || data);
            // this._handlePacket(cmd, data?.packetInfo || data);
            // TestTools.getInstance():record(_cmd,info);
        }
    }

    onReceivePhpPacket(phpCmd, phpInfo) {
        if (phpCmd == null) {
            return;
        }

        if (phpCmd == PhpSocketCmd.PHP_KEEPALIVE) {
            // this.__stopKeepAliveTimeoutTimer();//断开php连接
        }
        // console.log("onReceivePhpPacket","receive php subCmd = 0x" ,(phpCmd - PHP_CMD_CONSTANT).toString(16));  
        // console.log("onReceivePhpPacket","receive php phpInfo = " , phpInfo); 
        this._handlePacket(phpCmd, phpInfo);
    }

    _handlePacket(cmd: number, info: any) {
        //console.log("_handlePacket:0x", cmd.toString(16),  info);
        let isHandle = SocketHandlersStack.getInstance().handlePacket(cmd, info);
        if (isHandle == false && cmd != SocketCmd.SERVER_HEART_RESPONSE) {
            console.log("_handlePacket", " Not handler cmd 0x=", cmd.toString(16), cmd);
        }
    }

    public onAuthRes(obj: Object) {
        console.log("onAuthRes", obj);
        let t = obj as xcrash.LoginAuthRes;
        if (t.ret == xcrash.AuthRet.AUTH_OK) {  //授权成功
            this.vertion = t.version;
            this.sid = t.sid;
            this.sendLogin();
        }
    }

    public onLoginRes(obj: Object) {
        console.log("onLoginRes", obj);
        let t = obj as xcrash.LoginRes;
        // 登陆失败
        if (t.ret != xcrash.LoginRet.LOGIN_OK) {
            EventDispatcher.dispatch(LogicEvent.LOGIN_FAIL, t.ret)
        } else {
            // gAccountData.money = Number(t.money);
            EventDispatcher.dispatch(LogicEvent.UPDATE_USER_MONEY)
            // bet=资产/100 向下取整   1000 - 250000
            // let betIndex = gXCrashData.getBetIndex();
            // gXCrashData.curBetIndex = betIndex;
            // gXCrashData.curBet = gXCrashData.betRangeConfig[betIndex];
            // // let bet = Math.ceil(gAccountData.money/100000) * 1000;
            // // gXCrashData.curBet = bet>gXCrashData.betRange[1]?gXCrashData.betRange[1]:bet;
            // // gXCrashData.curBet = bet<gXCrashData.betRange[0]?gXCrashData.betRange[0]:gXCrashData.curBet;
            // LocalStorage.setUser(t.uid)
            // let lastBet = LocalStorage.get("lastBetMoney")
            // if(lastBet && Number(lastBet) > 0){
            //     let index = gXCrashData.findBetIndex(Number(lastBet));
            //     if(index >= 0){
            //         gXCrashData.curBetIndex = index;
            //         gXCrashData.curBet = Number(lastBet)
            //     }
            // }
            // gXCrashData.selfGroupBetUserIds.clear();
            // // 将自己加入自己的组别
            // gXCrashData.selfGroupBetUserIds.add(t.uid);
            // 登陆成功后 开始心跳
            // this.startHeartBeat();
            console.log("onLoginRes", "登陆成功", Number(t.money));
            EventDispatcher.dispatch(LogicEvent.LOGIN_SUCCESS)
        }
    }

    public onLogoutRes(obj: Object) {
        console.log("onLogoutRes", obj);
        let t = obj as xcrash.LogoutRes;

        // EventDispatcher.dispatch(LogicEvent.XCRASH_LOGOUT_RESPONSE,t.ret);
        // t.ret
    }

    //写包
    public writePacket(packet_id: number, cmd: number, sendData: any, pkg: SocketData) {
        // console.log("SocketManager writePacket socketData:",sendData);
        for (let k in this.m_socketWriters) {
            let v = this.m_socketWriters[k];
            if (v) {
                try {
                    let ret = v.writePacket(pkg, packet_id, cmd, sendData)
                    if (ret) {
                        // return true;
                    }
                } catch (error) {
                    log(error)
                }
            }
        }

        for (let k in this.m_commonSocketWriters) {
            let v = this.m_commonSocketWriters[k];
            if (v) {
                try {
                    let ret = v.writePacket(pkg, packet_id, cmd, sendData)
                    if (ret) {
                        // return true;
                    }
                } catch (error) {
                    log(error)
                }
            }
        }

        return false;
    }

    //读包
    public readPacket(socket, packet_id, cmd) {
        // console.log("SocketManager readPacket socketData:",socket.toString());
        let packetInfo = null;

        // console.log("this.m_socketReadersm_socketReaders:",this.m_socketReaders.length)

        for (let k in this.m_socketReaders) {
            let v = this.m_socketReaders[k];
            if (v) {
                try {
                    packetInfo = v.readPacket(socket, packet_id, cmd);
                    if (packetInfo) {
                        return packetInfo;
                    }
                } catch (error) {
                    log(error)
                }
            }
        }

        for (let k in this.m_commonSocketReaders) {
            let v = this.m_commonSocketReaders[k];
            if (v) {
                try {
                    packetInfo = v.readPacket(socket, packet_id, cmd);
                    if (packetInfo) {
                        return packetInfo;
                    }
                } catch (error) {
                    log(error)
                }
            }
        }

        console.error("发现未解析协议:", "0x" + cmd.toString(16))

        return packetInfo;
    }

    public onReceivePacket(cmd, info) {
        for (let k in this.m_socketProcessers) {
            let v = this.m_commonSocketReaders[k];
            if (v) {
                try {
                    let info1 = v.onReceivePacket(cmd, info);
                    if (info1) {
                        return info1;
                    }
                } catch (error) {
                    log(error)
                }
            }
        }

        for (let k in this.m_commonSocketProcessers) {
            let v = this.m_commonSocketProcessers[k];
            if (v) {
                let info1 = v.onReceivePacket(cmd, info);
                if (info1) {
                    // for (let n in this.m_socketProcessers) {
                    // let v = this.m_commonSocketProcessers[k];
                    // if (v){
                    //     if (v.onCommonCmd(cmd,cmdInfo)) {
                    //         break;
                    //     }
                    // }
                    // }
                    return;
                }
            }
        }

        return false;
    }
    /**
     * PHP 接口
     */

    /** 拉取个人信息 */
    public async doGetUserInfo(uid: number) {
        if (uid <= 0) {
            console.warn("ProfileService doGetUserInfo uid <= 0");
            return;
        }
        let params = {
            mid: uid,
        };
        let resultData: HttpResultData = await NetManager.doRequest(HttpCmd.getDetailRank, params);
        if (resultData.isSuccess && resultData.resultCode == 0) {
            let response = resultData.response;
            console.log('doGetUserInfo response:', response);
            // g_ProfileModel.syncData(response);
            // EventDispatcher.dispatch("GetUserInfo");
        }
    }

    //添加一个socket处理类
    addSocketHandler(vtable, valueType, value): boolean {
        // if (value && value.constructor !== valueType) {
        //     console.log("add error type to gamesocket");
        // }

        if (this.checkExist(vtable, value)) {
            return false;
        }

        vtable.push(value);// = value
        // vtable.unshift(value);
        return true;
    }

    //删除一个socket处理类
    removeSocketHandler(vtable: any, value): boolean {
        let index = this.getIndex(vtable, value);
        if (index !== -1) {
            // table.remove(vtable,index);
            console.log("删除一个socket处理类0")
            vtable[index] = null;
            vtable.splice(index, 1);
            return true;
        }
        return false;
    }

    getIndex(vtable, value) {
        for (let k in (vtable ?? {})) {
            if (vtable[k] == value) {
                return k;
            }
        }

        return -1;
    }

    checkExist(vtable, value) {
        return this.getIndex(vtable, value) !== -1;
    }

    addSocketReader(socketReader) {
        this.addSocketHandler(this.m_socketReaders, SocketReader, socketReader);
    }

    addSocketWriter(socketWriter) {
        this.addSocketHandler(this.m_socketWriters, SocketWriter, socketWriter);
    }

    addSocketProcesser(socketProcesser) {
        let ret = this.addSocketHandler(this.m_socketProcessers, SocketProcesser, socketProcesser);
        if (ret) {
            // socketProcesser.setSocketManager(this);
        }
    }

    removeSocketReader(socketReader) {
        this.removeSocketHandler(this.m_socketReaders, socketReader);
    }

    removeSocketWriter(socketWriter) {
        this.removeSocketHandler(this.m_socketWriters, socketWriter);
    }

    removeSocketProcesser(socketProcesser) {
        this.removeSocketHandler(this.m_socketProcessers, socketProcesser);
    }

    addCommonSocketReader(socketReader) {
        this.addSocketHandler(this.m_commonSocketReaders, SocketReader, socketReader);
    }

    addCommonSocketWriter(socketWriter) {
        this.addSocketHandler(this.m_commonSocketWriters, SocketWriter, socketWriter);
    }

    addCommonSocketProcesser(socketProcesser: SocketProcesser) {
        let ret = this.addSocketHandler(this.m_commonSocketProcessers, SocketProcesser, socketProcesser);
        if (ret) {
            // socketProcesser.setSocketManager(this);
        }
    }

    removeCommonSocketReader(socketReader) {
        this.removeSocketHandler(this.m_commonSocketReaders, socketReader);
    }

    removeCommonSocketWriter(socketWriter) {
        this.removeSocketHandler(this.m_commonSocketWriters, socketWriter);
    }

    removeCommonSocketProcesser(socketProcesser) {
        this.removeSocketHandler(this.m_commonSocketProcessers, socketProcesser);
    }
}

export const kSocketManager = SocketManager.getInstance();
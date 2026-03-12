import { Component, Tween, _decorator, log, tween } from "cc";
import { HttpCmd } from "common/net/Http/HttpCmd";
import { HttpResultData } from "common/net/Http/HttpResultData";
import { NetManager } from "common/net/Http/NetManager";
import { Utils } from "framework/utils/Utils";
import { Encrypt } from "framework/utils/Encrypto";
import { PhpSocketCmd,PrefabPath,PHP_CMD_CONSTANT} from "./PhpSocketCmd";
import { SocketCmd } from "./SocketCmd";
import { macro } from "cc";
import { kUserInfoData } from "common/data/UserData/UserInfoData";
const { ccclass, property } = _decorator;

export class PhpManager extends Component {
    private static m_instance: PhpManager
	private m_phpCmdSendQueue = [] //PHP命令发送队列
	private m_phpCmdRecvQueue = [] //PHP命令接收队列
	private m_phpCmdSendSeq = 1 //发送的PHP序列号
    
    TIME_OUT_DEFAULT = 6*1000;//默认超时时间
    TIME_CLOCK_SPACE = 1; //定时器间隔时间

    SUCCESS = 1;
    ERROR = 2;
    TIME_OUT = 3;
    private m_callback: Function;

    private constructor(){
        super();
    }

    public static getInstance():PhpManager{
        if(PhpManager.m_instance == null){
            PhpManager.m_instance = new PhpManager();
        }
        return PhpManager.m_instance;
    }

    public static releaseInstance(){
        console.log("PhpManager releaseInstance");
        if(PhpManager.m_instance){
            // PhpManager.clear()
            // document.removeEventListener("visibilitychange",PhpManager.m_instance.onVisibilitychange)
            PhpManager.m_instance = null;
        }
    }


    public init(){
        this.schedule((dt) => {
            // console.log("phpManager update dt:", dt);
            this.__checkAndHandlePhpRecvQueue();
        }, 0.001,macro.REPEAT_FOREVER)
    }

    // protected update(dt: number): void{
    //     console.log("phpManager update dt:", dt);
    //     this.__checkAndHandlePhpRecvQueue();
    // }

    //补全php指令的数据
    __getPhpJsonTable(phpCmd:number):any{
        let info = {};
        info['timestamp'] = String(Utils.timeEx());
        info['app'] = 6603000;
        info['ssid'] = kUserInfoData.getSsid();
        info['mid'] = kUserInfoData.getUserId();
        info['isNew'] = 1; //代表是统一大厅
        info['action'] = this._getActionByPhpCmd(phpCmd);
        info['hall_version'] = 4160;
        // if RegionConfigDataInterface.getInstance():getProvinceApp() {
        //     info.area_id = kClientInfo:getRegionId();
        // }
        return info;
    }
    
    //@brief 将php命令添加到发送队列中
    __addPhpRequestToQueue(cmd:number, param:any, timeOut:number):number{
        if (this._isFilterPhpCmd(cmd, param)) {
            return -1
        }
    
        // let seq = this.m_phpCmdSendQueue.size()
        this.m_phpCmdSendSeq = this.m_phpCmdSendSeq + 1
    
        let info = {}
        info['cmd'] = cmd
        info['param'] = param
        timeOut = timeOut ?? 0
        if (timeOut <= 0) {
            timeOut = this.TIME_OUT_DEFAULT
        }
        info['timeOut'] = timeOut
        //-超时间时间 
        info['deadtime'] = Utils.timeEx() + timeOut
        info['ssid'] = 0
        info['action'] = this._getActionByPhpCmd(cmd)
        info['time'] = Utils.timeEx()
    
        this.m_phpCmdSendQueue[this.m_phpCmdSendSeq] = info;
        return this.m_phpCmdSendSeq;
    }
    
    //@brief 过滤重复的php命令
    _isFilterPhpCmd(cmd:number, param:any):boolean{
        let result = false;
        for(let k in this.m_phpCmdSendQueue){
            let v = this.m_phpCmdSendQueue[k]
            if (v && v.cmd == cmd && v.param == param && (Utils.timeEx()-v.time) <= 1) {
                console.log("WARNING PhpManager._isFilterPhpCmd the param is same!!!!!!!!!!", "action = ", this._getActionByPhpCmd(cmd), " param = ", param);
                result = true;
                break;
            }
        }
        return result;
    }


    //@brief 根据seq获取php请求的发送参数
    __getPhpRequestParamBySeq(seq):any{
        if (seq){
            let info = this.m_phpCmdSendQueue[seq];
            if (info) {
                return info.param ?? null;
            }
        }
        return null;
    }
    
    //@brief 防止在登录之前发送了命令导致会话过期的问题。
    __getPhpRequestSsidBySeq(seq):string{
        let info = this.m_phpCmdSendQueue[seq];
        if (!info){
            return "-1";
        }
    
        return info.ssid ?? "";
    }

    //@brief 根据seq从请求队列中删除请求
    deletePhpRequestBySeq(seq){
        if (seq){
            this.m_phpCmdSendQueue[seq] = null;
        }
    }

    //@brief 解压方法：将php返回的数据先 unBase64 再 unGzip
    uncompressPhpInfo(packetInfo){
        let {isSuccess,jsonStr} = Encrypt.syncUnBase64UngzipCheckJsonFormatForTs(packetInfo);
        return {isSuccess,ret:jsonStr};
    }
    
    //@brief 压缩方法：将数据先Gzip后 再 Base64
    compressPhpInfo (packetInfo){
        let {isSuccess,jsonStr} = Encrypt.syncZipBase64CheckJsonFormatForTs(packetInfo);
        return {isSuccess,ret:jsonStr};
    }

    //@brief 根据phpCmd获取action
    _getActionByPhpCmd (phpCmd){
        return PrefabPath[phpCmd] ?? "";
    }
    
    //@brief 添加PHP命令发送请求
    //@param param:php请求参数，此参数收到命令或超时时会一并传下去
    //@param timeOut:php请求的超时时间
    //@note: PHPManager会开启定时器，每隔一段时间来检查请求是否超时
    //@return : 
    //      #1:phpSendCmd: SEND_PHP_REQUEST_NEW, PHP命令发送接口
    //		#2:经过封装后的数据包
    generatePhpPacket(cmd:number, param:any, timeOut:number){
        if (cmd < PHP_CMD_CONSTANT) {
            console.log("SocketManager.addPhpRequest", "the php cmd must bigger than PHP_CMD_CONSTANT", "cmd = ", cmd);
            return null;
        }

        //将请求加入队列中
        let seq = this.__addPhpRequestToQueue(cmd, param, timeOut);
        if (seq == -1) {
            return null;
        }

        // console.log("PhpManager.generatePhpPacket", "param -->", param);
        //数据进行组装
        let phpSendCmd = SocketCmd.SEND_PHP_REQUEST_NEW;
        let packetInfo = this.__getPhpJsonTable(cmd);
        packetInfo['cmd'] = cmd - PHP_CMD_CONSTANT; //subCmd
        packetInfo['seq'] = seq; //请求序列号，此序列号会带给Php，当php回复时会带给客户端
        packetInfo['isH5'] = 1; //代表是H5
        packetInfo['portrait'] = 0; //=0竖版 =1横版，暂时只传0就行（别问我为什么这么定 -_-）问php
        for(let k in param){
            packetInfo[k] = param[k];
        }

        // console.log("PhpManager.generatePhpPacket", "packetInfo -->", packetInfo);
        
        return {phpSendCmd : phpSendCmd, packetInfo : packetInfo};
    }
    
    //@brief 解析PHP数据包
    //@param cmd: PHP命令接收接口 目前有2种 RESPONSE_PHP_REQUEST_NEW 和 RESPONSE_PHP_REQUEST
    //@param info:数据包 2种接口对应的包数据结构不一样
    //@return 
    //		#1:phpCmd : cmd + PHP_CMD_CONSTANT;
    //		#2:解析后的数据包
    //			如果数据正常，则返回 { true, 数据的info层，此命令的请求参数(没有则为空表) };
    //			如果数据错误，则返回 { false, 错误信息(包含errorTips, errorType, extraInfo)，此命令的请求参数(没有则为空表) }
    // WARNING ：请千万不要相信phpRequestParam 一定会有值 ！！！！！
    __parsePhpPacket(cmd:number, info:any){
        if (cmd !== SocketCmd.RESPONSE_PHP_REQUEST_NEW && cmd !== SocketCmd.RESPONSE_PHP_REQUEST) {
            console.log("PhpManager.parsePhpPacket", "the php cmd must be RESPONSE_PHP_REQUEST_NEW or RESPONSE_PHP_REQUEST");
            return
        }
        // console.log("PhpManager.parsePhpPacket", "cmd = 0x:", cmd.toString(16), "   info =", info);
        let packetInfo = info.packetInfo;
        if (cmd == SocketCmd.RESPONSE_PHP_REQUEST_NEW) {
            packetInfo = this.__parsePhpRequestNewCmd(info.packetInfo);
        }
        // packetInfo.jsonStr = table.verify(packetInfo.jsonStr);//容错处理

        //获取php请求参数
        let phpRequestParam = this.__getPhpRequestParamBySeq(packetInfo.jsonStr.seq);
        let phpRequestSsid = this.__getPhpRequestSsidBySeq(packetInfo.jsonStr.seq);
        this.deletePhpRequestBySeq(packetInfo.jsonStr.seq);

        let phpCmd = PHP_CMD_CONSTANT + packetInfo.subCmd;
        // console.log("PhpManager.parsePhpPacket", "action = ", PhpSocketCmd[phpCmd], "   packetInfo =", packetInfo);
        // TestTools.getInstance():record(PhpSocketCmdMap[phpCmd],phpRequestParam,packetInfo);
        let errInfo = this.__generateErrorInfo(packetInfo, phpRequestSsid);

        if (errInfo.errorTips == 0) {
            return {phpCmd:phpCmd, info :{isSure:false, errInfo:errInfo, phpRequestParam:phpRequestParam}};
        }
        else{
            let info = packetInfo.jsonStr.info; 
            // if (info !== null) { 	
            //     let temp = {};
            //     temp['info'] = info;
            //     packetInfo.jsonStr.info = temp;
            // }
            return {phpCmd:phpCmd, info :{isSure:true, info:info, phpRequestParam:phpRequestParam}}
        }
    }

    //@brief 如果是命令RESPONSE_PHP_REQUEST_NEW返回的数据，则需要先解压
    __parsePhpRequestNewCmd (info){
        // console.log("PhpManager.__parsePhpRequestNewCmd", "info =", info);
        let jsonStr = null;
        if (info.compressType == 1) {
            let {isSuccess, ret} = this.uncompressPhpInfo(info.compressInfo);
            // console.log("PhpManager.__parsePhpRequestNewCmd", "ret =", ret);
            if (isSuccess) {
                jsonStr = JSON.parse(ret);
            }
        }
        else{
            jsonStr = JSON.parse(info.compressInfo);
        }
        return {
            flag : 1,
            jsonStr : jsonStr,
            subCmd : info.subCmd,
        };
    }

    //@brief 获取通用错误信息
    __generateErrorInfo (packetInfo, ssid){
        // let errorType = this.__getErrorType(packetInfo);
        let errorType = 0;
        let errorTips = null;

        let _status = packetInfo.jsonStr.status;
        if (packetInfo.flag == 0) {
            errorTips = '請求錯誤';
        }else if(packetInfo.flag == 2){
            errorTips = '請求超時';
        }else if(_status == 1){
            errorTips = packetInfo.jsonStr.msg;
        }

        if(errorTips){
            errorTips = 0;
        }

    
        // let _status = this.__getStatus(packetInfo);
    
        // if (packetInfo.flag == 0) {
        //     // errorTips = GameString.get("requestError");//多语言
        // }
        // else if (packetInfo.flag == 2) { 
        //     // errorTips = GameString.get("requestTimeout");
        // }
        // else if (_status == 1) {
        //     errorTips = this.__getErrorMsg(packetInfo);
        //     if (errorTips == "") {
        //         let majorType = string.sub(errorType,1,1);
        //         let minorType = string.sub(errorType,3,3);
        //         let errorType = string.format("phpError%s_%s",majorType,minorType);
        //         errorTips = GameString.get(errorType) or GameString.get("requestError");
        //     }
    
        //     if (errorType == 2){ //会话超时
        //         this.__onSessionTimeOut();
        //     }
        // }
        // return { "errorType": errorType, "errorTips" : errorTips, "extraInfo" : this.__getInfo(packetInfo)};
        return { "errorType": errorType, "errorTips" : errorTips, "extraInfo" : packetInfo.jsonStr};
    }

    //@brief 将收到的Php命令加入到接收队列中
    pushCmdToRecQueue(cmd:number, info:any){

        // console.log("PhpManager _handleReceivePacket phpCmd:", cmd,cmd.toString(16));
        // console.log("PhpManager _handleReceivePacket info:", info);

        // console.log("PhpManager.pushCmdToRecQueue", "param -->", typeof(this.m_phpCmdRecvQueue));
        this.m_phpCmdRecvQueue.push({cmd : cmd, info : info});
    }
    
    //@brief 每1ms检查一次接收队列，并处理其中的数据(每次处理3条)
    __checkAndHandlePhpRecvQueue(){
        let arr = [];
        for (let i in this.m_phpCmdRecvQueue) {
            if (this.m_phpCmdRecvQueue[i] !== null) {
                arr.push(this.m_phpCmdRecvQueue[i]);
                this.m_phpCmdRecvQueue[i] = null;
            }
        }
    
        for (let i in arr) {
            if (arr[i] !== null){
                let {phpCmd, info} = this.__parsePhpPacket(arr[i].cmd, arr[i].info);
                // kSocketManager.onReceivePhpPacket(phpCmd, info);
                this.m_callback && this.m_callback(phpCmd, info)
            }
        }
    }


    setReceivePhpPacket(callback:Function){
        this.m_callback = callback;
    }

    // public GetRecvMsgType(cmd:number):any
    // {
    //     if (this.RecvFuncMap.hasOwnProperty(cmd))
    //     {
    //         return this.RecvFuncMap[cmd];
    //     }
    //     return null;
    // }

    /**
     * PHP 接口
     */

    /** 拉取个人信息 */
    public async doGetUserInfo(uid:number) {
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
}

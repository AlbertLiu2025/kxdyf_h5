import { SocketBase } from "framework/net/socket/SocketBase";
import { SocketData } from "framework/net/socket/SocketData";
import { SocketInterface } from "framework/net/socket/SocketInterface";
import { SocketHeadParser } from "framework/net/socketHeader/SocketHeadParser";
// import { kSocketManager } from "./SocketManager";
import { CommonSocketWriter } from "common/net/socket/CommonSocketWriter";
import { CommonSocketReader } from "common/net/socket/CommonSocketReader";
import { SocketCmd } from "./SocketCmd";
import { Component } from "cc";
import { Utils } from "framework/utils/Utils";

export class MainSocket extends Component implements SocketInterface{

    declare m_socket: SocketBase;
    // declare m_socketManager: SocketManager;
    private m_socketWriter: CommonSocketWriter;
    private m_socketReader: CommonSocketReader;


    private _onMsgReceivePacket:Function = null;
    private _onReconnectFailed:Function = null;
    private _onReconnectError:Function = null;
    private _onReconnectAttempt:Function = null;
    private _onConnected:Function = null;
    private _onDisconnect:Function = null;
    private _onError:Function = null;
    private _onConnectErr:Function = null;
    private _onConnectTimeOut:Function = null;

    constructor(webSocketAddr:string, gameServerIp: string, gameServerPort: number, socketHeadParser:SocketHeadParser) {
        super();
        this.m_socket = new SocketBase(webSocketAddr, gameServerIp, gameServerPort, socketHeadParser, this);
        // this.m_socketManager = SocketManager.getInstance();
    }

    public closeSocket(){
        if(this.m_socket){;
            this.m_socket.cleanUp()
            this.m_socket = null;
        }
    }

    setCallBack(onMsgReceivePacket,onReconnectFailed,onReconnectError,onReconnectAttempt,onConnected,onDisconnect,onError,onConnectErr,onConnectTimeOut){
        this._onMsgReceivePacket = onMsgReceivePacket;
        this._onReconnectFailed = onReconnectFailed;
        this._onReconnectError = onReconnectError;
        this._onReconnectAttempt = onReconnectAttempt;
        this._onConnected = onConnected;
        this._onDisconnect = onDisconnect;
        this._onError = onError;
        this._onConnectErr = onConnectErr;
        this._onConnectTimeOut = onConnectTimeOut;
    }

    public onReceiveMsg(cmd: number, socketData: SocketData): void {
        // console.log("MainSocket onReceiveMsg cmd","0x" + cmd.toString(16))
        // this.m_socketManager.onMsgReceivePacket(cmd, new Uint8Array(socketData.getBuffer()));
        // kSocketManager.onMsgReceivePacket(cmd, socketData);
        this._onMsgReceivePacket && this._onMsgReceivePacket(cmd, socketData);
    }

    sendMsg(cmd:number, param: any, pkg: SocketData) {
        console.log("sendMsg",cmd.toString(16),pkg.length)
        if(this.m_socket){
            this.m_socket.sendData(cmd, param, pkg)
        }
    }

    onReconnectFailed(): void {
        console.log("HallSocket onReconnectFailed")
        // kSocketManager.onReconnectFailed();
        this._onReconnectFailed && this._onReconnectFailed();
    }
    onReconnectError(): void {
        console.log("HallSocket onReconnectError")
        // kSocketManager.onReconnectError();
        this._onReconnectError && this._onReconnectError();
    }
    onReconnectAttempt(): void {
        console.log("HallSocket onReconnectAttempt")
        // kSocketManager.onReconnectAttempt();
        this._onReconnectAttempt && this._onReconnectAttempt();
    }
    onConnected(): void {
        console.log("HallSocket onConnected")
        // kSocketManager.onConnected()
        this._onConnected && this._onConnected();
    }
    onDisconnect(): void {
        let strTime = Utils.formatDateYYYYMMDD(new Date());
        console.log("HallSocket onDisconnect:" , strTime)
        // kSocketManager.onDisconnect();
        this._onDisconnect && this._onDisconnect();
    }
    onError(): void {
        console.log("HallSocket onError")
        // kSocketManager.onError();
        this._onError && this._onError();
    }
    onConnectErr(): void {
        console.log("HallSocket onConnectErr")
        // kSocketManager.onConnectErr();
        this.onConnectErr && this.onConnectErr();
    }
    onConnectTimeOut(): void {
        console.log("HallSocket onConnectTimeOut")
        // kSocketManager.onConnectTimeOut();
        this._onConnectTimeOut && this.onConnectTimeOut();
    }

    startWaitMsg(){
        console.log('开始消息缓存：')
        this.m_socket.m_isWaitLoad = true;
    }

    stopWaitMsg(){
        this.m_socket.stopWaitMsg();
    }
}
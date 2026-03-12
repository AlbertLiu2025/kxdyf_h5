
import { log } from "cc";
import { SocketHeadParser } from "../socketHeader/SocketHeadParser";
import { SocketData } from "./SocketData";
import { SocketInterface } from "./SocketInterface";
import { EDITOR } from "cc/env";
import { Utils } from "framework/utils/Utils";
import { SocketCmd } from "./SocketCmd";
import { twslzmjSocketCmd } from "../../../../twslzmj/script/data/twslzmjSocketCmd";

export class SocketBase{


    private reconnectionDelay: number = 1000; // websocket重连延时
    private reconnectionDelayMax: number = 5000; // websocket重连最长时间间隔
    private reconnectionAttempts: number = 3; // websocket尝试重连次数

    private declare webSocketAddr: string; // websocket server地址
    private declare gameServerIp: string; // 游戏server ip 
    private declare gameServerPort: number; // 游戏server port

    private declare socketio: any; // websocket实例
    private declare headSize: number;
    private buffer: string = '';
    private declare socketInterface: SocketInterface;
    private declare socketData: SocketData;
    private declare socketHeadParser: SocketHeadParser;


    public m_isWaitLoad:boolean = false;//是否要等待加载
    public m_msgSaveArr:any[] = [];

    /**
     * 
     * @param webSocketAddr websocekt Server的地址
     * @param gameServerIp 业务server的ip
     * @param gameServerPort 业务server的port
     * @param socketHeadParser 业务包头的解析类
     * @param socketInterface socket连接相关事件
     * 
     */
    constructor(webSocketAddr:string, gameServerIp: string, gameServerPort: number, socketHeadParser:SocketHeadParser, socketInterface: SocketInterface) {
        this.webSocketAddr = webSocketAddr;
        this.gameServerIp = gameServerIp;
        this.gameServerPort = gameServerPort;
        this.headSize = socketHeadParser.headLength;
        this.socketInterface = socketInterface;
        this.socketHeadParser = socketHeadParser;
        this.socketData = new SocketData(socketHeadParser);

        if(EDITOR)return
        this.initSocketio()
    }


    initSocketio() {
        console.log("initSocketIo", this.webSocketAddr, this.gameServerIp, this.gameServerPort)
        this.socketio = io.connect(this.webSocketAddr, {
            transports: ['websocket'],
            reconnectionDelay: this.reconnectionDelay, // defaults to 1000
            reconnectionDelayMax: this.reconnectionDelayMax, // defaults to 5000
            reconnectionAttempts: this.reconnectionAttempts, // 尝试重连次数
        });
        this.socketio.on("connect", this.onWebSocketConnected.bind(this));
        this.socketio.on("proxyok", this.onConnected.bind(this)); // 代理链接具体的Target Server成功,开始执行登录流程
        this.socketio.on("disconnect", this.onDisconnect.bind(this))
        this.socketio.on("error", this.onError.bind(this))
        // 连接错误
        this.socketio.on("connect_error", this.onConnectErr.bind(this))
        // 连接超时
        this.socketio.on("connect_timeout", this.onConnectTimeOut.bind(this));
        this.socketio.on("message", this.onMessage.bind(this));
        this.socketio.on("reconnect_failed", this.onReconnectFailed.bind(this));
        this.socketio.on("reconnect_error", this.onReconnectError.bind(this));
        this.socketio.on("reconnect_attempt", this.onReconnectAttempt.bind(this));
    }

    // 重连达最大次数仍失败
    protected onReconnectFailed() {
        this.socketInterface?.onReconnectFailed()
    }

    // 重连报错
    protected onReconnectError(error: any) {
        this.socketInterface?.onReconnectError()
    }

    // 开始尝试重连
    protected onReconnectAttempt(attempt: any) {
        this.socketInterface?.onReconnectAttempt()
    }

    // WebSocket连接成功，需要指定业务server供WebSocket进行链接及后续的转发数据工作
    private onWebSocketConnected(){
        console.log("onWebSocketConnected")
        this.connectGameServer()
    }

    // 连接业务机
    // param jobServerInfo: 业务机ip port 格式为：{ip:"192.168.97.3", port:8588}
    public connectGameServer()
    {
        let jobServerInfo = {
            ip : this.gameServerIp,
            port : this.gameServerPort
        }
        
        console.log('-----------------connectGameServer', this.gameServerIp, this.gameServerPort);
        this.socketio.emit("addr", jobServerInfo);
    }

    // WebSocketServer链接业务server成功，后续可进行业务相关操作
    protected onConnected(data:string) {
        // log("onGameSocketConnected")
        console.log("SocketBase onConnected", this.webSocketAddr, this.gameServerIp, this.gameServerPort)
        this.socketInterface?.onConnected()
    }

    protected onDisconnect(reason: any) {
        this.socketInterface?.onDisconnect()
    }
   
    protected onError(err: any) {
        this.socketInterface?.onError()
    }
    
    protected onConnectErr(err: any) {
        this.socketInterface?.onConnectErr()
    }
    
    protected onConnectTimeOut(data: any) {
        this.socketInterface?.onConnectTimeOut()
    }

    public disconnectWebSocket(){
        if (this.socketio != null){
            this.socketio.disconnect()
        }
    }

    private onMessage( data:any ){
        let steam:string = atob(data );// base64解码
        if(steam.length===0){
            return;
        }
        //粘包操作
        this.buffer = steam;

        //拆包
        while( this.buffer.length >= this.headSize) {
            let [cmd, len] =  this.socketHeadParser.unpackingHead(this.buffer);
            len -= 11;
            //裁剪
            let slice_buffer = this.buffer.slice(this.headSize, this.headSize + len);
            this.m_msgSaveArr.push({cmd:cmd, data:slice_buffer});
            this.buffer = this.buffer.slice(this.headSize + len);
            let isPhp = cmd == SocketCmd.RESPONSE_PHP_REQUEST || cmd == SocketCmd.RESPONSE_PHP_REQUEST_NEW;

            //php协议或者 不需要协议缓存时直接下发
            //考虑下发的时候可能正在异步下发中
            if((isPhp || !this.m_isWaitLoad) && this.m_msgSaveArr.length == 1){
                // console.log('isPhp_____this.m_isWaitLoad:',isPhp || !this.m_isWaitLoad, isPhp , this.m_isWaitLoad);
                this.postMessage();
            }
        }


    }

    private async postMessage(){
        let count:number = 0;
        while(this.m_msgSaveArr.length){
            count++;
            if(count >= 3){
                count = 0;
                // await Utils.delayWait(100);
            }
            let msg:any = this.m_msgSaveArr.shift();
            let cmd = msg.cmd;
            this.socketData.initData(msg.data);
            this.socketData.decodeBody(0)
            let strTime = Utils.formatDateYYYYMMDD(new Date());
            console.log(`${strTime}  socket_base_onMessage:0x${cmd.toString(16)}`)
            try {
                this.socketInterface?.onReceiveMsg(cmd, this.socketData);
            } catch (error) {
                console.error("onMessage_catch:",error)
            }
        }
    }

    // private onMessage1(data: any) {
    //     let steam:string = atob(data );// base64解码
    //     if(steam.length===0){
    //         return;
    //     }
    //     //粘包操作
    //     this.buffer = steam;

    //     //拆包
    //     while( this.buffer.length >= this.headSize) {
    //         //读取cmd 和包体的长度
    //         let [cmd, len] =  this.socketHeadParser.unpackingHead(this.buffer);
    //         //因为包体长度不包含 q e ver等信息 所以要减掉
    //         len -= 11;
    //         //裁剪
    //         let slice_buffer = this.buffer.slice(this.headSize, this.headSize + len);
    //         this.socketData.initData(slice_buffer);
    //         this.socketData.decodeBody(0)
            
    //         console.log(`socket_base_onMessage:0x${cmd.toString(16)}`)
    //         try {
    //             this.socketInterface?.onReceiveMsg(cmd, this.socketData);
    //         } catch (error) {
    //             console.error("onMessage_catch:",error)
    //         }
    //         this.buffer = this.buffer.slice(this.headSize + len);
    //     }
    // }

    stopWaitMsg(){
        console.log('开始读取消息')
        this.postMessage();
        this.m_isWaitLoad = false;
    }


    // OnlineSocketManager._handleReceivePacket = function(self,cmd,info)
    //     if cmd == RESPONSE_PHP_REQUEST or cmd == RESPONSE_PHP_REQUEST_NEW then 	
    //         PhpManager.getInstance():pushCmdToRecQueue(cmd,info); 
    //     else 
    //         local _cmd = cmd > 0 and number.formatToHex(cmd) or cmd;
    //         if table.isTable(info) and info.ispb__ then
    //         else
    //             self:log("_handleReceivePacket", "receive server cmd = ", _cmd, " info = ", info);
    //         end	
    //         self:_handlePacket(cmd,info);
    //         TestTools.getInstance():record(_cmd,info);
    //     end
    // end

    public sendData(cmd: number, sendData:any, pkg: SocketData){
        // console.log("SocketBase sendData socketData:", sendData);
        // console.log("SocketBase sendData pkg:", pkg.toString());
        //base64编码
        // let data = Encrypt.base64_encode(pkg.toString());
        let data = btoa(pkg.toString());
        //发送
        this.socketio.send(data);
    }


    cleanUp() {
        this.socketio?.disconnect()
        this.socketInterface = null
    }

}
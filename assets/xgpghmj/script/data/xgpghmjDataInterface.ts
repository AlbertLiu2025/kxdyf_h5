import { _decorator, Component, Node } from 'cc';
import { DataInterfaceBase } from 'common/base/DataInterfaceBase';
import { xgpghmjSocketReader } from './xgpghmjSocketReader';
import { xgpghmjSocketWriter } from './xgpghmjSocketWriter';
import { SocketCmd } from 'framework/net/socket/SocketCmd';
import { kSocketManager } from 'framework/net/socket/SocketManager';
import { xgpghmjSocketCmd } from './xgpghmjSocketCmd';
import { DialogManager, DialogStyle } from 'common/manager/DialogManager';
import { SceneManager } from 'common/base/SceneManager';
import { EventDispatcher } from 'framework/event/EventDispatcher';
import { LogicEvent } from 'common/event/LogicEvent';
import { xgpghmjGameData } from './xgpghmjGameData';
import { xgpghmjEvent } from '../config/xgpghmjEvent';
import { IDealCard, IPlayerLogout, IPlayerReady, IPlayerLogin, IUserLoginRoom, IOperation } from '../config/xgpghmjProtoInterface';
import { xgpghmjScene } from '../xgpghmjScene';
import { director } from 'cc';
import { Director } from 'cc';
import { game } from 'cc';
import { PhpSocketCmd } from 'framework/net/socket/PhpSocketCmd';
import { find } from 'cc';
import { ICHATEMOJ, ICHATTEXT } from '../config/xgpghmjConst';
const { ccclass, property } = _decorator;

@ccclass('xgpghmjDataInterface')
export class xgpghmjDataInterface extends DataInterfaceBase {
    private static m_instance: xgpghmjDataInterface;

    m_socketReader:xgpghmjSocketReader
    m_socketWriter:xgpghmjSocketWriter;

    m_sceneCtrl:xgpghmjScene;

    s_socketCmdFuncMap = {
        [xgpghmjSocketCmd.ROOM_LOGIN_SUCCESS] : this.onRoomLoginSuccess.bind(this),
        [xgpghmjSocketCmd.BROADCAST_ROOM_INFO] : this.onBroadcastRommInfo.bind(this),
        [xgpghmjSocketCmd.BROADCAST_ROOM_INFO1] : this.onBroadcastRommInfo.bind(this),
        //广播玩家准备
        [xgpghmjSocketCmd.SERVER_BROADCAST_PLAYER_READY] : this.onPlayerReady.bind(this),
        [xgpghmjSocketCmd.GAME_START] : this.onStartGame.bind(this),
        [xgpghmjSocketCmd.DEAL_CARD] : this.onDealCard.bind(this),
        [xgpghmjSocketCmd.BROADCAST_JIANGMA_LIMIT] : this.onJiangmalimit.bind(this),
        [xgpghmjSocketCmd.BROADCAST_DOUBLE_CARDS] : this.onRecvDoubleCards.bind(this),
        [xgpghmjSocketCmd.OUT_CARD] : this.outCard.bind(this),
        [xgpghmjSocketCmd.GRAP_CARD] : this.onGrapCard.bind(this),
        [xgpghmjSocketCmd.GAME_OVER] : this.onGameOver.bind(this),
        [xgpghmjSocketCmd.OPERATION] : this.onOperation.bind(this),
        [xgpghmjSocketCmd.BROADCAST_BANKER_ACTION] : this.onBankerAction.bind(this),
        [xgpghmjSocketCmd.PACKAGE_ACK] : this.onPackageAck.bind(this),
        [xgpghmjSocketCmd.BROADCAST_USER_PIAO_GANG] : this.onShowGangMoney.bind(this),
        [xgpghmjSocketCmd.ROOM_RECONNECT] : this.onReconnect.bind(this),


        [SocketCmd.ROOM_SERVER_RESPONSE_TABLE_INFO] : this.onServerResponseTableInfo.bind(this),
        [SocketCmd.ROOM_LOGOUT_SUCCESS] : this.onLoginOutSuccess.bind(this),

        //server广播用户进入
        [SocketCmd.SERVER_BROADCAST_PLAYER_LOGIN] : this.onPlayerLogin.bind(this),

        //server广播用户登出
        [SocketCmd.SERVER_BROADCAST_PLAYER_LOGOUT] : this.onPlayerLogout.bind(this),
        [SocketCmd.SERVER_BROADCAST_JIFEN_ROOM_CHANGE_SEAT_APPLY] : this.onReceiveJiFenChangeSeatApply.bind(this),

        [SocketCmd.SERVER_BROADCAST_PLAYER_AI] : this.onPlayerAi.bind(this),
        [SocketCmd.PHP_MSG_TO_CLIENT] : this.onPhpPushMessage.bind(this),
        [SocketCmd.PHP_RADIO_TO_CLIENT] : this.onPhpPushMessage.bind(this),

        [PhpSocketCmd.PHP_GET_MY_ASSET_INFO] : this.onMyAssetInfo.bind(this),


        [SocketCmd.ROOM_USER_CHAT]:this.onReceiveChat.bind(this),
        [SocketCmd.ROOM_USER_FACE]:this.onReceiveFace.bind(this),


    }


    
    constructor(){
        super();
        this.addSocketTools();
        this.m_sceneCtrl = find('Canvas/gameLayer').getComponent(xgpghmjScene);
    }
    
    protected onDestroy(): void {
        console.log('xgpghmjDataInterface.onDestroy')
        this.removeSocketTools();
    }

    addSocketTools (){
        this.m_socketReader = new(xgpghmjSocketReader);
        kSocketManager.addSocketReader(this.m_socketReader);

        this.m_socketWriter = new(xgpghmjSocketWriter);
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

    public static getInstance():xgpghmjDataInterface{
        if(xgpghmjDataInterface.m_instance == null){
            xgpghmjDataInterface.m_instance = new xgpghmjDataInterface();
        }
        return xgpghmjDataInterface.m_instance;
    }

    public static releaseInstance(){
        console.log("xgpghmjDataInterface releaseInstance",!!xgpghmjDataInterface.m_instance);
        if(xgpghmjDataInterface.m_instance){
            xgpghmjDataInterface.m_instance.___removeSocketHandler();
            xgpghmjDataInterface.m_instance.removeSocketTools();
            xgpghmjDataInterface.m_instance = null;
        }
    }


    public onRoomLoginSuccess( data :IUserLoginRoom ){
        console.log('onRoomLoginSuccessonRoomLoginSuccess:',data)
        EventDispatcher.dispatch(xgpghmjEvent.LOGIN_ROOM_SUS,data);
    }

    public onServerResponseTableInfo( data ){
        console.log('onServerResponseTableInfoonServerResponseTableInfo:',data)
    }

    public onLoginOutSuccess( data ){
        // console.log('onLoginOutSuccessonLoginOutSuccess:',data)
        EventDispatcher.dispatch(xgpghmjEvent.OUT_ROOM_SUS,data);
    }

    public onBroadcastRommInfo( data ){
        console.log('onBroadcastRommInfoonBroadcastRommInfo:',data)
    }

    //getOutCountdown 300  userId:6500
    public onPlayerReady( data:IPlayerReady ){
        EventDispatcher.dispatch(xgpghmjEvent.USER_READY,data);
    }

    //server广播用户进入
    public onPlayerLogin( data:IPlayerLogin[]){
        EventDispatcher.dispatch(xgpghmjEvent.USER_JOIN,data);
    }

    public onPlayerLogout( data:IPlayerLogout[] ){
        console.log('---onPlayerLogout:',data)
        EventDispatcher.dispatch(xgpghmjEvent.USER_LOGOUT,data)
    }

    public onStartGame( data ){
        console.log('---onStartGame:',data)
        EventDispatcher.dispatch(xgpghmjEvent.GAME_START,data)
    }

    public onDealCard( data:IDealCard ){
        console.log('---onDealCard:',data)
        EventDispatcher.dispatch(xgpghmjEvent.DEAL_CARD,data)
    }

    public onJiangmalimit(data:any){
        console.log('---onJiangmalimit:',data)
        EventDispatcher.dispatch(xgpghmjEvent.JIANGMA_LIMIT,data)
    }

    public onRecvDoubleCards( data ){
        console.log('---onRecvDoubleCards:',data)
        EventDispatcher.dispatch(xgpghmjEvent.JIANGMA_CARDS,data)
    }

    public onReceiveJiFenChangeSeatApply( data ){
        console.log('---onReceiveJiFenChangeSeatApply:',data)
    }


    outCard( data ){
        console.log('---outCard:',data)
        EventDispatcher.dispatch(xgpghmjEvent.OUT_CARD,data)
    }

    onGrapCard( data ){
        console.log('---onGrapCard:',data)
        EventDispatcher.dispatch(xgpghmjEvent.GRAP_CARD,data)
    }

    onPlayerAi( data ){
        console.log('---onPlayerAi:',data)
        EventDispatcher.dispatch(xgpghmjEvent.PLYAER_AI,data)
    }

    onPhpPushMessage( data ){
        console.log('---onPhpPushMessage:',data)
    }

    onGameOver( data ){
        console.log('---onGameOver:',data)
        EventDispatcher.dispatch(xgpghmjEvent.GAME_OVER,data)
    }

    //操作推送
    onOperation( data ){
        console.log('---onOperation:',data)
        EventDispatcher.dispatch(xgpghmjEvent.OPERATION,data)
    }

    //庄家开始行动
    onBankerAction( data:any ){
        console.log('---onBankerAction:',data)
        EventDispatcher.dispatch(xgpghmjEvent.BANKERACTION,data)
    }

    //判断客户端发的包是否成功
    onPackageAck( data: any){
        console.log('---onPackageAck:',data)
        if(data.result != 1){
            console.error("onPackageAck_error:",data.cmd.toString(16),data.msg)
        }
    }

    onShowGangMoney( data:any ){
        console.log('---onShowGangMoney:',data)
        EventDispatcher.dispatch(xgpghmjEvent.PIAO_GANG,data)
    }

    //重连
    private onReconnect(data:any){
        console.log('---onReconnect:',data)
        EventDispatcher.dispatch(xgpghmjEvent.RECONNECT,data)
    }


    sendOutCard( value : number ){
        console.log("sendOutCard:",value)
        kSocketManager.sendMsg(xgpghmjSocketCmd.OUT_CARD_C2S, {card:value},true);
    }

    sendOp(data: IOperation){
        console.log("sendOpp:",data)
        kSocketManager.sendMsg(xgpghmjSocketCmd.OPERATION_C2S, data,true);
    }

    
    onMyAssetInfo( data:any ){
        console.log("onMyAssetInfo:",data)
    }


    onReceiveChat(data:ICHATTEXT){
        console.log("onReceiveChat:",data)
        this.m_sceneCtrl.onReceiveChat([data]);
    }

    onReceiveFace(data:ICHATEMOJ){
        console.log("onReceiveFace:",data)
        this.m_sceneCtrl.onReceiveFace([data]);
    }
}

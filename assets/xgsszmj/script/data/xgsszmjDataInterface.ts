import { _decorator, Component, Node } from 'cc';
import { DataInterfaceBase } from 'common/base/DataInterfaceBase';
import { xgsszmjSocketReader } from './xgsszmjSocketReader';
import { xgsszmjSocketWriter } from './xgsszmjSocketWriter';
import { SocketCmd } from 'framework/net/socket/SocketCmd';
import { kSocketManager } from 'framework/net/socket/SocketManager';
import { xgsszmjSocketCmd } from './xgsszmjSocketCmd';
import { DialogManager, DialogStyle } from 'common/manager/DialogManager';
import { SceneManager } from 'common/base/SceneManager';
import { EventDispatcher } from 'framework/event/EventDispatcher';
import { LogicEvent } from 'common/event/LogicEvent';
import { xgsszmjGameData } from './xgsszmjGameData';
import { xgsszmjEvent } from '../config/xgsszmjEvent';
import { IDealCard, IPlayerLogout, IPlayerReady, IPlayerLogin, IUserLoginRoom, IOperation } from '../config/xgsszmjProtoInterface';
import { xgsszmjScene } from '../xgsszmjScene';
import { director } from 'cc';
import { Director } from 'cc';
import { game } from 'cc';
import { PhpSocketCmd } from 'framework/net/socket/PhpSocketCmd';
import { find } from 'cc';
import { ICHATEMOJ, ICHATTEXT } from '../config/xgsszmjConst';
const { ccclass, property } = _decorator;

@ccclass('xgsszmjDataInterface')
export class xgsszmjDataInterface extends DataInterfaceBase {
    private static m_instance: xgsszmjDataInterface;

    m_socketReader:xgsszmjSocketReader
    m_socketWriter:xgsszmjSocketWriter;

    m_sceneCtrl:xgsszmjScene;

    Delegate = {
        onBuhua     : "onBuhua",
    }
    

    s_socketCmdFuncMap = {
        [xgsszmjSocketCmd.ROOM_LOGIN_SUCCESS] : this.onRoomLoginSuccess.bind(this),
        [xgsszmjSocketCmd.BROADCAST_ROOM_INFO] : this.onBroadcastRommInfo.bind(this),
        [xgsszmjSocketCmd.BROADCAST_ROOM_INFO1] : this.onBroadcastRommInfo.bind(this),
        //广播玩家准备
        [xgsszmjSocketCmd.SERVER_BROADCAST_PLAYER_READY] : this.onPlayerReady.bind(this),
        [xgsszmjSocketCmd.GAME_START] : this.onStartGame.bind(this),
        [xgsszmjSocketCmd.DEAL_CARD] : this.onDealCard.bind(this),
        [xgsszmjSocketCmd.BROADCAST_JIANGMA_LIMIT] : this.onJiangmalimit.bind(this),
        [xgsszmjSocketCmd.BROADCAST_DOUBLE_CARDS] : this.onRecvDoubleCards.bind(this),
        [xgsszmjSocketCmd.OUT_CARD] : this.outCard.bind(this),
        [xgsszmjSocketCmd.GRAP_CARD] : this.onGrapCard.bind(this),
        [xgsszmjSocketCmd.GAME_OVER] : this.onGameOver.bind(this),
        [xgsszmjSocketCmd.OPERATION] : this.onOperation.bind(this),
        [xgsszmjSocketCmd.BROADCAST_BANKER_ACTION] : this.onBankerAction.bind(this),
        [xgsszmjSocketCmd.PACKAGE_ACK] : this.onPackageAck.bind(this),
        [xgsszmjSocketCmd.BROADCAST_USER_PIAO_GANG] : this.onShowGangMoney.bind(this),
        [xgsszmjSocketCmd.ROOM_RECONNECT] : this.onReconnect.bind(this),
        [xgsszmjSocketCmd.BROADCAST_BU_HUA] : this.onBuhua.bind(this),
        [xgsszmjSocketCmd.BROADCAST_QUAN_FENG] : this.onQuanFeng.bind(this),
        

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
        this.m_sceneCtrl = find('Canvas/gameLayer').getComponent(xgsszmjScene);
    }
    
    protected onDestroy(): void {
        console.log('xgsszmjDataInterface.onDestroy')
        this.removeSocketTools();
    }

    addSocketTools (){
        console.warn('xgsszmj---addSocketTools')
        this.m_socketReader = new(xgsszmjSocketReader);
        kSocketManager.addSocketReader(this.m_socketReader);

        this.m_socketWriter = new(xgsszmjSocketWriter);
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

    public static getInstance():xgsszmjDataInterface{
        if(xgsszmjDataInterface.m_instance == null){
            xgsszmjDataInterface.m_instance = new xgsszmjDataInterface();
        }
        return xgsszmjDataInterface.m_instance;
    }

    public static releaseInstance(){
        console.log("xgsszmjDataInterface releaseInstance",!!xgsszmjDataInterface.m_instance);
        if(xgsszmjDataInterface.m_instance){
            xgsszmjDataInterface.m_instance.___removeSocketHandler();
            xgsszmjDataInterface.m_instance.removeSocketTools();
            xgsszmjDataInterface.m_instance = null;
        }
    }


    public onRoomLoginSuccess( data :IUserLoginRoom ){
        console.log('onRoomLoginSuccessonRoomLoginSuccess:',data)
        EventDispatcher.dispatch(xgsszmjEvent.LOGIN_ROOM_SUS,data);
    }

    public onServerResponseTableInfo( data ){
        console.log('onServerResponseTableInfoonServerResponseTableInfo:',data)
    }

    public onLoginOutSuccess( data ){
        // console.log('onLoginOutSuccessonLoginOutSuccess:',data)
        EventDispatcher.dispatch(xgsszmjEvent.OUT_ROOM_SUS,data);
    }

    public onBroadcastRommInfo( data ){
        console.log('onBroadcastRommInfoonBroadcastRommInfo:',data)
    }

    //getOutCountdown 300  userId:6500
    public onPlayerReady( data:IPlayerReady ){
        EventDispatcher.dispatch(xgsszmjEvent.USER_READY,data);
    }

    //server广播用户进入
    public onPlayerLogin( data:IPlayerLogin[]){
        EventDispatcher.dispatch(xgsszmjEvent.USER_JOIN,data);
    }

    public onPlayerLogout( data:IPlayerLogout[] ){
        console.log('---onPlayerLogout:',data)
        EventDispatcher.dispatch(xgsszmjEvent.USER_LOGOUT,data)
    }

    public onStartGame( data ){
        console.log('---onStartGame:',data)
        EventDispatcher.dispatch(xgsszmjEvent.GAME_START,data)
    }

    public onDealCard( data:IDealCard ){
        console.log('---onDealCard:',data)
        EventDispatcher.dispatch(xgsszmjEvent.DEAL_CARD,data)
    }

    public onJiangmalimit(data:any){
        console.log('---onJiangmalimit:',data)
        EventDispatcher.dispatch(xgsszmjEvent.JIANGMA_LIMIT,data)
    }

    public onRecvDoubleCards( data ){
        console.log('---onRecvDoubleCards:',data)
        EventDispatcher.dispatch(xgsszmjEvent.JIANGMA_CARDS,data)
    }

    public onReceiveJiFenChangeSeatApply( data ){
        console.log('---onReceiveJiFenChangeSeatApply:',data)
    }


    outCard( data ){
        console.log('---outCard:',data)
        EventDispatcher.dispatch(xgsszmjEvent.OUT_CARD,data)
    }

    onGrapCard( data ){
        console.log('---onGrapCard:',data)
        EventDispatcher.dispatch(xgsszmjEvent.GRAP_CARD,data)
    }

    onPlayerAi( data ){
        console.log('---onPlayerAi:',data)
        EventDispatcher.dispatch(xgsszmjEvent.PLYAER_AI,data)
    }

    onPhpPushMessage( data ){
        console.log('---onPhpPushMessage:',data)
    }

    onGameOver( data ){
        console.log('---onGameOver:',data)
        EventDispatcher.dispatch(xgsszmjEvent.GAME_OVER,data)
    }

    //操作推送
    onOperation( data ){
        console.log('---onOperation:',data)
        EventDispatcher.dispatch(xgsszmjEvent.OPERATION,data)
    }

    //庄家开始行动
    onBankerAction( data:any ){
        console.log('---onBankerAction:',data)
        EventDispatcher.dispatch(xgsszmjEvent.BANKERACTION,data)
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
        EventDispatcher.dispatch(xgsszmjEvent.PIAO_GANG,data)
    }

    //重连
    private onReconnect(data:any){
        console.log('---onReconnect:',data)
        EventDispatcher.dispatch(xgsszmjEvent.RECONNECT,data)
    }

    onBuhua( data:any ){
        console.log('---onBuhua:',data)
        this.notify(this.Delegate.onBuhua,data);
    }

    //圈风
    onQuanFeng(data:any){
        console.log('---onQuanFeng:',data)
        this.m_sceneCtrl.onQuanFeng(data);
    }


    sendOutCard( value : number ){
        console.log("sendOutCard:",value)
        kSocketManager.sendMsg(xgsszmjSocketCmd.OUT_CARD_C2S, {card:value},true);
    }

    sendOp(data: IOperation){
        console.log("sendOpp:",data)
        kSocketManager.sendMsg(xgsszmjSocketCmd.OPERATION_C2S, data,true);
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

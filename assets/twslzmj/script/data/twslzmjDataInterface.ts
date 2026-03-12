import { _decorator, Component, Node } from 'cc';
import { DataInterfaceBase } from 'common/base/DataInterfaceBase';
import { twslzmjSocketReader } from './twslzmjSocketReader';
import { twslzmjSocketWriter } from './twslzmjSocketWriter';
import { SocketCmd } from 'framework/net/socket/SocketCmd';
import { kSocketManager } from 'framework/net/socket/SocketManager';
import { twslzmjSocketCmd } from './twslzmjSocketCmd';
import { DialogManager, DialogStyle } from 'common/manager/DialogManager';
import { SceneManager } from 'common/base/SceneManager';
import { EventDispatcher } from 'framework/event/EventDispatcher';
import { LogicEvent } from 'common/event/LogicEvent';
import { twslzmjGameData } from './twslzmjGameData';
import { twslzmjEvent } from '../config/twslzmjEvent';
import { IDealCard, IUserLoginRoom, IOperation, IOperationResult } from '../config/twslzmjProtoInterface';
import { twslzmjScene } from '../twslzmjScene';
import { director } from 'cc';
import { Director } from 'cc';
import { game } from 'cc';
import { PhpSocketCmd } from 'framework/net/socket/PhpSocketCmd';
import { find } from 'cc';
import { ICHATEMOJ, ICHATTEXT } from '../config/twslzmjConst';
import { EtwslzmjOPCODE } from '../config/twslzmjOpcode';
import { kUserInfoData } from 'common/data/UserData/UserInfoData';
const { ccclass, property } = _decorator;

@ccclass('twslzmjDataInterface')
export class twslzmjDataInterface extends DataInterfaceBase {
    private static m_instance: twslzmjDataInterface;

    m_socketReader:twslzmjSocketReader
    m_socketWriter:twslzmjSocketWriter;

    m_sceneCtrl:twslzmjScene;

    Delegate = {
        onBuHuaZhaPai     : "onBuHuaZhaPai",
        onDriverClientVars : "onDriverClientVars",
        onFixBanker : "onFixBanker",
        onUpdatePlayerMoney : "onUpdatePlayerMoney",
        onRollDice:'onRollDice',
        onOperationResult:'onOperationResult',
        onBankerAction:'onBankerAction',
        onHandCards:'onHandCards',
        onHuanSanZhang:'onHuanSanZhang',
        onSettleItem:'onSettleItem',
    }
    

    s_socketCmdFuncMap = {
        [twslzmjSocketCmd.ROOM_LOGIN_SUCCESS] : this.onRoomLoginSuccess.bind(this),
        [twslzmjSocketCmd.BROADCAST_ROOM_INFO] : this.onBroadcastRommInfo.bind(this),
        //广播玩家准备
        [twslzmjSocketCmd.SERVER_BROADCAST_PLAYER_READY] : this.onPlayerReady.bind(this),
        [twslzmjSocketCmd.BROADCAST_GAME_START] : this.onStartGame.bind(this),
        [twslzmjSocketCmd.DEAL_CARD] : this.onDealCard.bind(this),
        [twslzmjSocketCmd.BROADCAST_DOUBLE_CARDS] : this.onRecvDoubleCards.bind(this),
        [twslzmjSocketCmd.OUT_CARD] : this.outCard.bind(this),
        [twslzmjSocketCmd.BROADCAST_GAME_OVER] : this.onGameOver.bind(this),
        [twslzmjSocketCmd.OPERATION] : this.onOperation.bind(this),
        [twslzmjSocketCmd.BROADCAST_BANKER_ACTION] : this.onBankerAction.bind(this),
        [twslzmjSocketCmd.PACKAGE_ACK] : this.onPackageAck.bind(this),
        [twslzmjSocketCmd.BROADCAST_USER_PIAO_GANG] : this.onShowGangMoney.bind(this),
        [twslzmjSocketCmd.ROOM_RECONNECT] : this.onReconnect.bind(this),
        [twslzmjSocketCmd.BROADCAST_BU_HUA] : this.onBuHuaZhaPai.bind(this),
        // [twslzmjSocketCmd.BROADCAST_QUAN_FENG] : this.onQuanFeng.bind(this),


        [twslzmjSocketCmd.BROADCAST_DIRVER_CLIENT_VARS] : this.onDriverClientVars.bind(this),
        [twslzmjSocketCmd.BROADCAST_UPDATE_PLAYER_MONEY] : this.onUpdatePlayerMoney.bind(this),
        [twslzmjSocketCmd.BROADCAST_DING_ZHUANG] : this.onFixBanker.bind(this),
        [twslzmjSocketCmd.BROADCAST_DING_FENG] : this.onQuanFeng.bind(this),
        [twslzmjSocketCmd.BROADCAST_ZHI_TOU] : this.onRollDice.bind(this),

        [twslzmjSocketCmd.BROADCAST_USER_OPERATION_RESULT] : this.onOperationResult.bind(this),
        [twslzmjSocketCmd.BROADCAST_BU_HUA_PAI] : this.onBuHuaZhaPai.bind(this),
        [twslzmjSocketCmd.BROADCAST_HUAN_SAN_ZHANG] : this.onHuanSanZhang.bind(this),
        [twslzmjSocketCmd.BROADCAST_ONE_HUAN_SAN_ZHANG_RESULT] : this.onHuanSanZhang.bind(this),
        [twslzmjSocketCmd.BROADCAST_ALL_HUAN_SAN_ZHANG] : this.onHuanSanZhang.bind(this),
        [twslzmjSocketCmd.BROADCAST_BANKER_FIRST_OPERATION] : this.onBankerAction.bind(this),
        [twslzmjSocketCmd.BROADCAST_USER_OPERATION] : this.onOperation.bind(this),
        [twslzmjSocketCmd.BROADCAST_SETTLE] : this.onSettleItem.bind(this),
        [twslzmjSocketCmd.BROADCAST_RECONNECT_SETTLE] : this.onSettleItem.bind(this),
        [twslzmjSocketCmd.BROADCAST_HANDCARDS] : this.onHandCards.bind(this),
        [twslzmjSocketCmd.GRAB_CARD] : this.onGrapCard.bind(this),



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
        this.m_sceneCtrl = find('Canvas/gameLayer').getComponent(twslzmjScene);
    }
    
    protected onDestroy(): void {
        //console.log('twslzmjDataInterface.onDestroy')
        this.removeSocketTools();
    }

    addSocketTools (){
        //console.warn('twslzmj---addSocketTools')
        this.m_socketReader = new(twslzmjSocketReader);
        kSocketManager.addSocketReader(this.m_socketReader);

        this.m_socketWriter = new(twslzmjSocketWriter);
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

    public static getInstance():twslzmjDataInterface{
        if(twslzmjDataInterface.m_instance == null){
            twslzmjDataInterface.m_instance = new twslzmjDataInterface();
        }
        return twslzmjDataInterface.m_instance;
    }

    public static releaseInstance(){
        //console.log("twslzmjDataInterface releaseInstance",!!twslzmjDataInterface.m_instance);
        if(twslzmjDataInterface.m_instance){
            twslzmjDataInterface.m_instance.___removeSocketHandler();
            twslzmjDataInterface.m_instance.removeSocketTools();
            twslzmjDataInterface.m_instance = null;
        }
    }


    onOperationResult(data:any){
        this.notify(this.Delegate.onOperationResult,data);
    }

    onBuHuaZhaPai(data:any){
        this.notify(this.Delegate.onBuHuaZhaPai,data);
    }

    onHuanSanZhang(data:any){
        
    }

    onSettleItem(data:any){
        this.notify(this.Delegate.onSettleItem,data);
    }

    onHandCards(data:any){
        this.notify(this.Delegate.onHandCards,data);
    }


    //圈风
    onQuanFeng(data:any){
        // //console.log('---onQuanFeng:',data)
        this.m_sceneCtrl.onQuanFeng(data);
    }

    //广播服务器驱动客户端的变量
    onDriverClientVars(data:any){
        this.notify(this.Delegate.onDriverClientVars,data);
    }

    //广播玩家金币
    onUpdatePlayerMoney(data:any){
        this.notify(this.Delegate.onUpdatePlayerMoney,data);
    }

    //广播定庄
    onFixBanker(data:any){
        this.notify(this.Delegate.onFixBanker,data);
    }

    //骰子
    onRollDice(data:any){
        this.notify(this.Delegate.onRollDice,data);
    }

    public onRoomLoginSuccess( data :IUserLoginRoom ){
        //console.log('onRoomLoginSuccessonRoomLoginSuccess:',data)
        EventDispatcher.dispatch(twslzmjEvent.LOGIN_ROOM_SUS,data);
    }

    public onServerResponseTableInfo( data ){
        //console.log('onServerResponseTableInfoonServerResponseTableInfo:',data)
    }

    public onLoginOutSuccess( data ){
        // //console.log('onLoginOutSuccessonLoginOutSuccess:',data)
        EventDispatcher.dispatch(twslzmjEvent.OUT_ROOM_SUS,data);
    }

    public onBroadcastRommInfo( data ){
        //console.log('onBroadcastRommInfoonBroadcastRommInfo:',data)
    }

    //getOutCountdown 300  userId:6500
    public onPlayerReady( data:any ){
        EventDispatcher.dispatch(twslzmjEvent.USER_READY,data);
    }

    //server广播用户进入
    public onPlayerLogin( data:any[]){
        EventDispatcher.dispatch(twslzmjEvent.USER_JOIN,data);
    }

    public onPlayerLogout( data:any[] ){
        //console.log('---onPlayerLogout:',data)
        EventDispatcher.dispatch(twslzmjEvent.USER_LOGOUT,data)
    }

    public onStartGame( data ){
        //console.log('---onStartGame:',data)
        EventDispatcher.dispatch(twslzmjEvent.GAME_START,data)
    }

    public onDealCard( data:IDealCard ){
        //console.log('---onDealCard:',data)
        EventDispatcher.dispatch(twslzmjEvent.DEAL_CARD,data)
    }

    public onRecvDoubleCards( data ){
        //console.log('---onRecvDoubleCards:',data)
        EventDispatcher.dispatch(twslzmjEvent.JIANGMA_CARDS,data)
    }

    public onReceiveJiFenChangeSeatApply( data ){
        //console.log('---onReceiveJiFenChangeSeatApply:',data)
    }


    outCard( data ){
        //console.log('---outCard:',data)
        EventDispatcher.dispatch(twslzmjEvent.OUT_CARD,data)
    }

    onGrapCard( data ){
        //console.log('---onGrapCard:',data)
        EventDispatcher.dispatch(twslzmjEvent.GRAP_CARD,data)
    }

    onPlayerAi( data ){
        //console.log('---onPlayerAi:',data)
        EventDispatcher.dispatch(twslzmjEvent.PLYAER_AI,data)
    }

    onPhpPushMessage( data ){
        //console.log('---onPhpPushMessage:',data)
    }

    onGameOver( data ){
        //console.log('---onGameOver:',data)
        EventDispatcher.dispatch(twslzmjEvent.GAME_OVER,data)
    }

    //操作推送
    onOperation( data ){
        //console.log('---onOperation:',data)
        
        EventDispatcher.dispatch(twslzmjEvent.OPERATION,data)
    }

    //庄家开始行动
    onBankerAction( data:any ){
        //console.log('---onBankerAction:',data)
        this.notify(this.Delegate.onBankerAction,data);
        // EventDispatcher.dispatch(twslzmjEvent.BANKERACTION,data)
    }

    //判断客户端发的包是否成功
    onPackageAck( data: any){
        //console.log('---onPackageAck:',data)
        if(data.result != 1){
            //console.error("onPackageAck_error:",data.cmd.toString(16),data.msg)
        }
    }

    onShowGangMoney( data:any ){
        //console.log('---onShowGangMoney:',data)
        EventDispatcher.dispatch(twslzmjEvent.PIAO_GANG,data)
    }

    //重连
    private onReconnect(data:any){
        //console.log('---onReconnect:',data)
        EventDispatcher.dispatch(twslzmjEvent.RECONNECT,data)
    }

    // //圈风
    // onQuanFeng(data:any){
    //     //console.log('---onQuanFeng:',data)
    //     this.m_sceneCtrl.onQuanFeng(data);
    // }

    sendUserOperation(data: IOperationResult){
        //console.log("sendOpp:",data)
        kSocketManager.sendMsg(twslzmjSocketCmd.USER_OPERATION_RESULT, data,true);
    }

    
    onMyAssetInfo( data:any ){
        //console.log("onMyAssetInfo:",data)
    }


    onReceiveChat(data:ICHATTEXT){
        //console.log("onReceiveChat:",data)
        this.m_sceneCtrl.onReceiveChat([data]);
    }

    onReceiveFace(data:ICHATEMOJ){
        //console.log("onReceiveFace:",data)
        this.m_sceneCtrl.onReceiveFace([data]);
    }
}

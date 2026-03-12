import { _decorator, Component, Node } from 'cc';
import { BaseScene } from 'common/base/BaseScene';
import { ISceneLaunchedData, SceneManager } from 'common/base/SceneManager';
import { kHallDataInterface } from 'modules/hall/data/HallDataInterface';
import { gameHead } from './user/gameHead';
import { twslzmjGameData } from './data/twslzmjGameData';
import { twslzmjPrefabId, twslzmjPrefabInfo } from './config/twslzmjPrefabConfig';
import { PopupManager } from 'common/base/PopupManager';
import { twslzmjEvent } from './config/twslzmjEvent';
import { HandCardCtrl } from './card/HandCardCtrl';
import { OutCardCtrl } from './card/OutCardCtrl';
import { OptCardCtrl } from './card/OptCardCtrl';
import { IDealCard, IHandCards, IUserLoginRoom, IPlayerInfo, IOperation, ITingInfo, IGang, IUserReconnect, IHuInfo, IBuHua, IFixBanker, IRollDice, IPlayerReady, IPlayerLogout, IGameState, IOperationResult, IBuHuaZhaPai, IGrabCard, ISettleItem } from './config/twslzmjProtoInterface';
import { kUserInfoData, UserInfoData } from 'common/data/UserData/UserInfoData';
import { setBtn } from './ctrl/setBtn';
import { opBtn } from './ctrl/opBtn';
import { twslzmjTimerClock } from './view/twslzmjTimerClock';
import { audioCfg, ETIMEOUT_TYPE, fanTypeConfig, ICHATEMOJ, ICHATTEXT } from './config/twslzmjConst';
import { aniCtrl } from './ctrl/aniCtrl';
import { layerCtrl } from './ctrl/layerCtrl';
import { EtwslzmjOPCODE } from './config/twslzmjOpcode';
import { DialogManager, DialogStyle } from 'common/manager/DialogManager';
import { twslzmjDataInterface } from './data/twslzmjDataInterface';
import { ToastView } from 'common/manager/ToastView';
import { ToastManager } from 'common/manager/ToastManager';
import { Utils } from 'framework/utils/Utils';
import { gameSizeRefresh } from './ctrl/gameSizeRefresh';
import { Vec3 } from 'cc';
import { AudioMgr, kAudioMrg } from 'common/base/audioManager';
import { t } from '../../../extensions/i18n/assets/LanguageData';
import twslzmjComFunc from './ctrl/twslzmjComFunc';
import { HuaCardCtrl } from './card/HuaCardCtrl';
import { threadId } from 'worker_threads';
import { Label } from 'cc';
import { PrefabConstId, PrefabConstInfo } from 'common/consts/PrefabConst';
import { LogicEvent } from 'common/event/LogicEvent';
import { kSocketManager } from 'framework/net/socket/SocketManager';
import { matchUI } from '../match/matchUI';
import { kMatchDataInterface } from '../../game_main/match/script/data/matchDataInterface';
import AppConst, { EGAME_NAME, G_GameInfo } from 'common/config/AppConst';
import { EventDispatcher } from 'framework/event/EventDispatcher';
const { ccclass, property } = _decorator;

// import * as pb from "twslzmjpb.js"

enum ERESET_TYPE{
    ALL,
    START,
    OVER,
}

enum EGAME_TYPE{
    NULL,
    START,
    OVER,
}

@ccclass('twslzmjScene')
export class twslzmjScene extends BaseScene {

    @property(setBtn)
    setBtnTs: setBtn = null;

    @property(gameHead)
    gameHeadTs: gameHead = null;

    @property(HandCardCtrl)
    handCardCtrlTs: HandCardCtrl = null;

    @property(OutCardCtrl)
    outCardCtrlTs: OutCardCtrl = null;

    @property(OptCardCtrl)
    optCardCtrlTs: OptCardCtrl = null;
    
    @property(HuaCardCtrl)
    huaCardCtrlTs: HuaCardCtrl = null;

    @property(opBtn)
    opBtnTs: opBtn = null;

    @property(aniCtrl)
    aniCtrlTs: aniCtrl = null;

    @property(layerCtrl)
    layerCtrlTs: layerCtrl = null;

    @property(twslzmjTimerClock)
    timerClockTs: twslzmjTimerClock = null;

    private m_curGameType:EGAME_TYPE = EGAME_TYPE.NULL;

    private isTouchExit: boolean = false; //是否主动点击退出房间
    private isInRoom: boolean = false;//是否在房间内
    private isAutoSet: boolean = false; //是否自己坐下
    private slefisAi: number = 0;//自己是否托管中

    private m_gameOverCardsData: any = null;//游戏结束数据
    private m_dealCardData:IDealCard = null;
    private m_TingInfo:ITingInfo = null;
    private m_buHuaInfoArr:IBuHua[] = [];
    private m_cardCount:number = 0;

    private matchUICtrl:matchUI;

    protected onLoad(): void {
        twslzmjGameData.getInstance().resetData();
        twslzmjDataInterface.getInstance().setObserver(this);
        this.reset();
        // window['mahjong_region'] = window['twslzmj'].mahjong_region;
        // window['mahjong_common'] = window['twslzmj'].mahjong_common;
        // window['mahjong'] = window['twslzmj'].mahjong;

        console.log("twslzmj--onload--")
        // kSocketManager.startHeartBeat();
    }

    initEvents() {
        this._eventFuncMap = Object.create(null);
        this._eventFuncMap[twslzmjEvent.LOGIN_ROOM_SUS] = [this.onRoomLoginSuccess, this];
        this._eventFuncMap[twslzmjEvent.USER_READY] = [this.onPlayerReady, this];
        this._eventFuncMap[twslzmjEvent.USER_JOIN] = [this.onPlayerLogin, this];
        this._eventFuncMap[twslzmjEvent.USER_LOGOUT] = [this.onPlayerLogout, this];
        this._eventFuncMap[twslzmjEvent.DEAL_CARD] = [this.onDealCard, this];
        // this._eventFuncMap[twslzmjEvent.OUT_CARD] = [this.onOutCard, this];
        this._eventFuncMap[twslzmjEvent.GRAP_CARD] = [this.onGrapCard, this];
        this._eventFuncMap[twslzmjEvent.OUT_ROOM_SUS] = [this.onLoginOutSuccess, this];
        this._eventFuncMap[twslzmjEvent.OPERATION] = [this.onOperation, this];
        this._eventFuncMap[twslzmjEvent.GAME_OVER] = [this.onGameOver, this];
        this._eventFuncMap[twslzmjEvent.PLYAER_AI] = [this.onPlayerAi, this];
        this._eventFuncMap[twslzmjEvent.GAME_START] = [this.onGameStart, this];
        this._eventFuncMap[twslzmjEvent.BANKERACTION] = [this.onBankerAction, this];
        this._eventFuncMap[twslzmjEvent.SHOW_TING_LAYER] = [this.onShowTingLayer, this];
        this._eventFuncMap[twslzmjEvent.RECONNECT] = [this.onReconnect, this];
        this._eventFuncMap[LogicEvent.CHAT_RECEIVE] = [this.onReceiveChat, this];
        this._eventFuncMap[LogicEvent.FACE_RECEIVE] = [this.onReceiveFace, this];
    }
    
    reset(type:ERESET_TYPE = ERESET_TYPE.ALL){
        console.log("game_reset:",type)
        this.slefisAi = 0;
        this.opBtnTs.reset();
        this.timerClockTs.reset();
        this.layerCtrlTs.reset();
        this.setBtnTs.reset();
        this.m_TingInfo = null;
        twslzmjGameData.getInstance().setCurOperator(-1);

        if(type == ERESET_TYPE.OVER){
            this.gameHeadTs.cancelAllState();
        }else{
            this.outCardCtrlTs.reset();
            this.optCardCtrlTs.reset();
            this.handCardCtrlTs.reset();
            this.huaCardCtrlTs.reset();
        }

        let path = audioCfg.getAudioPath(audioCfg.bgm,0,true);

        console.log("__path:",path)
        kAudioMrg.playMusic(path);

    }

    testProto() {

    }

    start() {
        // this.scheduleOnce(()=>{
        //     this.testProto();
        // })
    }


    sendEnterGame( isReconnect:boolean = false){
        if(this.checkMoney()){
            kHallDataInterface.enterGame(isReconnect,G_GameInfo[EGAME_NAME.TWSLZMJ].gameid,14);//14 15
            this.scheduleOnce(()=>{
                if(!this.isInRoom){
                    DialogManager.reset().setStyle(DialogStyle.ONE_BUTTON).setCloseBtnShow(true).setOKCallBack(()=>{
                        SceneManager.toHall();
                    }).setMessage('匹配房间失败~').showAlert()
                }
            },5)
        }
    }

    checkMoney(){
        if(kUserInfoData.getMoney()<3000){
            DialogManager.reset().setStyle(DialogStyle.ONE_BUTTON).setCloseBtnShow(true).setOKCallBack(()=>{
                SceneManager.toHall();
            }).setMessage('您似乎钱不够呢~').showAlert()
            return
        }
        return true
    }

    //场景切换传参
    OnSceneLaunched(args:any) {
        let data:ISceneLaunchedData = args[0];
        super.OnSceneLaunched(data);
        console.log("twslzmj--OnSceneLaunched--:",data)
        if(data.isMatch){
            this.matchUICtrl = this.node.getChildByName('matchUI').getComponent(matchUI);
            this.matchUICtrl.initCom();
            if(data.roomId)
            kHallDataInterface.loginGame(data.roomId);
            if(data.matchId){
                kMatchDataInterface.enrollMatch(data.matchId);
                // kMatchDataInterface.requestMatchBasicInfo(data.matchId);.
                // kMatchDataInterface.requestContinueMatchInfo();
            }
        }else{
            this.sendEnterGame();
        }
    }

    private onReconnect(args: any) {
        this.isInRoom = true;
        let data: IUserReconnect = args[0];
        this.reset();
        this.setDiZhu(data.roomInfo.roomCfg.baseChip);
        this.setRemainCard(0,data.roomInfo.gameInfo.remainCardCount);

        //处理房间信息
        twslzmjGameData.getInstance().setGameTime(data.roomInfo.gameInfo.timerInfoList);


        let myUserInfo = twslzmjGameData.getInstance().findMyInfo(data.players);
        if(!myUserInfo){
            console.log("can find my info~~")
            return
        }
        twslzmjGameData.getInstance().saveMySeat(myUserInfo.seatId);
        // twslzmjComFunc.tagLastHua(data.players);
        //加入其他玩家
        if (data.players.length) {
            data.players.forEach((player: IPlayerInfo) => {
                twslzmjGameData.getInstance().savePlayerInfo(player)
                let cid = twslzmjGameData.getInstance().getClientSeatId(player.seatId);
                this.gameHeadTs.userJoin(cid, player);
                //已经开局了 不需要把准备状态显示出来
                this.gameHeadTs.cancelReady();

                //AI处理
                let pAi = {
                    userId : player.userId,
                    isAi :player.isAi,
                }
                this.layerCtrlTs.onPlayerAi(pAi);
                this.gameHeadTs.onPlayerAi(pAi);
                if (pAi.userId == kUserInfoData.getUserId()) {
                    this.slefisAi = pAi.isAi;
                }
                //还原手牌
                this.handCardCtrlTs.syncPlayerHandCard(player);
                //牌堆
                this.outCardCtrlTs.syncOutCard(player);
                //操作牌
                this.optCardCtrlTs.syncOutCard(player);

                this.huaCardCtrlTs.syncHuaCard(player);

                let tingOpcode = twslzmjGameData.getInstance().getUserTingOpCode(player.userId);

                console.log("---------------tingOpcode:",tingOpcode)
                if(tingOpcode)
                    this.layerCtrlTs.showTingTips(player);
            })
        }


        //设置庄家
        this.gameHeadTs.setZhuang([data.roomInfo.gameInfo.bankSeatId]);
        this.timerClockTs.initTimerClock(data.roomInfo.gameInfo.bankSeatId);

        // if (data.opGroups.length && !this.slefisAi) {
        //     this.opBtnTs.showOpBtn(data.opGroups);
        // }
        // if (data.tingInfos.length && !this.slefisAi) {
        //     this.handCardCtrlTs.myTingCard(data.tingInfos);
        // }
    }


    //登录房间成功
    onRoomLoginSuccess(args: any) {
        let data: IUserLoginRoom = args[0];
        this.isInRoom = true;
        this.setBtnTs.showBtn();
        this.setDiZhu(data.roomInfo.roomCfg.baseChip);
        this.setRemainCard(0,-1);
        //是否自动准备 
        if (this.isAutoSet) {
            this.isAutoSet = false;
            kHallDataInterface.userReadyRequest();
        }

        let myUserInfo = twslzmjGameData.getInstance().findMyInfo(data.playerList);
        if(!myUserInfo){
            console.log("can find my info~~")
            return
        }
        twslzmjGameData.getInstance().saveMySeat(myUserInfo.seatId);
        //加入其他玩家
        if (data.playerList.length) {
            data.playerList.forEach((player: IPlayerInfo) => {
                twslzmjGameData.getInstance().savePlayerInfo(player)
                let cid = twslzmjGameData.getInstance().getClientSeatId(player.seatId);
                this.gameHeadTs.userJoin(cid, player);
            })
        }
        //设置游戏时间
        twslzmjGameData.getInstance().setGameTime(data.roomInfo.gameInfo.timerInfoList);
    }

    //用户坐下
    onPlayerReady(args: IPlayerReady[]) {
        let data :IPlayerReady = args[0];
        this.gameHeadTs.userReady(data);
        if(data.userId == kUserInfoData.getUserId())
            this.setRemainCard(0,-1);
    }

    //用户进入
    onPlayerLogin(args: IPlayerInfo[]) {
        // for(let i = 0; i<data.length; ++i){
        let user = args[0];
        twslzmjGameData.getInstance().savePlayerInfo(user);
        let clientID = twslzmjGameData.getInstance().getClientSeatId(user.seatId);
        // console.log("onPlayerLoginonPlayerLogin____clientID:", clientID, user)
        this.gameHeadTs.userJoin(clientID, user);
        // }
    }

    //玩家登出了
    onPlayerLogout(args: IPlayerLogout[]) {
        let user: IPlayerLogout = args[0];
        this.gameHeadTs.userLogout(user.userId);
    }



    //庄家开始行动
    onBankerAction(data: IFixBanker) {
        this.timerClockTs.showTimer(data.bankSeatId, ETIMEOUT_TYPE.PLAY_CARD);
    }

    //广播服务器驱动客户端的变量
    onDriverClientVars(data:any){

    }

    //广播玩家金币
    onUpdatePlayerMoney(data:any){

    }

    //广播定庄
    async onFixBanker(data:IFixBanker){
        await Utils.delayWait(2000);
        this.timerClockTs.initTimerClock(data.bankSeatId);
        let zhuangNode = this.gameHeadTs.getBankZhuangNode(data.bankSeatId);
        this.aniCtrlTs.showDingZhuang(data,zhuangNode);
        // this.setRemainCard(0,data.remainCardNum - (13*4+1));
        this.setRemainCard(0,data.remainCardNum);
    }

    //广播掷骰
    async onRollDice(data:IRollDice){
        await Utils.delayWait(1000);
        this.aniCtrlTs.playDice(data);
    }

    //游戏开始
    onGameStart(args: any) {
        let data: IGameState = args[0];
        this.reset(ERESET_TYPE.START);
        this.gameHeadTs.cancelReady();
        this.aniCtrlTs.playGameStart();
        this.m_curGameType = EGAME_TYPE.START;
        kAudioMrg.playSound( audioCfg.getAudioPath(audioCfg.effct.audio_gamestart) )
        //由于比赛房间信息推送在玩家进入房间之前，所以这里手动更新分数
        if(this.m_sceneLaunchData.isMatch){
            this.gameHeadTs.onServerBroadcastPlayerScore();
        }
    }

    //开局发牌
    onDealCard(args: any) {
        this.m_dealCardData = args[0];
        this.handCardCtrlTs.dealCard(this.m_dealCardData);
        this.m_dealCardData = null;
        // this.m_buHuaInfoArr.forEach( buhua => {
        //     this.onBuhua(buhua);
        // })
        this.m_buHuaInfoArr = [];
    }

    //出牌
    _onOutCard(outcard:IOperationResult) {
        this.handCardCtrlTs.outCard(outcard);
        this.outCardCtrlTs.outCard(outcard);
        this.aniCtrlTs.showBigOutCard(outcard);
        twslzmjComFunc.playCardAudio(outcard.opCard,outcard.userId);

        this.syncTingInfo([outcard.opCard]);

        //如果有碰杠操作
        this.opBtnTs.reset(2);

        //自己出牌了 取消牌的mask
        if(outcard.userId == kUserInfoData.getUserId()){
            EventDispatcher.dispatch(twslzmjEvent.CENCEL_HAND_CARD_MASK);
        }
        // if (outcard.handCard.opGroups.length && !this.slefisAi) {
        //     this.opBtnTs.showOpBtn(outcard.handCard.opGroups);
        // }
    }

    //摸牌
    onGrapCard(args: any) {
        let data: IGrabCard = args[0];
        this.timerClockTs.showTimer(data.seatId, ETIMEOUT_TYPE.PLAY_CARD);
        this.setRemainCard(0,data.remainCardNum);

        //不是花牌才摸起来
        if(twslzmjComFunc.checkIsHua(data.card)){
            console.error("摸起来一张花牌 会重新摸牌")
            return
        }
        this.handCardCtrlTs.grapCard(data);



        // //自己摸牌的时候 前面有花牌就要替换
        // if(data.userId ==  kUserInfoData.getUserId()){
        //     let param : IBuHuaZhaPai ={
        //         seatId: data.seatId,
        //         cards :[data.card],
        //     }
        //     this.handCardCtrlTs.onBuHua(param);
        // }
    }

    //自己退出房间
    onLoginOutSuccess(args: IPlayerLogout[]) {
        if (this.isTouchExit) {
            SceneManager.toHall();
        }
        //清除其他玩家
        this.gameHeadTs.cancelReady();
        this.gameHeadTs.resetOthter();
        this.setBtnTs.showBtn();

        this.isInRoom = false;
        this.isTouchExit = false;
    }

    onOperationResult(data:IOperationResult){
        //补花
        if(data.opCode == EtwslzmjOPCODE.OPE_HUA_GANG){
            this.handCardCtrlTs.onTagHua(data);
            this.huaCardCtrlTs.onBuHua(data);
            this.aniCtrlTs.playBuhuaAni(data);
        }else if(data.opCode == EtwslzmjOPCODE.OPE_OUT_CARD){
            this._onOutCard(data);
        }else if(data.opCode == EtwslzmjOPCODE.OPE_TING){
            // EventDispatcher.dispatch(twslzmjEvent.SHOW_HAND_CARD_MASK,null,true);
            this.layerCtrlTs.showTingTips(data);
        }else{
            //碰杠胡
            this.optCardCtrlTs.onOperation(data);
            this.handCardCtrlTs.onOperation(data);
            this.timerClockTs.showTimer(data.seatId, ETIMEOUT_TYPE.OPERATION);
            this.aniCtrlTs.playonOperation(data);
            this.syncTingInfo(data.opCards);
            twslzmjComFunc.playOperatorAudio(data.opCode,data.userId);

            //展示胡闪电动画
            if(data.opCode == EtwslzmjOPCODE.OPE_HU){
                let lastCard =  this.outCardCtrlTs.removeLastCard(data,0.8);
                this.aniCtrlTs.playani_pmz_fangpao(data.cardSeatId,lastCard.node);
            }else{
                this.outCardCtrlTs.removeLastCard(data);
            }
        }
    }

    //用户可以有的操作
    onOperation(args: any) {
        let data: IOperation = args[0];

        if(data.userId != kUserInfoData.getUserId()){
            console.error("onOperation:userId is not current user:",data.userId)
            return;
        }

        this.opBtnTs.reset();
        if (data.opGroups.length && !this.slefisAi) {
            this.opBtnTs.showOpBtn(data.opGroups);
        }

        if (data.tingInfos.length && !this.slefisAi) {
            this.handCardCtrlTs.myTingCard(data.tingInfos);
        }
    }

    //游戏结束
    async onGameOver(args: any) {
        console.log("游戏结束:",new Date().getTime())
        this.m_curGameType = EGAME_TYPE.OVER;
        this.m_buHuaInfoArr = [];
        let data: any = args[0];
        //如果没有奖马数据就直接结算
        this.reset(ERESET_TYPE.OVER);
        
        await Utils.delayWait(1000);
        this.setBtnTs.showBtn();
    }

    onHandCards(data: IHandCards){
        this.m_gameOverCardsData = data;
        this.handCardCtrlTs.showCard(data);
    }

    onSettleItem( data: ISettleItem){
        if(!data.isShowGameOver)
            return
        this.showResult(data,this.m_gameOverCardsData);
    }


    //用户托管
    onPlayerAi(args: any) {
        let pAi = args[0];
        this.layerCtrlTs.onPlayerAi(pAi);
        this.gameHeadTs.onPlayerAi(pAi);
        this.handCardCtrlTs.onPlayerAi(pAi);
        if (pAi.userId == kUserInfoData.getUserId()) {
            this.slefisAi = pAi.isAi;
        }
    }

    onReceiveChat(args:any){
        let data : ICHATTEXT = args[0];
        this.gameHeadTs.showChatText(data.uid,data.msg);
    }

    onReceiveFace(args:any){
        let data : ICHATEMOJ = args[0];
        this.gameHeadTs.showChatEmoj(data.uid,data.faceValue,data.vipType);
    }


    onBtn_click(event) {
        let name = event.target.name;

        console.log("onBtn_click__name:", name)

        let path1 = audioCfg.getAudioPath(audioCfg.effct.audio_button_click);
        kAudioMrg.playSound(path1);

        switch (name) {
            case 'btn_changeTable':
                this.changeRoom();
                break;
            case 'btn_setDesk':
                this.setDesk();
                break;
            case 'btn_exitRoom':
                this.eixtRoom();
                break;
            case 'btn_details':
                this.showDetails();
                break;
            case 'btn_tips':
                if(!this.m_TingInfo){
                    ToastManager.showToast("您暫未聽牌");
                    return
                }
                this.onShowTingLayer([this.m_TingInfo]);
                
                break;

            case 'btn_emoj':
            case 'btn_chat':
                 this.showChat();
                break;
            default:
                break;
        }
    }

    showChat() {
        PopupManager.showLayer(PrefabConstId.CHAT, {
            prefabId: PrefabConstId.CHAT,
            bundleName: PrefabConstInfo[PrefabConstId.CHAT][1],
            prefabPath: PrefabConstInfo[PrefabConstId.CHAT][2],
            parent: this.node,
            delaget: this,
        })
    }

    showDetails() {
        PopupManager.showLayer(twslzmjPrefabId.DETAILS, {
            prefabId: twslzmjPrefabId.DETAILS,
            bundleName: twslzmjPrefabInfo[twslzmjPrefabId.DETAILS][1],
            prefabPath: twslzmjPrefabInfo[twslzmjPrefabId.DETAILS][2],
            parent: this.node
        })
    }

    showResult(data: ISettleItem,handDatas:IHandCards) {
        if(this.m_sceneLaunchData.isMatch){
            this.matchUICtrl.showMatchResult(data);
            return
        }
        PopupManager.show(twslzmjPrefabId.RESULT, {
            prefabId: twslzmjPrefabId.RESULT,
            bundleName: twslzmjPrefabInfo[twslzmjPrefabId.RESULT][1],
            prefabPath: twslzmjPrefabInfo[twslzmjPrefabId.RESULT][2],
            data: data,
            handData: handDatas,
            callbackGoOn: this.setDesk.bind(this),
            callbackChange: this.changeRoom.bind(this),
        })
    }

    private onShowTingLayer(args: any) {
        PopupManager.showLayer(twslzmjPrefabId.TING, {
            prefabId: twslzmjPrefabId.TING,
            bundleName: twslzmjPrefabInfo[twslzmjPrefabId.TING][1],
            prefabPath: twslzmjPrefabInfo[twslzmjPrefabId.TING][2],
            data: args[0],
        })
    }

    protected onDestroy(): void {
        twslzmjGameData.releaseInstance();
        twslzmjDataInterface.getInstance().clearObserver(this);
        twslzmjDataInterface.releaseInstance();
        AudioMgr.getInstance().stopMusic();
        // kSocketManager.stopHeartBeat();
    }

    protected eixtRoom() {
        if (this.isInRoom) {
            this.isTouchExit = true;
            kHallDataInterface.exitRoom();
        } else {
            SceneManager.toHall();
        }
    }

    protected changeRoom() {
        this.reset();
        // this.setBtnTs.showBtn();
        this.sendEnterGame(true);
    }

    private setDesk() {
        //如果自己已经不在房间了  就要重新进入房间 自动坐下
        if (this.isInRoom) {
            if(this.checkMoney())
            kHallDataInterface.userReadyRequest();
        } else {
            this.isAutoSet = true;
            this.sendEnterGame();
        }
    }

    //设置听牌信息
    public setTingInfo( TingInfo:ITingInfo ){
        this.m_TingInfo = TingInfo;
    }


    private setDiZhu( dizhu:number ){
        this.node.getChildByPath('bg/lbl_dizhu').getComponent(Label).string = `底注：${dizhu}`;
    }


    private setRemainCard( lessNum:number , totalNum?:number ){
        if(totalNum !== undefined){
            this.m_cardCount = totalNum;
        }else{
            this.m_cardCount -= lessNum;
        }
        
        let str = "";
        if(this.m_cardCount>=0){
            str = `剩餘：${this.m_cardCount}`;
        }
        this.node.getChildByPath('bg/lbl_shengyu').getComponent(Label).string = str;
    }

    onBuHuaZhaPai( data : IBuHuaZhaPai ){
        //交换花牌数据
        this.handCardCtrlTs.exChangeHuaCard(data);
    }

    onQuanFeng( data:any ){
        let quanArr = ["0",'東','南','西','北']
        this.node.getChildByPath('bg/lbl_quanfeng').getComponent(Label).string = `${ quanArr[data.quan] + '圈' + quanArr[data.ju] + '局'}`
    }
    
    //客户端手动更新听牌信息
    public syncTingInfo(cards:number[]){
        if(!this.m_TingInfo)
            return

        let card = cards[0];
        let count = cards.length;
        for(let i=0; i<this.m_TingInfo.info.length; i++){
            let huInfo =this.m_TingInfo.info[i];
            if(huInfo.card == card){
                huInfo.remain -= count;
                if(huInfo.remain == 0){
                    this.m_TingInfo.info.splice(i,1);
                }
                break
            }
        }

        if(this.m_TingInfo.info.length == 0){
            this.m_TingInfo = null;
        }

    }

}
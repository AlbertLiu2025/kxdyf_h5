import { _decorator, Component, Node } from 'cc';
import { BaseScene } from 'common/base/BaseScene';
import { SceneManager } from 'common/base/SceneManager';
import { kHallDataInterface } from 'modules/hall/data/HallDataInterface';
import { gameHead } from './user/gameHead';
import { xgpghmjGameData } from './data/xgpghmjGameData';
import { xgpghmjPrefabId, xgpghmjPrefabInfo } from './config/xgpghmjPrefabConfig';
import { PopupManager } from 'common/base/PopupManager';
import { xgpghmjEvent } from './config/xgpghmjEvent';
import { HandCardCtrl } from './card/HandCardCtrl';
import { OutCardCtrl } from './card/OutCardCtrl';
import { OptCardCtrl } from './card/OptCardCtrl';
import { IDealCard, IHandCards, IOutCard, IPlayerLogout, IPlayerReady, IPlayerLogin, IUserLoginRoom, IPlayerInfo, IGrapCard, IGameOver, IGameStart, IOperation, IDoubleCards, ITingInfo, IGang, IUserReconnect, IHuInfo } from './config/xgpghmjProtoInterface';
import { kUserInfoData, UserInfoData } from 'common/data/UserData/UserInfoData';
import { setBtn } from './ctrl/setBtn';
import { opBtn } from './ctrl/opBtn';
import { xgpghmjTimerClock } from './view/xgpghmjTimerClock';
import { audioCfg, ETIMEOUT_TYPE, ICHATEMOJ, ICHATTEXT } from './config/xgpghmjConst';
import { aniCtrl } from './ctrl/aniCtrl';
import { layerCtrl } from './ctrl/layerCtrl';
import { EXGPGHMJOPCODE } from './config/xgpghmjOpcode';
import { DialogManager, DialogStyle } from 'common/manager/DialogManager';
import { xgpghmjDataInterface } from './data/xgpghmjDataInterface';
import { ToastView } from 'common/manager/ToastView';
import { ToastManager } from 'common/manager/ToastManager';
import { Utils } from 'framework/utils/Utils';
import { gameSizeRefresh } from './ctrl/gameSizeRefresh';
import { Vec3 } from 'cc';
import { AudioMgr, kAudioMrg } from 'common/base/audioManager';
import xgpghmjComFunc from './ctrl/xgpghmjComFunc';
import { Label } from 'cc';
import { PrefabConstId, PrefabConstInfo } from 'common/consts/PrefabConst';
import { LogicEvent } from 'common/event/LogicEvent';
import { xgsszmjPrefabId, xgsszmjPrefabInfo } from '../../xgsszmj/script/config/xgsszmjPrefabConfig';
import { js } from 'cc';
import { G_GameInfo, EGAME_NAME } from 'common/config/AppConst';
const { ccclass, property } = _decorator;


enum ERESET_TYPE{
    ALL,
    START,
    OVER,
}

@ccclass('xgpghmjScene')
export class xgpghmjScene extends BaseScene {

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

    @property(opBtn)
    opBtnTs: opBtn = null;

    @property(aniCtrl)
    aniCtrlTs: aniCtrl = null;

    @property(layerCtrl)
    layerCtrlTs: layerCtrl = null;

    @property(xgpghmjTimerClock)
    timerClockTs: xgpghmjTimerClock = null;

    private isTouchExit: boolean = false; //是否主动点击退出房间
    private isInRoom: boolean = false;//是否在房间内
    private isAutoSet: boolean = false; //是否自己坐下
    private slefisAi: number = 0;//自己是否托管中

    private jiangmaData: IDoubleCards = null;//奖马数量
    private m_gameOverData: IGameOver = null;//游戏结束数据
    private m_dealCardData:IDealCard = null;
    private m_TingInfo:ITingInfo = null;
    private m_cardCount:number = 0;

    protected onLoad(): void {
        xgpghmjGameData.getInstance().resetData();
        xgpghmjDataInterface.getInstance();
        this.reset();

        window['mahjong_region'] = window['xgpghmj'].mahjong_region;
        window['mahjong_common'] = window['xgpghmj'].mahjong_common;
        window['mahjong'] = window['xgpghmj'].mahjong;

    }

    initEvents() {
        this._eventFuncMap = Object.create(null);
        this._eventFuncMap[xgpghmjEvent.LOGIN_ROOM_SUS] = [this.onRoomLoginSuccess, this];
        this._eventFuncMap[xgpghmjEvent.USER_READY] = [this.onPlayerReady, this];
        this._eventFuncMap[xgpghmjEvent.USER_JOIN] = [this.onPlayerLogin, this];
        this._eventFuncMap[xgpghmjEvent.USER_LOGOUT] = [this.onPlayerLogout, this];
        this._eventFuncMap[xgpghmjEvent.DEAL_CARD] = [this.onDealCard, this];
        this._eventFuncMap[xgpghmjEvent.OUT_CARD] = [this.onOutCard, this];
        this._eventFuncMap[xgpghmjEvent.GRAP_CARD] = [this.onGrapCard, this];
        this._eventFuncMap[xgpghmjEvent.OUT_ROOM_SUS] = [this.onLoginOutSuccess, this];
        this._eventFuncMap[xgpghmjEvent.OPERATION] = [this.onOperation, this];
        this._eventFuncMap[xgpghmjEvent.GAME_OVER] = [this.onGameOver, this];
        this._eventFuncMap[xgpghmjEvent.PLYAER_AI] = [this.onPlayerAi, this];
        this._eventFuncMap[xgpghmjEvent.GAME_START] = [this.onGameStart, this];
        this._eventFuncMap[xgpghmjEvent.BANKERACTION] = [this.onBankerAction, this];
        this._eventFuncMap[xgpghmjEvent.JIANGMA_CARDS] = [this.onRecvDoubleCards, this];
        this._eventFuncMap[xgpghmjEvent.JIANGMA_LIMIT] = [this.onJiangmalimit, this];
        this._eventFuncMap[xgpghmjEvent.SHOW_TING_LAYER] = [this.onShowTingLayer, this];
        this._eventFuncMap[xgpghmjEvent.RECONNECT] = [this.onReconnect, this];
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
        xgpghmjGameData.getInstance().setCurOperator(-1);

        if(type == ERESET_TYPE.OVER){
            this.gameHeadTs.cancelAllState();
        }else{
            this.outCardCtrlTs.reset();
            this.optCardCtrlTs.reset();
            this.handCardCtrlTs.reset();
        }

        let path = audioCfg.getAudioPath(audioCfg.bgm,0,true);

        console.log("__path:",path)
        kAudioMrg.playMusic(path);

    }

    testProto() {

        // let data:IGang = {
        //     seatId: 1,
        //     userId: 0,
        //     opCode: 0,
        //     cardSeatId: 0,
        //     cardUserId: 0,
        //     gangMoney: [
        //         0,2000,2000,2000,
        //     ]
        // }
        // EventDispatcher.dispatch(xgpghmjEvent.PIAO_GANG,data)

        // let timeinfo = mahjong_common.TimerInfo.create();
        // timeinfo.timerId = 1;
        // timeinfo.timeout = 2;


        // let players = mahjong_common.PlayerInfo.create();
        // players.seatId = 1;
        // players.userId = 6500;
        // players.isReady = 1;


        // let roominfo =  mahjong.UserLoginRoom.create();
        // roominfo.di = 2000;
        // roominfo.tai = 10;
        // roominfo.getOutCountdown = 180;
        // roominfo.myMoney = 20000;
        // roominfo.mySeatId = 1;
        // roominfo.room_level = 12;
        // roominfo.players = [players];
        // roominfo.timerInfoList = [
        //     timeinfo,timeinfo,timeinfo
        // ]

        // let msgBytes:Uint8Array = mahjong.UserLoginRoom.encode(roominfo).finish();

        // let decodeType :mahjong.UserLoginRoom = mahjong.UserLoginRoom.decode(msgBytes);

        // console.log("pbpbpbpbpbpbpbpb:",pb)

        // //测试创建手牌
        // let data = {
        //     cards : [18,18,9,50,41,51,33,5,18,65,3,23,49,66],
        //     cardsCount:[14,13,13,13]
        // }

        // this.onDealCard([data]);
        // this.handCardCtrlTs.dealCard(this.m_dealCardData);

        // let info:ITingInfo = {
        //     card: 18,
        //     info: [
        //         {
        //             card: 0x11,
        //             remain: 3,
        //         },
        //         {
        //             card: 0x12,
        //             remain: 2,
        //         }
        //     ]
        // }

        // let info1:ITingInfo = {
        //     card: 3,
        //     info: [
        //         {
        //             card: 0x22,
        //             remain: 4,
        //         },
        //         {
        //             card: 0x23,
        //             remain: 2,
        //         }
        //     ]
        // }


        // let tingInfos:ITingInfo[] = [
        //     info,info1
        // ];
        // this.handCardCtrlTs.myTingCard(tingInfos);


        // //测试创建出牌
        // let outCard:IOutCard = {
        //     seatId:0,
        //     card:66,
        //     userId:6547,
        //     opGroups:[
        //         {
        //             opCode: 1,
        //         },
        //         {
        //             opCode: 3001,
        //             cardsList:[
        //                 {cards:[4,4,4,4]}
        //             ]
        //         },
        //     ]
        // }

        // this.opBtnTs.showOpBtn(outCard.opGroups);

        // this.scheduleOnce(()=>{
        //     this.onOutCard([outCard],1)
        // },5)


        // for(let i=0; i<4;i++){
        //    for (let j = 0; j<15; j++){
        //         this.onOutCard([outCard],i)
        //     }
        // }

        // let op = {
        //     opCode:EXGPGHMJOPCODE.OPE_PENG,
        //     seatId:1,
        //     opCard:18,
        //     opCards:[18,18,18]
        // }

        // let op1 = {
        //     opCode:EXGPGHMJOPCODE.OPE_GANG,
        //     seatId:1,
        //     opCard:0x13,
        //     opCards:[0x13,0x13,0x13,0x13]
        // }

        // let op2 = {
        //     opCode:EXGPGHMJOPCODE.OPE_AN_GANG,
        //     seatId:2,
        //     opCard:0x14,
        //     opCards:[0x14,0x14,0x14,0x14]
        // }

        // let op3= {
        //     opCode:EXGPGHMJOPCODE.OPE_BU_GANG,
        //     seatId:1,
        //     opCard:18,
        //     opCards:[]
        // }

        // for(let i = 0 ; i< 4 ; i++){
        //     this.optCardCtrlTs.onOperation(op1,i);
        //     this.optCardCtrlTs.onOperation(op2,i);
        // }


        //测试碰牌
        // this.onOperation([op])
        // this.onOperation([op3])

        // let player:IPlayerInfo = {
        //     seatId: 0,
        //     userId: 0,
        //     isReady: 0,
        //     isAi: 0,
        //     tingOpcode: 0,
        //     tryTingOpcode: 0,
        //     isOnline: 0,
        //     userInfo: '',
        //     money: 0,
        //     cardCount: 0,
        //     handCards: [3,4,5,6,7,8,36,36,36,37,38],
        //     groups: [
        //         {
        //             opCode: 2001,
        //             cards: [35,35,35,35]
        //         },
        //         ],
        //     outCards: [],
        //     settle: {
        //         fan: 0,
        //         bei: 0,
        //         bWin: 0,
        //         fanInfo: [],
        //         turnExp: 0,
        //         winMoney: 2000,
        //         turnMoney: 0,
        //         moneyItemList: [],
        //         isBroked: 0,
        //         isLessWin: 0
        //     },
        //     exp: 0,
        //     status: 0,
        //     totalFan: 0,
        //     totalBei: 0,
        //     outLaizi: 0,
        //     hadLaizi: 0
        // }

        // let gameoverData:IGameOver = {
        //     players: [player,player,player,player],
        //     endType: 0,
        //     paoSeatId: 0,
        //     allSettles: undefined
        // }
        // this.showResult(gameoverData);


        // let jiangmac:IDoubleCards = {
        //     banker: 2,
        //     doubleCards: [9,33,21,19,6,7],
        //     winners: [2],
        //     zhongmaCards: [9,33,21],
        //     nBlood: 0
        // }
        // this.showJiangmaAction(jiangmac,()=>{

        // });

        // let dd :IGameStart = {
        //     bankSeatId: 0,
        //     dice1: 2,
        //     dice2: 4,
        //     cardCount: 0,
        //     dice3: 5,
        //     dice4: 0,
        //     moneys: 0,
        //     dices: 0
        // }
        // let zhuangNode = this.gameHeadTs.getBankZhuangNode(dd.bankSeatId);
        // this.aniCtrlTs.playGameStart(dd,zhuangNode);

        // let defaultIcon = Utils.getDefaultHeadUrl(2);
        // Utils.loadHeadUrl(this.node.getChildByName('Sprite').getComponent(Sprite),"",defaultIcon)
    }

    start() {
        this.sendEnterGame();

        this.scheduleOnce(()=>{
            this.testProto();
        })
    }


    sendEnterGame( isReconnect:boolean = false){
        if(this.checkMoney()){
            kHallDataInterface.enterGame(isReconnect,G_GameInfo[EGAME_NAME.XGPGHMJ].gameid,12);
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
    OnSceneLaunched(data) {
        super.OnSceneLaunched(data);
        console.log("xgpghmjScenexgpghmjScene:", data)
    }

    private onReconnect(args: any) {
        this.isInRoom = true;
        let data: IUserReconnect = args[0];
        this.reset();
        this.setDiZhu(data.roomInfo.di);
        this.setRemainCard(0,data.roomInfo.remainCardCount);

        //处理房间信息
        xgpghmjGameData.getInstance().setGameTime(data.roomInfo.timerInfoList);

        //加入玩家包括自己
        xgpghmjGameData.getInstance().saveMySeat(data.mySeatId);
        if (data.players.length) {
            data.players.forEach((player: IPlayerInfo) => {
                xgpghmjGameData.getInstance().saveUserInfo(player.seatId, JSON.parse(player.userInfo),player.userId)
                let cid = xgpghmjGameData.getInstance().getClientSeatId(player.seatId);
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
            })
        }

        //设置庄家
        this.gameHeadTs.setZhuang([data.roomInfo.bankSeatId]);
        this.timerClockTs.initTimerClock(data.roomInfo.bankSeatId);

        if (data.opGroups.length && !this.slefisAi) {
            this.opBtnTs.showOpBtn(data.opGroups);
        }
        if (data.tingInfos.length && !this.slefisAi) {
            this.handCardCtrlTs.myTingCard(data.tingInfos);
        }

        
    }


    //登录房间成功
    onRoomLoginSuccess(args: any) {
        let data: IUserLoginRoom = args[0];
        this.isInRoom = true;
        this.setBtnTs.showBtn();
        this.setDiZhu(data.di);
        this.setRemainCard(0,-1);
        //是否自动准备 
        if (this.isAutoSet) {
            this.isAutoSet = false;
            kHallDataInterface.userReadyRequest();
        }
        xgpghmjGameData.getInstance().saveMySeat(data.mySeatId);
        let myUserInfo: IPlayerLogin = {
            mid: kUserInfoData.getUserId(),
            seatId: data.mySeatId,
            userInfo:{
                nickName:kUserInfoData.getNickname(),
                avatar_s:kUserInfoData.getAvatar_s(),
                money:kUserInfoData.getMoney(),
            }
        }
        xgpghmjGameData.getInstance().saveUserInfo(data.mySeatId, myUserInfo.userInfo,myUserInfo.mid)
        //加入自己的头像
        this.gameHeadTs.userJoin(0);
        //加入其他玩家
        if (data.players.length) {
            data.players.forEach((player: IPlayerInfo) => {
                xgpghmjGameData.getInstance().saveUserInfo(player.seatId, JSON.parse(player.userInfo),player.userId)
                let cid = xgpghmjGameData.getInstance().getClientSeatId(player.seatId);
                this.gameHeadTs.userJoin(cid, player);
            })
        }

        //设置游戏时间
        xgpghmjGameData.getInstance().setGameTime(data.timerInfoList);
    }

    //用户坐下
    onPlayerReady(args: IPlayerReady[]) {
        let data :IPlayerReady = args[0];
        this.gameHeadTs.userReady(data);
        if(data.userId == kUserInfoData.getUserId())
            this.setRemainCard(0,-1);
    }

    //用户进入
    onPlayerLogin(args: IPlayerLogin[]) {
        // for(let i = 0; i<data.length; ++i){
        let user = args[0];
        xgpghmjGameData.getInstance().saveUserInfo(user.seatId, user.userInfo,user.mid);
        let clientID = xgpghmjGameData.getInstance().getClientSeatId(user.seatId);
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
    onBankerAction(args: any) {
        let data: IGrapCard = args[0];
        this.timerClockTs.showTimer(data.seatId, ETIMEOUT_TYPE.WAITING_USER_OUT_CARD);
        if (data.opGroups.length && !this.slefisAi) {
            this.opBtnTs.showOpBtn(data.opGroups);
        }

        if (data.tingInfos.length && !this.slefisAi) {
            this.handCardCtrlTs.myTingCard(data.tingInfos);
        }
    }

    //游戏开始
    onGameStart(args: any) {
        let data: IGameStart = args[0];
        this.reset(ERESET_TYPE.START);
        this.gameHeadTs.cancelReady();
        this.timerClockTs.initTimerClock(data.bankSeatId);
        let zhuangNode = this.gameHeadTs.getBankZhuangNode(data.bankSeatId);
        this.aniCtrlTs.playGameStart(data, zhuangNode,async ()=>{
            this.handCardCtrlTs.dealCard(this.m_dealCardData);
            this.m_dealCardData = null;
            await Utils.delayWait(1550);
            this.setRemainCard(0,data.cardCount - (13*4+1));
        });

        kAudioMrg.playSound( audioCfg.getAudioPath(audioCfg.effct.audio_gamestart) )
    }

    onRecvDoubleCards(args: any) {
        this.jiangmaData = args[0];
    }

    onJiangmalimit(args: any) {
        //this.jiangmaLimit = args[0].limit;
    }



    //开局发牌
    onDealCard(args: any) {
        this.m_dealCardData = args[0];
    }

    //出牌
    onOutCard(args: IOutCard[], cid?: number) {
        let outcard: IOutCard = args[0];
        this.handCardCtrlTs.outCard(outcard, cid);
        this.outCardCtrlTs.outCard(outcard, cid);
        this.aniCtrlTs.showBigOutCard(outcard);
        xgpghmjComFunc.playCardAudio(outcard.card,outcard.userId);

        this.syncTingInfo([outcard.card]);

        //如果有碰杠操作
        this.opBtnTs.reset(2);
        if (outcard.opGroups.length && !this.slefisAi) {
            this.opBtnTs.showOpBtn(outcard.opGroups);
        }
    }

    //摸牌
    onGrapCard(args: any) {
        let card: IGrapCard = args[0];
        this.timerClockTs.showTimer(card.seatId, ETIMEOUT_TYPE.WAITING_USER_OUT_CARD);
        this.setRemainCard(1);
        this.handCardCtrlTs.grapCard(card);
        if (card.opGroups.length && !this.slefisAi) {
            this.opBtnTs.showOpBtn(card.opGroups);
        }

        if (card.tingInfos.length && !this.slefisAi) {
            this.handCardCtrlTs.myTingCard(card.tingInfos);
        }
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

    //用户操作
    onOperation(args: any) {
        let data: IOperation = args[0];
        this.optCardCtrlTs.onOperation(data);
        this.handCardCtrlTs.onOperation(data);
        this.timerClockTs.showTimer(data.seatId, ETIMEOUT_TYPE.WAITING_USER_OPERATION);
        this.aniCtrlTs.playonOperation(data);
        this.syncTingInfo(data.opCards);
        xgpghmjComFunc.playOperatorAudio(data.opCode,data.userId);

        this.opBtnTs.reset();
        if (data.opGroups.length && !this.slefisAi) {
            this.opBtnTs.showOpBtn(data.opGroups);
        }

        //展示胡闪电动画
        if(data.opCode == EXGPGHMJOPCODE.OPE_HU){
            let lastCard =  this.outCardCtrlTs.removeLastCard(data,0.8);
            this.aniCtrlTs.playani_pmz_fangpao(data.cardSeatId,lastCard.node);
        }else{
            this.outCardCtrlTs.removeLastCard(data);
        }

        if (data.tingInfos.length && data.opCode != EXGPGHMJOPCODE.OPE_HU && data.opCode != EXGPGHMJOPCODE.OPE_ZI_MO && !this.slefisAi) {
            this.handCardCtrlTs.myTingCard(data.tingInfos);
        }
    }

    //游戏结束
    async onGameOver(args: any) {
        let data: IGameOver = args[0];
        this.m_gameOverData = data;
        console.log("游戏结束:",JSON.stringify(data))
        //如果没有奖马数据就直接结算
        this.reset(ERESET_TYPE.OVER);
        await this.handCardCtrlTs.showCard(data);
        if (!this.jiangmaData) {
            await Utils.delayWait(2500);
        } else {
            await Utils.delayWait(1500);
            await this.waitJiangma();
        }
        this.jiangmaData = null;
        this.showResult(this.m_gameOverData);
        await Utils.delayWait(1000);
        this.setBtnTs.showBtn();
    }

    private waitJiangma(){
        return new Promise<void>((resolve) => {
            this.showJiangmaAction(this.jiangmaData, () => {
                resolve();
            })
		});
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
        PopupManager.showLayer(xgpghmjPrefabId.DETAILS, {
            prefabId: xgpghmjPrefabId.DETAILS,
            bundleName: xgpghmjPrefabInfo[xgpghmjPrefabId.DETAILS][1],
            prefabPath: xgpghmjPrefabInfo[xgpghmjPrefabId.DETAILS][2],
            parent: this.node
        })
    }

    showResult(data: IGameOver) {
        PopupManager.show(xgpghmjPrefabId.RESULT, {
            prefabId: xgpghmjPrefabId.RESULT,
            bundleName: xgpghmjPrefabInfo[xgpghmjPrefabId.RESULT][1],
            prefabPath: xgpghmjPrefabInfo[xgpghmjPrefabId.RESULT][2],
            data: data,
            callbackGoOn: this.setDesk.bind(this),
            callbackChange: this.changeRoom.bind(this),
        })
    }

    showJiangmaAction(data: IDoubleCards, callback: Function) {
        PopupManager.show(xgpghmjPrefabId.JIANGMA, {
            prefabId: xgpghmjPrefabId.JIANGMA,
            bundleName: xgpghmjPrefabInfo[xgpghmjPrefabId.JIANGMA][1],
            prefabPath: xgpghmjPrefabInfo[xgpghmjPrefabId.JIANGMA][2],
            data: data,
            endCallback: callback
        })
    }
    
    private onShowTingLayer(args: any) {
        PopupManager.showLayer(xgpghmjPrefabId.TING, {
            prefabId: xgpghmjPrefabId.TING,
            bundleName: xgpghmjPrefabInfo[xgpghmjPrefabId.TING][1],
            prefabPath: xgpghmjPrefabInfo[xgpghmjPrefabId.TING][2],
            data: args[0],
        })
    }

    protected onDestroy(): void {
        xgpghmjGameData.releaseInstance();
        xgpghmjDataInterface.releaseInstance();
        AudioMgr.getInstance().stopMusic();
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

    //设置听牌信息
    public setTingInfo( TingInfo:ITingInfo ){
        this.m_TingInfo = TingInfo;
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
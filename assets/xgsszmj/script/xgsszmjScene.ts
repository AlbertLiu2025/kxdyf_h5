import { _decorator, Component, Node } from 'cc';
import { BaseScene } from 'common/base/BaseScene';
import { ISceneLaunchedData, SceneManager } from 'common/base/SceneManager';
import { kHallDataInterface } from 'modules/hall/data/HallDataInterface';
import { gameHead } from './user/gameHead';
import { xgsszmjGameData } from './data/xgsszmjGameData';
import { xgsszmjPrefabId, xgsszmjPrefabInfo } from './config/xgsszmjPrefabConfig';
import { PopupManager } from 'common/base/PopupManager';
import { xgsszmjEvent } from './config/xgsszmjEvent';
import { HandCardCtrl } from './card/HandCardCtrl';
import { OutCardCtrl } from './card/OutCardCtrl';
import { OptCardCtrl } from './card/OptCardCtrl';
import { IDealCard, IHandCards, IOutCard, IPlayerLogout, IPlayerReady, IPlayerLogin, IUserLoginRoom, IPlayerInfo, IGrapCard, IGameOver, IGameStart, IOperation, IDoubleCards, ITingInfo, IGang, IUserReconnect, IHuInfo, IBuHua, IChiPengGangGroup } from './config/xgsszmjProtoInterface';
import { kUserInfoData, UserInfoData } from 'common/data/UserData/UserInfoData';
import { setBtn } from './ctrl/setBtn';
import { opBtn } from './ctrl/opBtn';
import { xgsszmjTimerClock } from './view/xgsszmjTimerClock';
import { audioCfg, ETIMEOUT_TYPE, fanTypeConfig, ICHATEMOJ, ICHATTEXT } from './config/xgsszmjConst';
import { aniCtrl } from './ctrl/aniCtrl';
import { layerCtrl } from './ctrl/layerCtrl';
import { ExgsszmjOPCODE } from './config/xgsszmjOpcode';
import { DialogManager, DialogStyle } from 'common/manager/DialogManager';
import { xgsszmjDataInterface } from './data/xgsszmjDataInterface';
import { ToastView } from 'common/manager/ToastView';
import { ToastManager } from 'common/manager/ToastManager';
import { Utils } from 'framework/utils/Utils';
import { gameSizeRefresh } from './ctrl/gameSizeRefresh';
import { Vec3 } from 'cc';
import { AudioMgr, kAudioMrg } from 'common/base/audioManager';
import { t } from '../../../extensions/i18n/assets/LanguageData';
import xgsszmjComFunc from './ctrl/xgsszmjComFunc';
import { HuaCardCtrl } from './card/HuaCardCtrl';
import { threadId } from 'worker_threads';
import { Label } from 'cc';
import { PrefabConstId, PrefabConstInfo } from 'common/consts/PrefabConst';
import { LogicEvent } from 'common/event/LogicEvent';
import { kSocketManager } from 'framework/net/socket/SocketManager';
import { matchUI } from '../match/matchUI';
import { kMatchDataInterface } from '../../game_main/match/script/data/matchDataInterface';
import { G_GameInfo, EGAME_NAME } from 'common/config/AppConst';
import { PopupId } from 'common/data/config/PopupConfig';
import { roomUiButton } from './item/roomUiButton';
const { ccclass, property } = _decorator;

// import * as pb from "xgsszmjpb.js"

enum ERESET_TYPE {
    ALL,
    START,
    OVER,
}

enum EGAME_TYPE {
    NULL,
    START,
    OVER,
}

@ccclass('xgsszmjScene')
export class xgsszmjScene extends BaseScene {

    @property(roomUiButton)
    roomuiBtnTs: roomUiButton = null;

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

    @property(xgsszmjTimerClock)
    timerClockTs: xgsszmjTimerClock = null;

    private m_curGameType: EGAME_TYPE = EGAME_TYPE.NULL;

    private isTouchExit: boolean = false; //是否主动点击退出房间
    private isInRoom: boolean = false;//是否在房间内
    private isAutoSet: boolean = false; //是否自己坐下
    private slefisAi: number = 0;//自己是否托管中

    private jiangmaData: IDoubleCards = null;//奖马数量
    private m_gameOverData: IGameOver = null;//游戏结束数据
    private m_dealCardData: IDealCard = null;
    private m_TingInfo: ITingInfo = null;
    private m_buHuaInfoArr: IBuHua[] = [];
    private m_cardCount: number = 0;

    private matchUICtrl: matchUI;

    protected onLoad(): void {
        xgsszmjGameData.getInstance().resetData();
        xgsszmjDataInterface.getInstance().setObserver(this);
        this.reset();
        window['mahjong_region'] = window['xgsszmj'].mahjong_region;
        window['mahjong_common'] = window['xgsszmj'].mahjong_common;
        window['mahjong'] = window['xgsszmj'].mahjong;

        console.log("xgsszmj--onload--")
    }

    initEvents() {
        this._eventFuncMap = Object.create(null);
        this._eventFuncMap[xgsszmjEvent.LOGIN_ROOM_SUS] = [this.onRoomLoginSuccess, this];
        this._eventFuncMap[xgsszmjEvent.USER_READY] = [this.onPlayerReady, this];
        this._eventFuncMap[xgsszmjEvent.USER_JOIN] = [this.onPlayerLogin, this];
        this._eventFuncMap[xgsszmjEvent.USER_LOGOUT] = [this.onPlayerLogout, this];
        this._eventFuncMap[xgsszmjEvent.DEAL_CARD] = [this.onDealCard, this];
        this._eventFuncMap[xgsszmjEvent.OUT_CARD] = [this.onOutCard, this];
        this._eventFuncMap[xgsszmjEvent.GRAP_CARD] = [this.onGrapCard, this];
        this._eventFuncMap[xgsszmjEvent.OUT_ROOM_SUS] = [this.onLoginOutSuccess, this];
        this._eventFuncMap[xgsszmjEvent.OPERATION] = [this.onOperation, this];
        this._eventFuncMap[xgsszmjEvent.GAME_OVER] = [this.onGameOver, this];
        this._eventFuncMap[xgsszmjEvent.PLYAER_AI] = [this.onPlayerAi, this];
        this._eventFuncMap[xgsszmjEvent.GAME_START] = [this.onGameStart, this];
        this._eventFuncMap[xgsszmjEvent.BANKERACTION] = [this.onBankerAction, this];
        this._eventFuncMap[xgsszmjEvent.JIANGMA_CARDS] = [this.onRecvDoubleCards, this];
        this._eventFuncMap[xgsszmjEvent.JIANGMA_LIMIT] = [this.onJiangmalimit, this];
        this._eventFuncMap[xgsszmjEvent.SHOW_TING_LAYER] = [this.onShowTingLayer, this];
        this._eventFuncMap[xgsszmjEvent.RECONNECT] = [this.onReconnect, this];
        this._eventFuncMap[LogicEvent.CHAT_RECEIVE] = [this.onReceiveChat, this];
        this._eventFuncMap[LogicEvent.FACE_RECEIVE] = [this.onReceiveFace, this];
    }

    reset(type: ERESET_TYPE = ERESET_TYPE.ALL) {
        console.log("game_reset:", type)
        this.slefisAi = 0;
        this.opBtnTs.reset();
        this.timerClockTs.reset();
        this.layerCtrlTs.reset();
        this.roomuiBtnTs.reset();
        this.m_TingInfo = null;
        xgsszmjGameData.getInstance().setCurOperator(-1);

        if (type == ERESET_TYPE.OVER) {
            this.gameHeadTs.cancelAllState();
        } else {
            this.outCardCtrlTs.reset();
            this.optCardCtrlTs.reset();
            this.handCardCtrlTs.reset();
            this.huaCardCtrlTs.reset();
        }

        let path = audioCfg.getAudioPath(audioCfg.bgm, 0, true);

        console.log("__path:", path)
        kAudioMrg.playMusic(path);

    }

    showSetBtn() {
        if (this.m_sceneLaunchData.isMatch)
            return;
        this.roomuiBtnTs.showSetBtn();
    }

    start() {
        this.test();
    }

    test(){
                // this.scheduleOnce(()=>{
        //     this.testProto();
        // })

        // //测试补花
        // for (let i = 0; i < 4; i++) {
        //     let ibuhua: IBuHua = {
        //         seatId: i,
        //         huaCards: [],
        //         newCards: [],
        //         newHuaCards: [0x51, 0x52, 0x53, 0x54, 0x55, 0x56, 0x57, 0x58],
        //     }
        //     this.huaCardCtrlTs.onBuHua(ibuhua,i);
        // }

        // //测试创建手牌
        // let dealCard : IDealCard = {
        //     cards : [18,18,9,50,41,51,33,5,18,65],
        //     cardsCount:[10,0,0,0]
        // }
        // this.handCardCtrlTs.dealCard(dealCard);


        // // //测试创建出牌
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

        // for(let i=0; i<4;i++){
        //    for (let j = 0; j<24; j++){
        //         this.outCardCtrlTs.createOutCard(0,outCard.card,true, i);
        //     }
        // }

        // let op = {
        //     opCode:ExgsszmjOPCODE.OPE_PENG,
        //     seatId:1,
        //     opCard:18,
        //     opCards:[18,18,18]
        // }

        // let op1 = {
        //     opCode:ExgsszmjOPCODE.OPE_GANG,
        //     seatId:1,
        //     opCard:0x13,
        //     opCards:[0x13,0x13,0x13,0x13]
        // }

        // let op2 = {
        //     opCode:ExgsszmjOPCODE.OPE_AN_GANG,
        //     seatId:2,
        //     opCard:0x14,
        //     opCards:[0x14,0x14,0x14,0x14]
        // }

        // let op3= {
        //     opCode:ExgsszmjOPCODE.OPE_BU_GANG,
        //     seatId:1,
        //     opCard:18,
        //     opCards:[]
        // }

        // let op4 = {
        //     opCode:ExgsszmjOPCODE.OPE_LEFT_CHI,
        //     seatId:1,
        //     opCard:18,
        //     opCards:[19,20,21]
        // }

        // for(let i = 0 ; i< 4 ; i++){
        //     this.optCardCtrlTs.onOperation(op,i)
        //     this.optCardCtrlTs.onOperation(op1,i);
        //     this.optCardCtrlTs.onOperation(op2,i);
        //     this.optCardCtrlTs.onOperation(op4,i);
        // }

        // let group  :IChiPengGangGroup = {
        //     opCode: 2001,
        //     cards: [18,18,18]
        // }

        // let player : IPlayerInfo = {
        //     seatId: 0,
        //     userId: 0,
        //     isReady: 0,
        //     isAi: 0,
        //     tingOpcode: 0,
        //     tryTingOpcode: 0,
        //     isOnline: 0,
        //     userInfo: '',
        //     money: 0,
        //     cardCount: 10,
        //     handCards: [18,18,9,50,41,51,33,5,18,65],
        //     groups: [group],
        //     outCards: [],
        //     settle: undefined,
        //     exp: 0,
        //     status: 0,
        //     totalFan: 0,
        //     totalBei: 0,
        //     isBaoPai: 0,
        //     isExit: 0
        // }
        // this.handCardCtrlTs.syncPlayerHandCard(player,0);
        // this.optCardCtrlTs.syncOperation(player,0);

    }


    sendEnterGame(isReconnect: boolean = false) {
        if (this.checkMoney()) {
            kHallDataInterface.enterGame(isReconnect, G_GameInfo[EGAME_NAME.XGSSZMJ].gameid);
            this.scheduleOnce(() => {
                if (!this.isInRoom) {
                    DialogManager.reset().setStyle(DialogStyle.ONE_BUTTON).setCloseBtnShow(true).setOKCallBack(() => {
                        SceneManager.toHall();
                    }).setMessage('匹配房间失败~').showAlert()
                }
            }, 5)
        }
    }

    checkMoney() {
        if (kUserInfoData.getMoney() < 3000) {
            DialogManager.reset().setStyle(DialogStyle.ONE_BUTTON).setCloseBtnShow(true).setOKCallBack(() => {
                SceneManager.toHall();
            }).setMessage('您似乎钱不够呢~').showAlert()
            return
        }
        return true
    }

    //场景切换传参
    OnSceneLaunched(args: any) {
        let data: ISceneLaunchedData = args[0];
        super.OnSceneLaunched(data);
        console.log("xgsszmj--OnSceneLaunched--:", data)
        if (data.isMatch) {
            // this.matchUICtrl = this.node.getChildByName('matchUI').getComponent(matchUI);
            // this.matchUICtrl.initCom();
            if (data.roomId)
                kHallDataInterface.loginGame(data.roomId);
            if (data.matchId) {
                kMatchDataInterface.enrollMatch(data.matchId);
                // kMatchDataInterface.requestMatchBasicInfo(data.matchId);.
                // kMatchDataInterface.requestContinueMatchInfo();
            }

            PopupManager.showLayer(PopupId.MATCH_PROCESS_INFO, {
                prefabId: PopupId.MATCH_PROCESS_INFO,
                bundleName: 'resources',
                prefabPath: "prefab/match/matchProcessInfo",
                parent: this.node,
            });
            // this.node.getChildByPath("n_uiBtn/n_bottomBtn/btn_chat").active = false;
            // this.node.getChildByPath("n_uiBtn/n_bottomBtn/btn_emoj").active = false;
        } else {
            this.sendEnterGame();
        }
    }

    private onReconnect(args: any) {
        this.isInRoom = true;
        let data: IUserReconnect = args[0];
        this.reset();
        this.setDiZhu(data.roomInfo.di);
        this.setRemainCard(0, data.roomInfo.remainCardCount);

        //处理房间信息
        xgsszmjGameData.getInstance().setGameTime(data.roomInfo.timerInfoList);

        //加入玩家包括自己
        xgsszmjGameData.getInstance().saveMySeat(data.mySeatId);
        xgsszmjComFunc.tagLastHua(data.players);
        if (data.players.length) {
            data.players.forEach((player: IPlayerInfo) => {
                xgsszmjGameData.getInstance().saveUserInfo(player.seatId, JSON.parse(player.userInfo), player.userId)
                let cid = xgsszmjGameData.getInstance().getClientSeatId(player.seatId);
                this.gameHeadTs.userJoin(cid, player);
                //已经开局了 不需要把准备状态显示出来
                this.gameHeadTs.cancelReady();

                //AI处理
                let pAi = {
                    userId: player.userId,
                    isAi: player.isAi,
                    isMatch: this.m_sceneLaunchData.isMatch,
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
                this.optCardCtrlTs.syncOperation(player);

                this.huaCardCtrlTs.syncHuaCard(player);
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
        this.showSetBtn();
        this.setDiZhu(data.di);
        this.setRemainCard(0, -1);
        //是否自动准备 
        if (this.isAutoSet) {
            this.isAutoSet = false;
            kHallDataInterface.userReadyRequest();
        }
        xgsszmjGameData.getInstance().saveMySeat(data.mySeatId);
        let myUserInfo: IPlayerLogin = {
            mid: kUserInfoData.getUserId(),
            seatId: data.mySeatId,
            userInfo: {
                nickName: kUserInfoData.getNickname(),
                avatar_s: kUserInfoData.getAvatar_s(),
                money: kUserInfoData.getMoney(),
            }
        }
        xgsszmjGameData.getInstance().saveUserInfo(data.mySeatId, myUserInfo.userInfo, myUserInfo.mid)
        //加入自己的头像
        this.gameHeadTs.userJoin(0);
        //加入其他玩家
        if (data.players.length) {
            data.players.forEach((player: IPlayerInfo) => {
                xgsszmjGameData.getInstance().saveUserInfo(player.seatId, JSON.parse(player.userInfo), player.userId)
                let cid = xgsszmjGameData.getInstance().getClientSeatId(player.seatId);
                this.gameHeadTs.userJoin(cid, player);
            })
        }

        //设置游戏时间
        xgsszmjGameData.getInstance().setGameTime(data.timerInfoList);
    }

    //用户坐下
    onPlayerReady(args: IPlayerReady[]) {
        let data: IPlayerReady = args[0];
        this.gameHeadTs.userReady(data);
        if (data.userId == kUserInfoData.getUserId())
            this.setRemainCard(0, -1);
    }

    //用户进入
    onPlayerLogin(args: IPlayerLogin[]) {
        // for(let i = 0; i<data.length; ++i){
        let user = args[0];
        xgsszmjGameData.getInstance().saveUserInfo(user.seatId, user.userInfo, user.mid);
        let clientID = xgsszmjGameData.getInstance().getClientSeatId(user.seatId);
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
        this.aniCtrlTs.playGameStart(data, zhuangNode, async () => {
            this.handCardCtrlTs.dealCard(this.m_dealCardData);
            this.m_dealCardData = null;

            await Utils.delayWait(1600);
            this.setRemainCard(0, data.cardCount - (13 * 4 + 1));
            this.m_curGameType = EGAME_TYPE.START;
            console.log("开局发牌完成 开始补花：",this.m_buHuaInfoArr)
            await Utils.delayWait(500);
            this.m_buHuaInfoArr.forEach(buhua => {
                this.onBuhua(buhua);
            })
            this.m_buHuaInfoArr = [];
        });

        kAudioMrg.playSound(audioCfg.getAudioPath(audioCfg.effct.audio_gamestart))

        //由于比赛房间信息推送在玩家进入房间之前，所以这里手动更新分数
        if (this.m_sceneLaunchData.isMatch) {
            this.gameHeadTs.onServerBroadcastPlayerScore();
        }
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
        xgsszmjComFunc.playCardAudio(outcard.card, outcard.userId);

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
        this.showSetBtn();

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
        xgsszmjComFunc.playOperatorAudio(data.opCode, data.userId);

        this.opBtnTs.reset();
        if (data.opGroups.length && !this.slefisAi) {
            this.opBtnTs.showOpBtn(data.opGroups);
        }

        //展示胡闪电动画
        if (data.opCode == ExgsszmjOPCODE.OPE_HU) {
            let lastCard = this.outCardCtrlTs.removeLastCard(data, 0.8);
            this.aniCtrlTs.playani_pmz_fangpao(data.cardSeatId, lastCard.node);
        } else {
            this.outCardCtrlTs.removeLastCard(data);
        }

        if (data.tingInfos.length && data.opCode != ExgsszmjOPCODE.OPE_HU && data.opCode != ExgsszmjOPCODE.OPE_ZI_MO && !this.slefisAi) {
            this.handCardCtrlTs.myTingCard(data.tingInfos);
        }
    }

    //游戏结束
    async onGameOver(args: any) {
        console.log("游戏结束:", new Date().getTime())
        this.m_curGameType = EGAME_TYPE.OVER;
        this.m_buHuaInfoArr = [];
        let data: IGameOver = args[0];
        this.m_gameOverData = data;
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
        this.showSetBtn();
    }

    private waitJiangma() {
        return new Promise<void>((resolve) => {
            this.showJiangmaAction(this.jiangmaData, () => {
                resolve();
            })
        });
    }

    //用户托管
    onPlayerAi(args: any) {
        let pAi = args[0];
        pAi.isMatch = this.m_sceneLaunchData.isMatch;
        this.layerCtrlTs.onPlayerAi(pAi);
        this.gameHeadTs.onPlayerAi(pAi);
        this.handCardCtrlTs.onPlayerAi(pAi);
        if (pAi.userId == kUserInfoData.getUserId()) {
            this.slefisAi = pAi.isAi;
        }
    }

    onReceiveChat(args: any) {
        let data: ICHATTEXT = args[0];
        this.gameHeadTs.showChatText(data.uid, data.msg);
    }

    onReceiveFace(args: any) {
        let data: ICHATEMOJ = args[0];
        this.gameHeadTs.showChatEmoj(data.uid, data.faceValue, data.vipType);
    }


    onBtn_click(event) {
        let name = event.target.name;

        console.log("onBtn_click__name:", name)

        // let path1 = audioCfg.getAudioPath(audioCfg.effct.audio_button_click);
        // kAudioMrg.playSound(path1);

        // switch (name) {
        //     case 'btn_changeTable':
        //         this.changeRoom();
        //         break;
        //     case 'btn_setDesk':
        //         this.setDesk();
        //         break;
        //     case 'btn_exitRoom':
        //         this.eixtRoom();
        //         break;
        //     case 'btn_details':
        //         this.showDetails();
        //         break;
        //     case 'btn_tips':
        //         this.showTingLayer();
        //         break;

        //     case 'btn_emoj':
        //     case 'btn_chat':
        //         this.showChat();
        //         break;
        //     default:
        //         break;
        // }
    }

    showTingLayer(){
        if (!this.m_TingInfo) {
            ToastManager.showToast("您暫未聽牌");
            return
        }
        this.onShowTingLayer([this.m_TingInfo]);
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
        PopupManager.showLayer(xgsszmjPrefabId.DETAILS, {
            prefabId: xgsszmjPrefabId.DETAILS,
            bundleName: xgsszmjPrefabInfo[xgsszmjPrefabId.DETAILS][1],
            prefabPath: xgsszmjPrefabInfo[xgsszmjPrefabId.DETAILS][2],
            parent: this.node
        })
    }

    showResult(data: IGameOver) {
        if (this.m_sceneLaunchData.isMatch) {
            PopupManager.showLayer(xgsszmjPrefabId.MATCH_RESULT, {
                prefabId: xgsszmjPrefabId.MATCH_RESULT,
                bundleName: xgsszmjPrefabInfo[xgsszmjPrefabId.MATCH_RESULT][1],
                prefabPath: xgsszmjPrefabInfo[xgsszmjPrefabId.MATCH_RESULT][2],
                parent: this.node.getChildByName('resultNode'),
                data: data,
            })
            // this.matchUICtrl.showMatchResult(data);
            return
        }
        PopupManager.show(xgsszmjPrefabId.RESULT, {
            prefabId: xgsszmjPrefabId.RESULT,
            bundleName: xgsszmjPrefabInfo[xgsszmjPrefabId.RESULT][1],
            prefabPath: xgsszmjPrefabInfo[xgsszmjPrefabId.RESULT][2],
            data: data,
            callbackGoOn: this.setDesk.bind(this),
            callbackChange: this.changeRoom.bind(this),
        })
    }

    showJiangmaAction(data: IDoubleCards, callback: Function) {
        PopupManager.show(xgsszmjPrefabId.JIANGMA, {
            prefabId: xgsszmjPrefabId.JIANGMA,
            bundleName: xgsszmjPrefabInfo[xgsszmjPrefabId.JIANGMA][1],
            prefabPath: xgsszmjPrefabInfo[xgsszmjPrefabId.JIANGMA][2],
            data: data,
            endCallback: callback
        })
    }

    private onShowTingLayer(args: any) {
        PopupManager.showLayer(xgsszmjPrefabId.TING, {
            prefabId: xgsszmjPrefabId.TING,
            bundleName: xgsszmjPrefabInfo[xgsszmjPrefabId.TING][1],
            prefabPath: xgsszmjPrefabInfo[xgsszmjPrefabId.TING][2],
            data: args[0],
        })
    }

    protected onDestroy(): void {
        xgsszmjGameData.releaseInstance();
        xgsszmjDataInterface.getInstance().clearObserver(this);
        xgsszmjDataInterface.releaseInstance();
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
        this.sendEnterGame(true);
    }

    private setDesk() {
        //如果自己已经不在房间了  就要重新进入房间 自动坐下
        if (this.isInRoom) {
            if (this.checkMoney())
                kHallDataInterface.userReadyRequest();
        } else {
            this.isAutoSet = true;
            this.sendEnterGame();
        }
    }

    //设置听牌信息
    public setTingInfo(TingInfo: ITingInfo) {
        this.m_TingInfo = TingInfo;
        this.roomuiBtnTs.TingTipsBtnActive(!!this.m_TingInfo);
    }


    private setDiZhu(dizhu: number) {
        this.node.getChildByPath('bg/lbl_dizhu').getComponent(Label).string = `底注：${dizhu}`;
    }


    private setRemainCard(lessNum: number, totalNum?: number) {
        if (totalNum !== undefined) {
            this.m_cardCount = totalNum;
        } else {
            this.m_cardCount -= lessNum;
        }

        let shengyuBg = this.node.getChildByPath('bg/shengyuBg');
        shengyuBg.active = this.m_cardCount >= 0;

        let str = "";
        if (this.m_cardCount >= 0) {
            str = `剩餘：${this.m_cardCount}`;
        }

        shengyuBg.getChildByName('lbl_shengyu').getComponent(Label).string = str;
    }

    onBuhua(data: IBuHua) {
        if (this.m_curGameType == EGAME_TYPE.START) {
            this.huaCardCtrlTs.onBuHua(data);
            this.handCardCtrlTs.onBuHua(data);
            this.aniCtrlTs.playBuhuaAni(data);
            this.setRemainCard(data.newHuaCards.length);
        } else {
            this.m_buHuaInfoArr.push(data);
        }
    }

    onQuanFeng(data: any) {
        let quanArr = ["0", '東', '南', '西', '北']
        this.node.getChildByPath('bg/lbl_quanfeng').getComponent(Label).string = `${quanArr[data.quan] + '圈' + quanArr[data.ju] + '局'}`
        this.node.getChildByPath('bg/lbl_fan').getComponent(Label).string = `${data.fanLimit}`
    }

    //客户端手动更新听牌信息
    public syncTingInfo(cards: number[]) {
        if (!this.m_TingInfo)
            return

        let card = cards[0];
        let count = cards.length;
        for (let i = 0; i < this.m_TingInfo.info.length; i++) {
            let huInfo = this.m_TingInfo.info[i];
            if (huInfo.card == card) {
                huInfo.remain -= count;
                if (huInfo.remain == 0) {
                    this.m_TingInfo.info.splice(i, 1);
                }
                break
            }
        }

        if (this.m_TingInfo.info.length == 0) {
            this.m_TingInfo = null;
        }

        this.roomuiBtnTs.TingTipsBtnActive(!!this.m_TingInfo);

    }

}
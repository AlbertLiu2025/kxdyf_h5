import { EventDispatcher } from "framework/event/EventDispatcher";
import { ETIMEOUT_TYPE } from "../config/twslzmjConst";
import { IPlayerInfo, ITimerInfo } from "../config/twslzmjProtoInterface";
import { twslzmjEvent } from "../config/twslzmjEvent";
import { kUserInfoData } from "common/data/UserData/UserInfoData";

type TPuserInfo = {
    [key: string | number]: IPlayerInfo;
}

//游戏状态
export enum E_GAME_STATE {
    GAME_NULL,
    GAME_START,
    GAME_OVER,
}

export class twslzmjGameData {

    private mySeatId: number = 0;

    private m_curOperator: number = -1;

    private seatTable = {};

    public static m_gameState: E_GAME_STATE = E_GAME_STATE.GAME_NULL

    private playerInfo: TPuserInfo = {};
    private timeInfo: ITimerInfo[] = [];

    private static m_instance: twslzmjGameData;
    public static getInstance(): twslzmjGameData {
        if (twslzmjGameData.m_instance == null) {
            twslzmjGameData.m_instance = new twslzmjGameData();
        }
        return twslzmjGameData.m_instance;
    }

    public static releaseInstance() {
        if (twslzmjGameData.m_instance) {
            twslzmjGameData.m_instance = null;
        }
    }


    findMyInfo(userInfos: IPlayerInfo[]): IPlayerInfo {
        let myUserId = kUserInfoData.getUserId();
        for (let i = 0; i < userInfos.length; i++) {
            let info = userInfos[i];
            if (info.userId == myUserId) {
                return info;
            }
        }
        return
    }

    //储存自己的牌局信息
    saveMySeat(mySeatId) {
        console.log("_____________________________saveMySeat:", mySeatId)
        this.mySeatId = mySeatId;
    }

    getMySeat() {
        return this.mySeatId;
    }

    //存储入座玩家的信息
    savePlayerInfo(info: IPlayerInfo) {

        let strUserInfo = JSON.parse(info.strUserInfo)
        //存储其他人的客户端id
        this.saveClientSeat(info.seatId);
        this.playerInfo[info.userId] = info;
        // console.log("saveUserInfo:",this.userInfo)
    }

    //存储其他人的客户端id
    saveClientSeat(serverSeat: number): number {
        let clientID = 0;
        let mySeatId = this.mySeatId;

        clientID = (serverSeat - mySeatId + 4) % 4;
        // let absValue = Math.abs(serverSeat - mySeatId)
        // if(serverSeat == mySeatId){
        //     clientID = 0
        // }else if(serverSeat>mySeatId){
        //     clientID = absValue;
        // }else{
        //     clientID = 4 - absValue;
        // }


        this.seatTable[serverSeat] = clientID;
        // console.log("seatTableseatTable:",this.seatTable)
        return clientID;
    }

    //获取服务端Id
    getSvrSeatId(sid: number): number {
        for (let i in this.seatTable) {
            if (this.seatTable[i] == sid)
                return Number(i);
        }
        return -1;
    }

    //获取客户端Id
    getClientSeatId(sid: number): number {
        let cid = this.seatTable[sid];
        // console.log("getClientSeatId__:",sid , cid)
        return cid
    }

    //设置当前操作人
    setCurOperator(cid: number) {
        // console.log("设置当前操作人:",cid )
        this.m_curOperator = cid;
    }

    getCurOperator() {
        return this.m_curOperator;
    }

    setUserTingOpCode(uid: number, code: number) {
        if(!this.playerInfo[uid])
            return;
        this.playerInfo[uid].tingOpcode = code;
    }

    getUserTingOpCode(uid: number) {
        if(!this.playerInfo[uid])
            return;
        return this.playerInfo[uid].tingOpcode;
    }


    getUserInfo(mid: number): IPlayerInfo {
        let player = this.playerInfo[mid];
        if(!player)
            return {};

        let userInfo = JSON.parse(player.strUserInfo);
        return userInfo;
    }

    addUserMoney(userId: number, money: number) {
        let info = this.getUserInfo(userId);
        if (money == 0)
            return info.money
        info.money += money;
        EventDispatcher.dispatch(twslzmjEvent.UPDATE_USER_MONEY, userId, money);
        return info.money
    }


    setGameTime(timeinfo: ITimerInfo[]) {
        this.timeInfo = timeinfo;
    }

    findTimeByType(type: ETIMEOUT_TYPE) {
        for (let timer of this.timeInfo) {
            if (timer.timerId == type)
                return timer.timeout
        }
        return 0;
    }

    resetData() {
        this.playerInfo = {};
    }
}


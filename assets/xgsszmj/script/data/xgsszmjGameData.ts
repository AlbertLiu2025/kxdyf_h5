import { EventDispatcher } from "framework/event/EventDispatcher";
import { ETIMEOUT_TYPE } from "../config/xgsszmjConst";
import { IPlayerLogin, ITimerInfo } from "../config/xgsszmjProtoInterface";
import { xgsszmjEvent } from "../config/xgsszmjEvent";

type TPuserInfo = {
    [key:string | number] : IPlayerLogin;
}

//游戏状态
export enum E_GAME_STATE{
    GAME_NULL,
    GAME_START,
    GAME_OVER,
}

export class xgsszmjGameData {

    private mySeatId:number = 0;

    private m_curOperator:number = -1;

    private seatTable = {};

    public static m_gameState:E_GAME_STATE = E_GAME_STATE.GAME_NULL

    private userInfo : TPuserInfo = {};
    private timeInfo: ITimerInfo[] = [];

    private static m_instance: xgsszmjGameData;
    public static getInstance():xgsszmjGameData{
        if(xgsszmjGameData.m_instance == null){
            xgsszmjGameData.m_instance = new xgsszmjGameData();
        }
        return xgsszmjGameData.m_instance;
    }

    public static releaseInstance(){
        if(xgsszmjGameData.m_instance){
            xgsszmjGameData.m_instance = null;
        }
    }

    //储存自己的牌局信息
    saveMySeat( mySeatId ){
        this.mySeatId = mySeatId;
    }

    //存储入座玩家的信息
    saveUserInfo( srvSeatId:number , info:IPlayerLogin , userId:number ){
        let cid = this.saveClientSeat(srvSeatId);
        this.userInfo[userId] = info;
        // console.log("saveUserInfo:",this.userInfo)
    }

    //存储其他人的客户端id
    saveClientSeat( serverSeat:number ):number{
        let clientID = 0;
        let mySeatId = this.mySeatId;

        clientID = (serverSeat - mySeatId + 4 )%4;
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
    getSvrSeatId( sid:number ):number{
        for(let i in this.seatTable){
            if(this.seatTable[i] == sid)
                return Number(i);
        }
        return -1;
    }

    //获取客户端Id
    getClientSeatId( sid:number ):number{
        let cid = this.seatTable[sid];
        // console.log("getClientSeatId__:",sid , cid)
        return cid
    }

    //设置当前操作人
    setCurOperator( cid : number ){
        // console.log("设置当前操作人:",cid )
        this.m_curOperator = cid;
    }

    getCurOperator(){
        return this.m_curOperator;
    }


    getPlayerInfo( mid :number ):IPlayerLogin{
        return this.userInfo[mid] || {};
    }

    addUserMoney(userId:number,money:number){
        let info = this.userInfo[userId];
        if(!info)
            return
        if(money == 0)
            return info.money
        info.money += money;
        EventDispatcher.dispatch(xgsszmjEvent.UPDATE_USER_MONEY,userId,money);
        return info.money
    }

    
    setGameTime( timeinfo:ITimerInfo[] ){
        this.timeInfo = timeinfo;
    }

    findTimeByType( type:ETIMEOUT_TYPE){
        for(let timer of this.timeInfo){
            if(timer.timerId == type)
                return timer.timeout
        }
        return 0;
    }

    resetData(){
        this.userInfo = {};
    }
}


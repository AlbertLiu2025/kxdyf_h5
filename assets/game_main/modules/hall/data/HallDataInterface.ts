
import { kSocketManager } from "framework/net/socket/SocketManager";
import {EventDispatcher} from "framework/event/EventDispatcher"
import {PhpSocketCmd,SUCCESS,ERROR,TIME_OUT } from "framework/net/socket/PhpSocketCmd"
import { Encrypt } from "framework/utils/Encrypto";
import { Md5 } from "framework/utils/Md5";
import { UserInfoData, kUserInfoData } from "common/data/UserData/UserInfoData";
import { DataInterfaceBase } from "common/base/DataInterfaceBase";
import { Platform } from "common/data/Platform";
import { Utils } from "framework/utils/Utils";
import { LogicEvent } from "common/event/LogicEvent";
import { SocketCmd } from "framework/net/socket/SocketCmd";
import { HallSocketReader } from "./HallSocketReader";
import { HallSocketWriter } from "./HallSocketWriter";
import { game } from "cc";
import { ILoginSuccessInfo } from "common/config/AppConst";
import { kGameData } from "common/data/UserData/GameData";

export class HallDataInterface extends DataInterfaceBase{
    private static m_instance: HallDataInterface;
    m_gamesConfig = {};

    m_socketReader:HallSocketReader;
    m_socketWriter:HallSocketWriter;

    s_socketCmdFuncMap = {
        // [PhpSocketCmd.PHP_H5_GAMESCONFIG] : this.onH5GamesConfig.bind(this),
        [SocketCmd.PHP_RADIO_TO_CLIENT]:this.onReciveBroadcastMessage.bind(this),
        [SocketCmd.HALL_LOGIN_SUCCESS]:this.onHallLoginSuccess.bind(this),
    }

    Delegate = {
        
    }
    
    
    constructor(){
        super();
        this.addSocketTools();
    }
    
    protected onDestroy(): void {
        console.log('HallDataInterface.onDestroy')
        this.removeSocketTools();
    }

    addSocketTools (){
        this.m_socketReader = new(HallSocketReader);
        kSocketManager.addSocketReader(this.m_socketReader);

        this.m_socketWriter = new(HallSocketWriter);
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

    public static getInstance():HallDataInterface{
        if(HallDataInterface.m_instance == null){
            HallDataInterface.m_instance = new HallDataInterface();
        }
        return HallDataInterface.m_instance;
    }

    public static releaseInstance(){
        console.log("LoginLogic releaseInstance");
        if(HallDataInterface.m_instance){
            HallDataInterface.m_instance = null;
        }
    }

    /**
     * enterGmae
     */
    public enterGame( isChangeTable:Boolean = false , gameId:number = 6601 , levelId:number = 12 ) {
        console.log("enterGame____gameid:",gameId,levelId)
        let info = {
            mid:kUserInfoData.getUserId(),
            userId:kUserInfoData.getUserId(),
            nickName : kUserInfoData.getNickname(),
            money : kUserInfoData.getMoney(),
            avatar_s : kUserInfoData.getAvatar_s(),
        }
        let params = {
            gameVersion:59,
            levelId:levelId,//12  19
            flag:1,
            userInfo:JSON.stringify(info),
            extParam:{},
            propertyId:0,
            key:'55ff85e777d50680fb52935076d7e55b',
            gameId:gameId,
            playType:0,
            changeTableType:isChangeTable ? 1 : 0,
        }
        kSocketManager.sendMsg(SocketCmd.ROOM_LOGIN_GAME_ONE_KEY, params);
    }

    loginGame(roomId:number){
        let info = {
            mid:kUserInfoData.getUserId(),
            userId:kUserInfoData.getUserId(),
            nickName : kUserInfoData.getNickname(),
            money : kUserInfoData.getMoney(),
            avatar_s : kUserInfoData.getAvatar_s(),
        }
        let params = {
            mid:kUserInfoData.getUserId(),
            key:'55ff85e777d50680fb52935076d7e55b',
            userInfo:JSON.stringify(info),
            plateInfo:'{"version":"4.1.3","api":1}',
            roomId:roomId,
        }
        kSocketManager.sendMsg(SocketCmd.ROOM_SEND_LOGIN, params);
    }

    public exitRoom(){
        kSocketManager.sendMsg(SocketCmd.ROOM_SEND_LOGOUT, {});
    }

    public userReadyRequest(){
        kSocketManager.sendMsg(SocketCmd.USER_READY_REQUEST,{});
    }

    //开启关闭ai  1开启 0 关闭
    public sendAi( isAi:number ){
        kSocketManager.sendMsg(SocketCmd.CLIENT_COMMAND_REQUEST_AI, {ai:isAi});
    }
    

    public enterHall(){
        // kSocketManager.sendMsg(PhpSocketCmd.PHP_H5_GAMESCONFIG, {});
    }

    onReciveBroadcastMessage(){
        
    }

    onHallLoginSuccess( packetInfo:ILoginSuccessInfo){
        let roomId = 0;
        let gameId = 0;
        let roomLevel = 0;
        let teamMatching = packetInfo.teamMatching;
        if (packetInfo.ret === 1) {
            roomId = Number(packetInfo.roomId);
            gameId = Number(packetInfo.gameType);
            if (roomId > 0) {
                roomLevel = Number(packetInfo.roomLevel);
            }
        } else if (packetInfo.extraFlag === 1 && packetInfo.extraInfo) {
            roomId = Number(packetInfo.extraInfo.roomId);
            gameId = Number(packetInfo.extraInfo.gameType);
            if (roomId > 0) {
                roomLevel = Number(packetInfo.extraInfo.roomLevel);
            }
        } else if (teamMatching === 1 && packetInfo.teamInfo) {
            gameId = packetInfo.teamInfo.gameId;
        }

        let matchId = 0;
        let matchType = 0;
        let svid = 0;
        if (packetInfo.matchInfo) {
            matchId = Number(packetInfo.matchInfo.matchId);
            svid = Number(packetInfo.matchInfo.matchId);
            matchType =  Number(packetInfo.matchInfo.matchType);
            gameId = Number(packetInfo.matchInfo.gameId);
        }

        packetInfo.gameId = gameId;

        if(gameId){
            // kGameData.setHallLoginInfo({ 
            //     gameId: gameId,
            //     roomId:roomId,
            //     isMatch: !!matchId, 
            //     matchId:matchId,
            //     matchType:matchType,
            //  });
            kGameData.setHallLoginInfo(packetInfo);
            kSocketManager.startWaitMsg();
        }

        // console.log("大厅登录成功：",packetInfo)
    }

    onH5GamesConfig(data:object){
        if ( data){
            let isSucess = data['isSure'];
            let info =  data['info'];
            let param =  data['phpRequestParam'];
            if (isSucess){
                this.m_gamesConfig = info;
                console.log("HallDataInterface.onH5GamesConfig this.m_gamesConfig:", this.m_gamesConfig)
            }
            EventDispatcher.dispatch(LogicEvent.HALL_GAMESCONFIG_CALLBACK, {isSucess:isSucess, data:this.m_gamesConfig});
        }
    }
}

export const kHallDataInterface = HallDataInterface.getInstance()
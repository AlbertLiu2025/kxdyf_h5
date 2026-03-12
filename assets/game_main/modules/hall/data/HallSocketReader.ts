import { _decorator, Component, Node } from 'cc';
import { ILoginSuccessInfo } from 'common/config/AppConst';
import { SocketCmd } from 'framework/net/socket/SocketCmd';
import { SocketData } from 'framework/net/socket/SocketData';
import { SocketReader } from 'framework/net/socket/SocketReader';
const { ccclass, property } = _decorator;

@ccclass('HallSocketReader')
export class HallSocketReader extends SocketReader {
    init(): void {
        super.init();
    
        this.s_severCmdFunMap = {
            [SocketCmd.ROOM_USER_CHAT]:this.onReceiveChat.bind(this),
            [SocketCmd.ROOM_USER_FACE]:this.onReceiveFace.bind(this),
            [SocketCmd.PHP_RADIO_TO_CLIENT]:this.onReciveBroadcastMessage.bind(this),
            [SocketCmd.HALL_LOGIN_SUCCESS]:this.onHallLoginSuccess.bind(this),
        };
    }

    onHallLoginSuccess(){
        let info: ILoginSuccessInfo = {};
        info.ret = this.m_socket.readByte();
        if (info.ret == 1) {
            info.gameType = this.m_socket.readShort();
            info.svid = this.m_socket.readInt();
            info.roomId = this.m_socket.readInt();
            info.roomLevel = this.m_socket.readShort();
        }

        const matchState = this.m_socket.readByte();
        if (matchState == 1) {
            info.matchInfo = {
                gameId: this.m_socket.readShort(),
                matchId: this.m_socket.readInt(),
                svid: this.m_socket.readInt(),
                matchType: this.m_socket.readShort()
            };
        }

        const objectJsonString = this.m_socket.readString();
        if (objectJsonString !== "") {
            info.objectInfo = JSON.parse(objectJsonString);
        }

        const onlookerType = this.m_socket.readByte();
        if (onlookerType == 1) {
            info.onlookerInfo = {
                userId: this.m_socket.readInt(),
                gameId: this.m_socket.readInt(),
                roomLevel: this.m_socket.readInt()
            };
        }

        info.gameModuleType = this.m_socket.readInt();
        const gameId = this.m_socket.readInt();
        if (gameId > 0) {
            info.gameType = gameId;
        }

        if (info.roomId && info.roomId > 0) {
            info.gameMode = this.m_socket.readInt();
        }

        const extraFlag = this.m_socket.readByte();
        if (extraFlag == 1) {
            info.extraInfo = {
                gameType: this.m_socket.readShort(),
                svid: this.m_socket.readInt(),
                roomId: this.m_socket.readInt(),
                roomLevel: this.m_socket.readShort()
            };
        }

        const teamMatching = this.m_socket.readByte();
        if (teamMatching == 1) {
            info.teamInfo = {
                gameId: this.m_socket.readInt(),
                levelId: this.m_socket.readShort()
            };
        }

        // console.log("wanpg-----GlobalSocketReader.onHallLoginSuccess--大厅登录成功--", info);
        return info;
    }

    
    onReciveBroadcastMessage(){
        let info:any = {};
        info.ret=this.m_socket.readString();
        console.warn("---onReciveBroadcastMessage:",info)
        return info;
    }


    onReceiveChat( pid ){
        let  info = {};
        info['uid'] = this.m_socket.readInt();
        info['msg'] = this.m_socket.readString();
        info['index'] = this.m_socket.readShort();
        return info;
    }

    onReceiveFace( pid ){
        let  info = {};
        info['uid'] = this.m_socket.readInt();
        info['faceValue'] = this.m_socket.readInt();
        info['vipType'] = this.m_socket.readInt();
        return info;
    }

}



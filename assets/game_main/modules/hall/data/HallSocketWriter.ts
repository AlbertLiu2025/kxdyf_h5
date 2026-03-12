import { _decorator, Component, Node } from 'cc';
import { SocketCmd } from 'framework/net/socket/SocketCmd';
import { SocketWriter } from 'framework/net/socket/SocketWriter';
const { ccclass, property } = _decorator;

@ccclass('HallSocketWriter')
export class HallSocketWriter extends SocketWriter {
    init(): void {
        super.init()
        this.s_clientCmdFunMap = {
            [SocketCmd.ROOM_LOGIN_GAME_ONE_KEY]:this.onRequestLoginGameByOneKey.bind(this),
            [SocketCmd.CLIENT_COMMAND_REQUEST_AI]:this.onRequestAi.bind(this),
            [SocketCmd.ROOM_USER_CHAT]:this.onSendChatText.bind(this),
            [SocketCmd.ROOM_USER_FACE]:this.onSendFaceImg.bind(this),
        }
    }

    onRequestLoginGameByOneKey( packetId:number, info){
        this.m_socket.writeInt(info.gameId || 0)
        this.m_socket.writeInt(info.levelId || 0)
        this.m_socket.writeString(info.key || "")
        this.m_socket.writeString(info.userInfo || "")
        this.m_socket.writeInt(info.flag || 0)
        this.m_socket.writeShort(info.changeTableType || 0) //// 0为正常进 1为换桌
        this.m_socket.writeString(info.extParam || "") ////扩展参数 用于每个游戏的扩展
        this.m_socket.writeInt(info.gameVersion || 0)
        this.m_socket.writeInt(info.playType || 0)
        this.m_socket.writeInt(info.propertyId || 0)
    }

    onRequestAi(packetId:number, info){
        this.m_socket.writeInt(info.ai || 0)
    }

    onSendChatText(packetId:number, info){
        this.m_socket.writeString(info.msg || "")
        this.m_socket.writeShort(info.index || -1)
    }

    onSendFaceImg(packetId:number, info){
        this.m_socket.writeInt(info.faceValue || 0)
        this.m_socket.writeInt(info.vipType || 0)
    }
}



import { _decorator, Component, Node } from 'cc';
import { SocketData } from 'framework/net/socket/SocketData';
import { SocketReader } from 'framework/net/socket/SocketReader';
import { xgsszmjSocketCmd } from './xgsszmjSocketCmd';
import { SocketCmd } from 'framework/net/socket/SocketCmd';
import { Encrypt } from 'framework/utils/Encrypto';
import { Bit } from 'framework/crypto/Bit';
import { PhpSocketCmd } from 'framework/net/socket/PhpSocketCmd';
const { ccclass, property } = _decorator;
// import * as mahjong_pb from 'mahjong_pb.js';
// import * as mahjong_common from 'mahjong_common.js';

@ccclass('xgsszmjSocketReader')
export class xgsszmjSocketReader extends SocketReader {

    //读取内容
    readPacket(pkg: SocketData , packet_id:number, cmd: number) {
        // console.log("commonSocketReader readPacket cmd:", cmd.toString(16));

        this.m_socket = pkg;

        let packetInfo = null;
        let isValidPacket = true;
        
        if (cmd == xgsszmjSocketCmd.ROOM_LOGIN_SUCCESS) {
            packetInfo = this.onResponseLoginSuccess(packet_id);
        }
        else if(cmd == xgsszmjSocketCmd.ROOM_LOGOUT_SUCCESS){
            packetInfo = this.onLoginOutSuccess(packet_id);
        }
        else if(cmd == xgsszmjSocketCmd.BROADCAST_ROOM_INFO1 || cmd == xgsszmjSocketCmd.BROADCAST_ROOM_INFO){
            packetInfo = this.onBroadcastRommInfo(packet_id);
        }
        else if(cmd == xgsszmjSocketCmd.SERVER_BROADCAST_PLAYER_READY){
            packetInfo = this.onPlayerReady(packet_id);
        }
        else if(cmd == xgsszmjSocketCmd.GAME_START){
            packetInfo = this.onStartGame(packet_id);
        }else if(cmd == xgsszmjSocketCmd.DEAL_CARD){
            packetInfo = this.onDealCard(packet_id);

        }else if(cmd == xgsszmjSocketCmd.GAME_OVER){
            packetInfo = this.onGameOver(packet_id); 
        }else if(cmd == xgsszmjSocketCmd.PACKAGE_ACK ){
            packetInfo = this.onPackageAck(packet_id);
        }else if(cmd == xgsszmjSocketCmd.OPERATION){
            packetInfo = this.onOperation(packet_id);
        }else if(cmd == xgsszmjSocketCmd.BROADCAST_BANKER_ACTION){
            packetInfo = this.onGrapCard(packet_id);
        }else if(cmd == xgsszmjSocketCmd.OUT_CARD){
            packetInfo = this.outCard(packet_id);
            
        }else if(cmd == xgsszmjSocketCmd.GRAP_CARD){
            packetInfo = this.onGrapCard(packet_id);
        }else if(cmd == xgsszmjSocketCmd.BROADCAST_JIANGMA_LIMIT){
            packetInfo = this.onJiangmalimit(packet_id);
        }else if(cmd == xgsszmjSocketCmd.BROADCAST_DOUBLE_CARDS){
            packetInfo = this.onRecvDoubleCards(packet_id);
        }else if(cmd == xgsszmjSocketCmd.BROADCAST_USER_PIAO_GANG){
            packetInfo = this.onShowGangMoney(packet_id);
        }else if(cmd == xgsszmjSocketCmd.ROOM_RECONNECT){
            packetInfo = this.onReconnect(packet_id); 
        }else if(cmd == xgsszmjSocketCmd.BROADCAST_BU_HUA){
            packetInfo = this.onBuhua(packet_id); 
        }else if(cmd == xgsszmjSocketCmd.BROADCAST_QUAN_FENG){
            packetInfo = this.onQuanFeng(packet_id); 
        }

        

        


        else if(cmd == SocketCmd.SERVER_BROADCAST_PLAYER_AI){
            packetInfo = this.onPlayerAi(packet_id);
        }
        else if(cmd == SocketCmd.PHP_MSG_TO_CLIENT){
            packetInfo = this.onPhpPushMessage(packet_id); 
        }

        else if(cmd == SocketCmd.ROOM_SERVER_RESPONSE_TABLE_INFO){
            packetInfo = this.onServerResponseTableInfo(packet_id);
        }
        else if(cmd == SocketCmd.SERVER_BROADCAST_PLAYER_LOGIN){
            packetInfo = this.onPlayerLogin(packet_id);
        }
        else if (cmd == SocketCmd.SERVER_BROADCAST_PLAYER_LOGOUT){
            packetInfo = this.onPlayerLogout(packet_id);
        }else if(cmd == SocketCmd.SERVER_BROADCAST_JIFEN_ROOM_CHANGE_SEAT_APPLY){
            packetInfo = this.onReceiveJiFenChangeSeatApply(packet_id);
        }
        else{

        }

        if(packetInfo){
            return {packetInfo, isValidPacket};
        }
        return;
    }
    onJiangmalimit(packet_id: number): any {
        // let buffer = this.m_socket.getPbBuffer();
        // let info  = mahjong_region.jiangmalimit.decode(<Uint8Array><unknown>buffer);
        // return info;
    }
    onRecvDoubleCards(packet_id: number): any {
        // let buffer = this.m_socket.getPbBuffer();
        // let info  = mahjong_region.DoubleCards.decode(<Uint8Array><unknown>buffer);
        // return info;
    }

    onShowGangMoney(packet_id: number): any {
        let buffer = this.m_socket.getPbBuffer();
        let info  = mahjong.Gang.decode(<Uint8Array><unknown>buffer);
        return info;
    }

    onReconnect(packet_id: number){
        let buffer = this.m_socket.getPbBuffer();
        let info  = mahjong.UserReconnect.decode(<Uint8Array><unknown>buffer);
        return info;
    }

    onBuhua(packet_id: number){
        let buffer = this.m_socket.getPbBuffer();
        let info = mahjong.BuHua.decode(<Uint8Array><unknown>buffer);
        return info;
    }

    onQuanFeng(packet_id:number){
        let buffer = this.m_socket.getPbBuffer();
        let info = mahjong_region.quanfengInfo.decode(<Uint8Array><unknown>buffer);
        return info;
    }

    // onReciveBroadcastMessage(pid){
    //     let  info = {};
    //     let strData = this.m_socket.readString() || "";
    //     info['ret'] = Encrypt.JsonDecode(strData);
    //     return info; 
    // }

    onPlayerAi(pid){
        let  info = {};
        info['userId'] = this.m_socket.readInt();
        info['isAi'] = this.m_socket.readInt();
        return info;
    }

    outCard( pid ){
        let buffer = this.m_socket.getPbBuffer();
        let info  = mahjong.OutCard.decode(<Uint8Array><unknown>buffer);
        return info;
    }

    onGrapCard( pid ){
        let buffer = this.m_socket.getPbBuffer();
        let info  = mahjong.GrabCard.decode(<Uint8Array><unknown>buffer);
        return info;
    }
    

    onPhpPushMessage( pid ){
        let  info = {};
        let strData = this.m_socket.readString() || "";
        info['ret'] = Encrypt.JsonDecode(strData);
        return info;
    }

    onPlayerLogout( pid ){
        let  info = {};
        info['userId'] = this.m_socket.readInt();
        return info;
    }

    onReceiveJiFenChangeSeatApply( pid ){
        let  info = {};
        info['sUid'] = this.m_socket.readInt();
        info['sSeatId'] = this.m_socket.readInt();
        info['tUid'] = this.m_socket.readInt();
        info['tSeatId'] = this.m_socket.readInt64();
        return info;
    }

    //server广播用户进入
    onPlayerLogin( pid ){
        let  info = {};
        info['mid'] = this.m_socket.readInt();
        info['seatId'] = this.m_socket.readInt();
        info['isReady'] = this.m_socket.readInt();
        let strData = this.m_socket.readString() || "";
        info['userInfo'] = Encrypt.JsonDecode(strData);
        info['money'] = this.m_socket.readInt64();
        info['hp'] = this.m_socket.readInt();
        return info;
    }

    onOperation(pid){
        let buffer = this.m_socket.getPbBuffer();
        let info  = mahjong.Operation.decode(<Uint8Array><unknown>buffer);
        return info;
    }

    onPackageAck(pid){
        let buffer = this.m_socket.getPbBuffer();
        let info  = mahjong.PackageAck.decode(<Uint8Array><unknown>buffer);
        return info;
    }

    onGameOver(pid){
        let buffer = this.m_socket.getPbBuffer();
        let info  = mahjong.GameOver.decode(<Uint8Array><unknown>buffer);
        return info;
    }

    onDealCard(pid){
        let buffer = this.m_socket.getPbBuffer();
        let info  = mahjong.DealCard.decode(<Uint8Array><unknown>buffer);
        return info;
    }

    onStartGame(pid){
        let buffer = this.m_socket.getPbBuffer();
        let info  = mahjong.GameStart.decode(<Uint8Array><unknown>buffer);
        return info;
    }

    onPlayerReady(pid){
        let  info = {};
        info['userId'] = this.m_socket.readInt();
        info['getOutCountdown'] = this.m_socket.readInt();
        return info;
    }

    onBroadcastRommInfo( pid ){
        // let buffer = this.m_socket.getPbBuffer();
        // let info :mahjong_common.RoomInfo  = mahjong_common.RoomInfo.decode(<Uint8Array><unknown>buffer);
        // return info;
        let  info = {};
        info['tableId'] = this.m_socket.readInt();
        info['sgid'] = this.m_socket.readInt();//此字段暂时无用
        let  state = this.m_socket.readInt();
        info['isCanEscape'] = (Bit.band(state, 0x01) == 0x01) ? true : false;
        info['isAlwaysBanker'] = (Bit.band(state, 0x02) == 0x02) ? true : false;
        info['longTableId'] = this.m_socket.readInt();
        info['time'] = this.m_socket.readInt();
        return info;
    }

    //@brief 读取PHP数据包 处理0x1007指令
    onResponseLoginSuccess ( pid ){
        let buffer = this.m_socket.getPbBuffer();
        let info :mahjong.UserLoginRoom = mahjong.UserLoginRoom.decode(<Uint8Array><unknown>buffer);

        // console.log("------onResponseLoginSuccessinfo:",info)
        // let info = proto.mahjong.UserLoginRoom.deserializeBinary(buffer);

        // let arrBf = "";
        // for (let i = 0; i < buffer.length; i++) {
        //     arrBf += buffer[i] + ","
        // }
        // console.log("buffer:",arrBf)

        // let info = ProtobufjsMgr.instance().decode({
        //     buffer: <Uint8Array><unknown>buffer, 
        //     protoFileName: "mahjong.proto",
        //     messagePath: "mahjong.UserLoginRoom",
        // });

        return info;
    }

    onLoginOutSuccess( pid ){
        let  info = {};
        // info['totalMoney'] = this.m_socket.readInt64(); //用户现金 不一定每个游戏都会传
        // info['money'] = this.m_socket.readInt64(); //德州时定义的参数(坑)
        info['mid'] = this.m_socket.readInt();
        return info;
    }

    onServerResponseTableInfo( pid ){
        let info = {}
        let  strData = this.m_socket.readString();
        info['data'] = Encrypt.JsonDecode(strData);
        return info;
    }
}



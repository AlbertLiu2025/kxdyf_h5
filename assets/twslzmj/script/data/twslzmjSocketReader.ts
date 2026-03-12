import { _decorator, Component, Node } from 'cc';
import { SocketData } from 'framework/net/socket/SocketData';
import { SocketReader } from 'framework/net/socket/SocketReader';
import { twslzmjSocketCmd } from './twslzmjSocketCmd';
import { SocketCmd } from 'framework/net/socket/SocketCmd';
import { Encrypt } from 'framework/utils/Encrypto';
import { Bit } from 'framework/crypto/Bit';
import { PhpSocketCmd } from 'framework/net/socket/PhpSocketCmd';
const { ccclass, property } = _decorator;
// import * as mahjong_pb from 'mahjong_pb.js';
// import * as mahjong_common from 'mahjong_common.js';

@ccclass('twslzmjSocketReader')
export class twslzmjSocketReader extends SocketReader {

    //读取内容
    readPacket(pkg: SocketData , packet_id:number, cmd: number) {
        // console.log("commonSocketReader readPacket cmd:", cmd.toString(16));

        this.m_socket = pkg;

        let packetInfo = null;
        let isValidPacket = true;
        
        if (cmd == twslzmjSocketCmd.ROOM_LOGIN_SUCCESS) {
            packetInfo = this.onResponseLoginSuccess(packet_id);
        }
        else if(cmd == twslzmjSocketCmd.ROOM_LOGOUT_SUCCESS){
            packetInfo = this.onLoginOutSuccess(packet_id);
        }
        else if(cmd == twslzmjSocketCmd.BROADCAST_ROOM_INFO){
            packetInfo = this.onBroadcastRommInfo(packet_id);
        }
        else if(cmd == twslzmjSocketCmd.SERVER_BROADCAST_PLAYER_READY){
            packetInfo = this.onPlayerReady(packet_id);
        }
        else if(cmd == twslzmjSocketCmd.BROADCAST_GAME_START){
            packetInfo = this.onStartGame(packet_id);
        }else if(cmd == twslzmjSocketCmd.DEAL_CARD){
            packetInfo = this.onDealCard(packet_id);

        }else if(cmd == twslzmjSocketCmd.BROADCAST_GAME_OVER){
            packetInfo = this.onGameOver(packet_id); 
        }else if(cmd == twslzmjSocketCmd.PACKAGE_ACK ){
            packetInfo = this.onPackageAck(packet_id);
        }else if(cmd == twslzmjSocketCmd.OPERATION){
            packetInfo = this.onOperation(packet_id);
        }else if(cmd == twslzmjSocketCmd.BROADCAST_BANKER_ACTION){
            packetInfo = this.onGrapCard(packet_id);
        }else if(cmd == twslzmjSocketCmd.OUT_CARD){
            packetInfo = this.outCard(packet_id);
            
        }else if(cmd == twslzmjSocketCmd.GRAP_CARD){
            packetInfo = this.onGrapCard(packet_id);
        }
        // else if(cmd == twslzmjSocketCmd.BROADCAST_JIANGMA_LIMIT){
        //     packetInfo = this.onJiangmalimit(packet_id);
        // }
        else if(cmd == twslzmjSocketCmd.BROADCAST_DOUBLE_CARDS){
            packetInfo = this.onRecvDoubleCards(packet_id);
        }else if(cmd == twslzmjSocketCmd.BROADCAST_USER_PIAO_GANG){
            packetInfo = this.onShowGangMoney(packet_id);
        }else if(cmd == twslzmjSocketCmd.ROOM_RECONNECT){
            packetInfo = this.onReconnect(packet_id); 
        }else if(cmd == twslzmjSocketCmd.BROADCAST_BU_HUA){
            packetInfo = this.onBuhua(packet_id); 
        }
        // else if(cmd == twslzmjSocketCmd.BROADCAST_QUAN_FENG){
        //     packetInfo = this.onQuanFeng(packet_id); 
        // }

        else if(cmd == twslzmjSocketCmd.BROADCAST_DIRVER_CLIENT_VARS){
            packetInfo = this.onDriverClientVars(packet_id);
        }else if(cmd == twslzmjSocketCmd.BROADCAST_UPDATE_PLAYER_MONEY){
            packetInfo = this.onUpdatePlayerMoney(packet_id);
        }else if(cmd == twslzmjSocketCmd.BROADCAST_DING_ZHUANG){
            packetInfo = this.onFixBanker(packet_id);
        }else if(cmd == twslzmjSocketCmd.BROADCAST_DING_FENG){
            packetInfo = this.onQuanFeng(packet_id);
        }else if(cmd == twslzmjSocketCmd.BROADCAST_ZHI_TOU){
            packetInfo = this.onRollDice(packet_id);
        }

        else if(cmd == twslzmjSocketCmd.BROADCAST_USER_OPERATION_RESULT){
            packetInfo = this.onOperationResult(packet_id);
        }
        else if(cmd == twslzmjSocketCmd.BROADCAST_BU_HUA_PAI){
            packetInfo = this.onBuHuaZhaPai(packet_id);
        }
        else if(cmd == twslzmjSocketCmd.BROADCAST_HUAN_SAN_ZHANG || cmd == twslzmjSocketCmd.BROADCAST_ONE_HUAN_SAN_ZHANG_RESULT || cmd == twslzmjSocketCmd.BROADCAST_ALL_HUAN_SAN_ZHANG){
            packetInfo = this.onHuanSanZhang(packet_id);
        }
        else if(cmd == twslzmjSocketCmd.BROADCAST_BANKER_FIRST_OPERATION){
            packetInfo = this.onFixBanker(packet_id);
        }
        else if(cmd == twslzmjSocketCmd.BROADCAST_USER_OPERATION){
            packetInfo = this.onOperation(packet_id);
        }
        else if(cmd == twslzmjSocketCmd.GRAB_CARD){
            packetInfo = this.onGrapCard(packet_id);
        }
        else if(cmd == twslzmjSocketCmd.BROADCAST_SETTLE || cmd == twslzmjSocketCmd.BROADCAST_RECONNECT_SETTLE){
            packetInfo = this.onSettleItem(packet_id);
        }
        else if(cmd == twslzmjSocketCmd.BROADCAST_HANDCARDS){
            packetInfo = this.onHandCards(packet_id);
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


    onOperationResult(packet_id?: number){
        let buffer = this.m_socket.getPbBuffer();
        let info  = Game.OperationResult.decode(<Uint8Array><unknown>buffer);
        return info;
    }
    
    onBuHuaZhaPai(packet_id?: number){
        let buffer = this.m_socket.getPbBuffer();
        let info  = Game.BuHuaZhaPai.decode(<Uint8Array><unknown>buffer);
        return info;
    }
    
    onHuanSanZhang(packet_id?: number){
        let buffer = this.m_socket.getPbBuffer();
        let info  = Game.HuanSanZhang.decode(<Uint8Array><unknown>buffer);
        return info;
    }

    onSettleItem(packet_id?: number){
        let buffer = this.m_socket.getPbBuffer();
        let info  = Game.SettleItem.decode(<Uint8Array><unknown>buffer);
        return info;
    }
    
    onHandCards(packet_id?: number){
        let buffer = this.m_socket.getPbBuffer();
        let info  = Game.HandCards.decode(<Uint8Array><unknown>buffer);
        return info;
    }


    onRollDice(packet_id: number): any {
        let buffer = this.m_socket.getPbBuffer();
        let info  = Game.RollDice.decode(<Uint8Array><unknown>buffer);
        return info;
    }


    onFixBanker(packet_id: number): any {
        let buffer = this.m_socket.getPbBuffer();
        let info  = Game.FixBanker.decode(<Uint8Array><unknown>buffer);
        return info;
    }


    onUpdatePlayerMoney(packet_id: number): any {
        let buffer = this.m_socket.getPbBuffer();
        let info  = Game.UpdatePlayerMoney.decode(<Uint8Array><unknown>buffer);
        return info;
    }

    onDriverClientVars(packet_id: number): any {
        let buffer = this.m_socket.getPbBuffer();
        let info  = Game.DriverClientVars.decode(<Uint8Array><unknown>buffer);
        return info;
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
        let info  = Game.Gang.decode(<Uint8Array><unknown>buffer);
        return info;
    }

    onReconnect(packet_id: number){
        let buffer = this.m_socket.getPbBuffer();
        let info  = Game.UserReconnect.decode(<Uint8Array><unknown>buffer);
        return info;
    }

    onBuhua(packet_id: number){
        let buffer = this.m_socket.getPbBuffer();
        let info = Game.BuHua.decode(<Uint8Array><unknown>buffer);
        return info;
    }

    onQuanFeng(packet_id:number){
        let buffer = this.m_socket.getPbBuffer();
        let info = Game.QuanfengInfo.decode(<Uint8Array><unknown>buffer);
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
        // let buffer = this.m_socket.getPbBuffer();
        // let info  = Game.OutCard.decode(<Uint8Array><unknown>buffer);
        // return info;
    }

    onGrapCard( pid ){
        let buffer = this.m_socket.getPbBuffer();
        let info  = Game.GrabCard.decode(<Uint8Array><unknown>buffer);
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
        let buffer = this.m_socket.getPbBuffer();
        let info  = Common.PlayerInfo.decode(<Uint8Array><unknown>buffer);
        return info;
    }

    onOperation(pid){
        let buffer = this.m_socket.getPbBuffer();
        let info  = Game.Operation.decode(<Uint8Array><unknown>buffer);
        return info;
    }

    onPackageAck(pid){
        let buffer = this.m_socket.getPbBuffer();
        let info  = Game.PackageAck.decode(<Uint8Array><unknown>buffer);
        return info;
    }

    onGameOver(pid){
        let buffer = this.m_socket.getPbBuffer();
        let info  = Common.GameState.decode(<Uint8Array><unknown>buffer);
        return info;
    }

    onDealCard(pid){
        let buffer = this.m_socket.getPbBuffer();
        let info  = Game.DealCard.decode(<Uint8Array><unknown>buffer);
        return info;
    }

    onStartGame(pid){
        let buffer = this.m_socket.getPbBuffer();
        let info  = Common.GameState.decode(<Uint8Array><unknown>buffer);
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
        let info :Game.UserLoginRoom = Game.UserLoginRoom.decode(<Uint8Array><unknown>buffer);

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



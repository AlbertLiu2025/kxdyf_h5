
import { log } from "cc";
import { SocketReader } from "framework/net/socket/SocketReader";
import { SocketData } from "framework/net/socket/SocketData";
import { PhpManager } from "framework/net/socket/PhpManager";
import { SocketCmd } from "framework/net/socket//SocketCmd";
import { Encrypt } from "framework/utils/Encrypto";


export class CommonSocketReader extends SocketReader {

    init() {
        this.s_severCmdFunMap = {};
    }

    //读取内容
    readPacket(pkg: SocketData, packet_id:number, cmd: number) {
        // console.log("commonSocketReader readPacket cmd:", cmd.toString(16));

        this.m_socket = pkg;

        let packetInfo = null;
        let isValidPacket = true;
    
        if (cmd == SocketCmd.RESPONSE_PHP_REQUEST) {
            packetInfo = this.onResponsePhpRequest( packet_id);
        }else if (cmd == SocketCmd.RESPONSE_PHP_REQUEST_NEW) { 
            packetInfo = this.onResponsePhpRequestNew( packet_id);
        }else if(cmd == SocketCmd.SERVER_HEART_RESPONSE){
            packetInfo = this.onHeartResponse( packet_id);
        }else{
            // let func = null;
            // let curObj = this;
            // while (curObj && curObj.s_severCmdFunMap) {
            //     func = curObj.s_severCmdFunMap[cmd];
            //     if (func) {
            //         break;
            //     }else{
            //         // curObj = curObj.super;
            //     }
            // }
    
            // if (typeof(func) == "function") {
            //     packetInfo = curObj[func](packet_id);
            // }else if (typeof(func) == "string") {
            //     let funcSelf = null;
            //     let curObj = this;
            //     while (curObj) {
            //         funcSelf = curObj[func];
            //         if (funcSelf) {
            //             break;
            //         }else{
            //             // curObj = curObj.super;
            //         }
            //     }
            //     if (funcSelf) {
            //         packetInfo = curObj[funcSelf](packet_id, cmd);
            //     }else{
            //         isValidPacket = false
            //     }
            // }else{
            //     isValidPacket = false;
            // }
        }

        if(packetInfo){
            return {packetInfo, isValidPacket};
        }
        return;
    }

    //心跳
    onHeartResponse( pid ){
        let info = {};
        return info
    }

    //@brief 读取PHP数据包 处理0x0024指令
    onResponsePhpRequest ( pid){
        let info = {};
    
        info['flag'] = this.m_socket.readInt();
        info['subCmd'] = this.m_socket.readInt();
        let jsonStr:string = this.m_socket.readString();
        info['jsonStr'] = Encrypt.JsonDecode(jsonStr);
    
        return info;
    }
    
    //@brief 读取PHP数据包
    onResponsePhpRequestNew (pid){
        let info = {};
        // this.m_socket.postion = 15;
        // console.log("commonSocketReader onResponsePhpRequestNew this.m_socket:", this.m_socket.toString());
        // console.log("commonSocketReader onResponsePhpRequestNew postion:", this.m_socket.postion);
        info['mid'] = this.m_socket.readInt();
        info['subCmd'] = this.m_socket.readInt();
        info['compressType'] = this.m_socket.readInt();
        info['compressInfo'] = this.m_socket.readString();
        // console.log("commonSocketReader onResponsePhpRequestNew info:", info);
        return info;
    }
}
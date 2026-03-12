
import { log } from "cc";
import { SocketWriter } from "framework/net/socket/SocketWriter";
import { SocketData } from "framework/net/socket/SocketData";
import { PhpManager } from "framework/net/socket/PhpManager";
import { SocketCmd } from "framework/net/socket//SocketCmd";
import { Encrypt } from "framework/utils/Encrypto";


export class CommonSocketWriter extends SocketWriter {

    init() {
        this.s_clientCmdFunMap = {
            [SocketCmd.SEND_PHP_REQUEST]:this.onSendPhpRequest,
            [SocketCmd.SEND_PHP_REQUEST_NEW]:this.onSendPhpRequestNew,
        };
    }

    //根据CMD写入内容
    writePacket(pkg: SocketData, packet_id:number, cmd: number, sendData:any) {
        // console.log("commonSocketWriter writePacket","cmd == 0x" , cmd.toString(16));
        // console.log("commonSocketWriter writePacket","sendData == " , sendData);
        this.m_socket = pkg;

        if (cmd == SocketCmd.SEND_PHP_REQUEST) {
            this.onSendPhpRequest(packet_id, sendData);
            return true;
        }else if (cmd == SocketCmd.SEND_PHP_REQUEST_NEW) {
            this.onSendPhpRequestNew(packet_id, sendData);
            return true;
        }else{
            let func = null;
            let curObj = this;
            while (curObj && curObj.s_clientCmdFunMap) {
                func = curObj.s_clientCmdFunMap[cmd];
                if (func) {
                    break;
                }else{
                    // curObj = curObj.super;
                    break;
                }
            }

            if (typeof(func) == "function") {
                this[func](packet_id, sendData);
                return true;
            }else if (typeof(func) == "string") {
                let funcSelf = null;
                let curObj = this;
                while (curObj) {
                    funcSelf = curObj[func];
                    if (funcSelf) {
                        break;
                    }else{
                        // curObj = curObj.super;
                        break;
                    }
                }
                if (funcSelf) {
                    this[funcSelf](packet_id, sendData, cmd);
                    return true;
                }
            }
        }
        return false;
    }


    //@brief 写PHP数据包 处理0x0023指令
    onSendPhpRequest(packetId:number, info){
        // let jsonstr = json.encode(info);
        let jsonstr:string = Encrypt.JsonEncode(info);
        let infoCmd:number = info.cmd ?? 0;
        this.m_socket.writeString(jsonstr);	
    }
    
    //@brief 写PHP数据包 先进行zip压缩，在Base64后进行传送
    onSendPhpRequestNew(packetId, info){
        let isNeedCompress:boolean = true;
        let jsonstr:string = Encrypt.JsonEncode(info);
        if (isNeedCompress) { 
            let {isSuccess,ret} = PhpManager.getInstance().compressPhpInfo(jsonstr);
            if (isSuccess) { 
                jsonstr = ret;
            }else{
                isNeedCompress = false;
            }
        } 
    
        let compressType:number = isNeedCompress ? 1 : 0;
        
        this.m_socket.writeInt(info.mid);
        this.m_socket.writeInt(info.cmd);
        this.m_socket.writeInt(compressType);//1压缩	
        this.m_socket.writeString(jsonstr);
    }
}
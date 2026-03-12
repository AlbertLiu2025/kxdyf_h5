
import { log } from "cc";
import { SocketHeadParser } from "../socketHeader/SocketHeadParser";
import { SocketData } from "./SocketData";
import { SocketInterface } from "./SocketInterface";
import { SocketCmd } from "./SocketCmd";


//socket协议内容读取基类
export class SocketReader{

    public m_socket: SocketData = null;
    public buffer: string = '';
    public s_severCmdFunMap = {};

    /**
     */
    constructor() {
        this.init();
    }

    init(){
        
    }

    //读取协议内容
    readPacket(pkg: SocketData, packet_id:number, cmd: number) {
        
        this.m_socket = pkg;

        let packetInfo = null;
        let isValidPacket = true;
    
        let func = null;
        let curObj = this;
        while (curObj && curObj.s_severCmdFunMap) {
            func = curObj.s_severCmdFunMap[cmd];
            if (func) {
                break;
            }else{
                // curObj = curObj.super;
                break
            }
        }
    
        if (typeof(func) == "function") {
            // curObj[func](packet_id);
            packetInfo = func(packet_id);
        }else if (typeof(func) == "string") {
            let funcSelf = null;
            let curObj = this;
            while (curObj) {
                funcSelf = curObj[func];
                if (funcSelf) {
                    break;
                }else{
                    // curObj = curObj.super;
                    break
                }
            }
            if (funcSelf) {
                packetInfo = curObj[funcSelf](self, packet_id);
            }else{
                isValidPacket = false
            }
        }else{
            isValidPacket = false;
        }
    
        if(packetInfo){
            return {packetInfo, isValidPacket};
        }
        return;
    }

}
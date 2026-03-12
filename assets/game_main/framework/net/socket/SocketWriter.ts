
import { log } from "cc";
import { SocketHeadParser } from "../socketHeader/SocketHeadParser";
import { SocketData } from "./SocketData";
import { SocketInterface } from "./SocketInterface";
import { SocketCmd } from "./SocketCmd";

//socket协议内容写入基类
export class SocketWriter{

    public m_socket: SocketData = null;
    public buffer: string = '';
    public s_clientCmdFunMap = {};

    /**
     */
    constructor() {
        this.init();
    }

    init(){

    }

    //根据CMD写入内容
    writePacket(pkg: SocketData, packet_id:number, cmd: number, sendData:any) {
        
        this.m_socket = pkg;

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
            func(packet_id, sendData);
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
        return false;
    }

}
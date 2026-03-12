import { Component, Tween, _decorator, log, tween } from "cc";
import { macro } from "cc";
import {SocketHandlersStack} from "./SocketHandlersStack";
const { ccclass, property } = _decorator;

export class SocketHandlerBase extends Component {
    protected s_socketCmdFuncMap = {};
    protected m_hasDestroyed:boolean = false;

    public constructor(){
        super();
        // console.log("SocketHandlerBase constructor ~~~~~~~~~~~~~~")
        this._addSocketHandler();
    }

    ___removeSocketHandler (){
        this.m_hasDestroyed = true;     
        this._removeSocketHandler();
    }

    onReceivePacket(obj, cmd, data){
        
        // console.log("onReceivePacket cmd:0x", cmd.toString(16), "data:", data);
        // console.log("onReceivePacket ", "this.m_hasDestroyed:", obj.m_hasDestroyed);
        if (obj.m_hasDestroyed) {
            //如果对象已经被释放，则不再接受消息s_socketCmdFuncMap
            return;
        }

        let func = null;
        let curObj = obj;
        // console.log("onReceivePacket s_socketCmdFuncMap:", obj.s_socketCmdFuncMap);
        // while (curObj) {
            // func = curObj.s_socketCmdFuncMap[cmd];
            // if (func) {
            //     break;
            // }else{
            //     // curObj = curObj.super;
            // }
        // }
        
        func = curObj.s_socketCmdFuncMap[cmd];

        if (func) {
            if (typeof(func) == "function") {
                // return true,func(self,...);
                // console.log("onReceivePacket~~~~~~~~~~~~~~")
                func(data);
                return true;
            }else if (typeof(func) == "string") {
                let funcSelf = null;
                let curObj = obj;
                // while (curObj) {
                    funcSelf = curObj[func];
                    if (funcSelf) {
                        funcSelf(curObj, data);
                        return true;
                    }
                        // break;
                //     }else{
                //         // curObj = curObj.super;
                //     }
                // }
                // if (funcSelf) {
                    // return true,funcSelf(self,...);
                // }
            }
        }

        return;
    }

    _addSocketHandler(){
        // console.log("SocketHandlerBase _addSocketHandler ~~~~~~~~~~~~~~")
        SocketHandlersStack.getInstance().add(this,this.onReceivePacket);
    }

    //对象有可能不会立即从队列中释放掉
    _removeSocketHandler (){
        SocketHandlersStack.getInstance().remove(this);
    }
    // static 
}

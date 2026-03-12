import { Component, Tween, _decorator, log, tween } from "cc";
import { macro } from "cc";
const { ccclass, property } = _decorator;

export class SocketHandlersStack {
    protected s_socketCmdFuncMap = [];
    protected m_isDispathing:boolean = false;
    private static m_instance: SocketHandlersStack;
    protected m_handlerMap = [];
    protected m_add = [];
    protected m_remove = [];
    protected m_sequence:number = 0;

    constructor(){
        this._resetSequence();
    }

    // destroy (){
    //     this.m_hasDestroyed = true;     
    //     this._removeSocketHandler();
    // }

    public static getInstance():SocketHandlersStack{
        if(SocketHandlersStack.m_instance == null){
            SocketHandlersStack.m_instance = new SocketHandlersStack();
        }
        return SocketHandlersStack.m_instance;
    }

    public static releaseInstance(){
        console.log("socketHandlersStack releaseInstance");
        if(SocketHandlersStack.m_instance){
            SocketHandlersStack.m_instance = null;
        }
    }

    add (obj,func){
        if (obj == null || func == null) {
            return;
        }

        let temp = {};
        temp['obj'] = obj;
        temp['func'] = func;

        if (this.m_isDispathing) {
            temp['time'] = this._getSequence();
            this.m_add.push(temp);
        }else {
            if (! this._checkExist(obj)) {
                this.m_handlerMap.push(temp);
            }
        }
        // console.log("add this.m_handlerMap:", this.m_handlerMap);
    }

    remove(obj){
        if (obj == null) {
            return;
        }

        if (this.m_isDispathing) {
            let temp = {};
            temp['obj'] = obj;
            temp['time'] = this._getSequence();
            this.m_remove.push(temp);
        }else{
            let index = this._getIndex(obj);
            if (index !== -1) { 
                this.m_handlerMap.splice(index,1);
            }
        } 
    }

    handlePacket(cmd, data){
        if (cmd == null) {
            return;
        }

        this.m_isDispathing = true;

        let isHandle = false;
        // console.log("handlePacketthis.m_handlerMap:", this.m_handlerMap);
        for (let k in this.m_handlerMap) {
            let v = this.m_handlerMap[k];
            if (v !== null){
                if (v.obj && (typeof(v.func) == "function") && (! this._hasRemoved(v.obj))) { 
                    let func = v.func;
                    let obj = v.obj;
                    let flag = v.func(obj, cmd,data);
                    // console.log("handlePacket flag:", flag);
                    if (flag) { 
                        isHandle = true;
                    } 
                } 
            }
        }

        this.m_isDispathing = false;

        this._cleanup();

        return isHandle;
    }

    _hasRemoved( obj){
        for (let k in this.m_remove) {
            let v = this.m_remove[k];
            if (v !== null){
                if (v.obj == obj) {
                    return true;
                }
            }
        }

        return false;
    }

    _getSequence(){
        this.m_sequence = this.m_sequence + 1;
        return this.m_sequence;
    }

    _resetSequence (){
        this.m_sequence = 0; //序列号,用于区分操作的先后顺序
    }

    _cleanup (){
        this._resetSequence();
        this._kickUselessValue();

        if (this.m_remove.length > 0) { 
            for (let k in this.m_remove) { 
                let v = this.m_remove[k];
                let index = this._getIndex(v.obj);
                if (index !== -1) { 
                    this.m_handlerMap.splice(index, 1);
                } 
            } 
        } 
        this.m_remove = [];

        if (this.m_add.length > 0) {
            for (let k in this.m_add) { 
                let v = this.m_add[k];
                if (v !== null){
                    if (! this._checkExist(v.obj)) {
                        this.m_handlerMap.push(v);
                    }
                }
            } 
        } 
        this.m_add = [];
    }

    _kickUselessValue (){
        let tempInRemove = [];
        let tempInAdd = [];

        //判断哪些值是无用的
        if (this.m_remove.length > 0 && this.m_add.length > 0) {
            for (let k in this.m_remove) {
                let remove = this.m_remove[k];
                if (remove !== null){
                    for (let kk in this.m_add) {
                        let add = this.m_add[kk];
                        if (add !== null){
                            if (remove.obj == add.obj) {
                                if (remove.time > add.time) {
                                    //表明先add再remove，代表add是无效的
                                    tempInAdd.push(add);
                                }else{
                                    //表明先remove再add，代表remove是无效的
                                    tempInRemove.push(remove);
                                }
                            }
                        }
                    }
                }
            }
        }

        //去掉无用的值
        for (let k in tempInRemove) {
            let v = tempInRemove[k];
            if (v !== null){
                for (let index=this.m_remove.length; index >= 1; index++) {
                    if (this.m_remove[index] == v) {
                        this.m_remove.splice(index, 1);
                    }
                }
            }
        }

        //去掉无用的值
        for (let k in tempInAdd) {
            let v = tempInAdd[k];
            if (v !== null){
                for (let index=this.m_add.length; index >= 1; index--) {
                    if (this.m_add[index] == v) {
                        this.m_add.splice(index, 1);
                    }
                }
            }
        }    
    }

    _getIndex (obj):number{
        for (let k in this.m_handlerMap) { 
            let v = this.m_handlerMap[k];
            if (v !== null){
                if (v.obj == obj) {
                    return Number(k);
                }
            }
        }

        return -1;
    }

    _checkExist (obj):boolean{
        return this._getIndex(obj) !== -1;
    }
}

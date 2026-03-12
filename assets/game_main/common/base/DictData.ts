import { _decorator, Button, Component, Node, Sprite } from 'cc';
import { EventDispatcher } from 'framework/event/EventDispatcher';
import {SocketHandlerBase} from "common/net/socket/SocketHandlerBase"
import { LocalStorage } from 'framework/localStorage/LocalStorage';
import { Encrypt } from "framework/utils/Encrypto";
const { ccclass, property } = _decorator;
//磁盘数据Util
@ccclass('DictData')
export class DictData extends SocketHandlerBase {

    _eventFuncMap:Object = null;

    _popupId:number = 0;
    showing: boolean;
    m_isTouched:boolean = false;

    constructor(){
        super();
    }

    //virtual
    loadDictData(){
        //body
    }

    //virtual
    saveDictData(){
        //body 
    }
    //virtual
    updateMemData (data:any){
        //body 
    }

    updateData (hasUpdate:boolean, data:any){
        this.m_isTouched = true;
        if (hasUpdate !== true){
            return;
        }
        this.updateMemData(data);
        this.saveDictData();
    }

    saveData(key:string, data:any){
        LocalStorage.set(key, data);
    }

    loadData(key:string, value?:any):string{
        let ret = LocalStorage.get(key, value);
        ret = ret || "";
        return ret;
    }
}



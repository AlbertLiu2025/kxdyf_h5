/**
 * 
 * @FileName: DataInterfaceBase.ts
 * @ClassName: DataInterfaceBase
 * @Author: windliujie
 * @CreateDate: Fri Mar 29 2024 16:53:53 GMT+0800 (中国标准时间)
 * @FilePath: db://assets/game_main/common/base/DataInterfaceBase.ts
 * @Description: 
 * 
 */

import {DictData} from "./DictData"

export class DataInterfacePool{
    
    private static m_instance: DataInterfacePool;
    m_interfaceMap = [];

    constructor() {
    }
    
    public static getInstance():DataInterfacePool{
        if(DataInterfacePool.m_instance == null){
            DataInterfacePool.m_instance = new DataInterfacePool();
        }
        return DataInterfacePool.m_instance;
    }

    public static releaseInstance(){
        console.log("DataInterfacePool releaseInstance");
        if(DataInterfacePool.m_instance){
            // LoginLogic.clear()
            // document.removeEventListener("visibilitychange",DataInterfacePool.m_instance.onVisibilitychange)
            DataInterfacePool.m_instance = null;
        }
    }
    
    addDataInterface ( dataInterface){
        if (!dataInterface) {
            return;
        }

        if (this.__getDataInterfaceIndex(dataInterface) == -1) {
            this.m_interfaceMap.push(dataInterface);
        }
    }

    removeDataInterface ( dataInterface){
        if (!dataInterface) {
            return;
        }

        let index:number = this.__getDataInterfaceIndex(dataInterface);
        if (index !== -1) {
            this.m_interfaceMap.splice(index, 1);
        }
    }

    clearObserver (observerObj){
        if (!observerObj) {
            return;
        }

        for (let k in this.m_interfaceMap){
            let v = this.m_interfaceMap[k]
            if (v) {
                v.clearObserver(observerObj);
            }
        }
    }

    __getDataInterfaceIndex (dataInterface):number{
        for (let k in this.m_interfaceMap) {
            let v = this.m_interfaceMap[k];
            if (v == dataInterface) {
                return Number(k);
            }
        }

        return -1;
    }
}

export class DataInterfaceBase extends DictData{
    m_observerMap = [];
    constructor() {
        super();
    }
    
    cleanup (){
        //subclass override me if need
    }

    ctorOperation (){
        DataInterfacePool.getInstance().addDataInterface(this);
        this.initData();
        // this.loadData();
    }

    protected onDestroy?(): void{
        DataInterfacePool.getInstance().removeDataInterface(this);
    }

    initData (){
    }

    //@brief 设置监听器，level 为0
    setObserver ( observerObj){
        if (!observerObj) {
            return;
        }

        if (this.__getObserverIndex(observerObj) == -1) {
            let item = {
                obj : observerObj,
                level : 0,
            }

            this.m_observerMap.push(item);
        }
    }

    //@brief 设置优先级监听器
    //@param priorityLevel:优先级,默认为1
    setObserverPriority( observerObj, priorityLevel){
        if (!observerObj) {
            return;
        }

        if (this.__getObserverIndex(observerObj) == -1) {
            let item = {
                obj : observerObj,
                level : Number(priorityLevel),
            }

            this.m_observerMap.push(item);
        }
    }

    //#issue FIXME later, this should have a base class that auto call clearObserver to avoid forget call it
    clearObserver (observerObj){
        if (!observerObj) {
            return;
        }

        let index:number = this.__getObserverIndex(observerObj);
        if (index !== -1) {
            this.m_observerMap.splice(index,1);
        }
    }

    __getObserverIndex ( observerObj):number{
        for (let k in this.m_observerMap) {
            let v = this.m_observerMap[k];
            if (v && v.obj == observerObj) {
                return Number(k);
            }
        }

        return -1;
    }

    //@brief 通知观察者们
    //@note 如果监听器设置的level大于0，并且返回值为true，则会停止分发事件
    notify(func, data?:any){
        data = data || {};
        let observers = this.__sortObserversByLevel(this.m_observerMap);
        for (let k in observers) {
            let observer = observers[k];
            let obj = observer.obj;
            if(obj && obj[func] && this.__isExist(obj)) {
                let isBreak = obj[func](data);
                if (isBreak && Number(observer.level) > 0) {
                    console.log("DataInterfaceBase.notify excuse break ~~");
                    break;
                }
            }
        }
    }

    __isExist ( obj):boolean{
        for (let k in this.m_observerMap) {
            let v = this.m_observerMap[k]
            if (v &&v.obj == obj) {
                return true;
            }
        }

        return false;
    }

    __sortObserversByLevel ( observerMap){
        // observerMap = table.verify(observerMap);
        observerMap.sort( function(a, b){
                if (a && b) {
                    return a.level > b.level;
                }
            }
        );

        let ret = [];
        for(let k in observerMap) {
            let v = observerMap[k];
            ret.push(v);
        }

        return ret;
    }

    getObserverMap (){
        return this.m_observerMap;
    }

    setObserverMap (newObserverMap){
        this.m_observerMap = newObserverMap;
    }

    resetData (){
        DataInterfacePool.getInstance().removeDataInterface(this);
        this.ctorOperation();
    }
}
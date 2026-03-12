import { _decorator, Component, EventTarget } from 'cc';
const { ccclass } = _decorator;
const eventTarget = new EventTarget();

@ccclass("EventDispatcher")
export class EventDispatcher  {

    public static register(ev, func, obj) {
        eventTarget.on(ev, func, obj );
    }

    public static unregister(ev, func, obj) {
        eventTarget.off(ev, func, obj );
    }

    public static targetOff(target) {
        eventTarget.targetOff(target);
    }

    public static dispatch(ev,...args: any[]) {
        eventTarget.emit(ev,args);
    }

    static unRegisterAllEventByTarget(target: any) {
        eventTarget.removeAll(target);
    }

    //注册监听事件
    static registerEvent(m: Object) {
        if(m != null){
            for(let k in m){
                let ev = parseInt(k);
                this.register(ev,m[k][0],m[k][1]);
            }
        }
    }

	//取消事件监听
    static unRegisterEvent(m: any) {
        if(m != null){
           this.unRegisterAllEventByTarget(m)
        }

    }

}
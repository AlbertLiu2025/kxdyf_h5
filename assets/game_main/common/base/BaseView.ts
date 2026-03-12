import { log } from 'cc';
import { _decorator, Button, Component, Node, Sprite } from 'cc';
import { EventDispatcher } from 'framework/event/EventDispatcher';


const { ccclass, property } = _decorator;

@ccclass('BaseView')
export class BaseView extends Component {

    _eventFuncMap:Object = null


    protected onLoad(): void {
        
    }

    __preload() {
        this.registerEvents();
    }

    initEvents() {
    }

    registerEvents() {
        this.initEvents()
        if(this._eventFuncMap != null) {
            EventDispatcher.registerEvent(this._eventFuncMap)
        } 
    }

    protected start() {
        
    }

    protected onDestroy(): void {
        // log('BaseView.onDestroy')
        EventDispatcher.unRegisterAllEventByTarget(this)
    }

    protected update(deltaTime: number) {
        
    }
}



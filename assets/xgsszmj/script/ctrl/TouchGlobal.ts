import { EventTouch } from 'cc';
import { _decorator, Component, Node } from 'cc';
import { BaseView } from 'common/base/BaseView';
import { xgsszmjEvent } from '../config/xgsszmjEvent';
import { EventDispatcher } from 'framework/event/EventDispatcher';
const { ccclass, property } = _decorator;

@ccclass('TouchGlobal')
export class TouchGlobal extends BaseView {

    protected onLoad(): void {
        this.node.on(Node.EventType.TOUCH_START,this.touchStart,this);
        this.node.on(Node.EventType.TOUCH_MOVE,this.touchMove,this);
        this.node.on(Node.EventType.TOUCH_END,this.touchEnd,this);
        this.node.on(Node.EventType.TOUCH_CANCEL,this.touchCancel,this);
    }

    protected onDestroy(): void {
        this.node.off(Node.EventType.TOUCH_START,this.touchStart,this);
        this.node.off(Node.EventType.TOUCH_MOVE,this.touchMove,this);
        this.node.off(Node.EventType.TOUCH_END,this.touchEnd,this);
        this.node.off(Node.EventType.TOUCH_CANCEL,this.touchCancel,this);
    }

    protected touchStart(event: EventTouch){
        event.preventSwallow = true;
    }

    protected touchMove(event: EventTouch){
        event.preventSwallow = true;
    }

    protected touchEnd(event: EventTouch){
        event.preventSwallow = true;
        EventDispatcher.dispatch(xgsszmjEvent.TOUCH_GLOBAL);
    }

    protected touchCancel(event: EventTouch){
        event.preventSwallow = true;
    }
}



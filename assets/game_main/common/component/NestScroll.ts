import { _decorator, Component, EventTouch, log, Node, Slider, XrUIPressEventType, ViewGroup, NodeEventType } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('NestScroll')
export class SliderEx extends ViewGroup {

    start() {
        this.node.on(NodeEventType.TOUCH_START, this._onTouchBeganCa, this, true);
    }

    private _onTouchBeganCa(event: EventTouch) {
        
    }

    protected onDestroy(): void {
        this.node.off(NodeEventType.TOUCH_START, this._onTouchBeganCa, this, true)
    }
}




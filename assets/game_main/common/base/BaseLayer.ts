import { _decorator, Button, Component, Node, Sprite } from 'cc';
import { EventDispatcher } from 'framework/event/EventDispatcher';
import { BaseView } from './BaseView';
import { log } from 'cc';
import { g_PopupManager, PopupManager } from './PopupManager';
import { TransitionAnim } from 'common/component/TransitionAnim';
import { EventTouch } from 'cc';


const { ccclass, property } = _decorator;

//适用于没有弹出动画的界面展示
@ccclass('BaseLayer')
export class BaseLayer extends BaseView {


    _popupId:number = 0;
    showing: boolean;

    @property
    isTouchOtherClose :boolean = true;

    @property
    isTouchThrough :boolean = false; //是否点击穿透

    protected onLoad(): void {
        super.onLoad();
        let n_mask = this.node.getChildByName("mask")
        if(n_mask && this.isTouchOtherClose){
            n_mask.on(Node.EventType.TOUCH_START,this.touchStart,this)
            n_mask.on(Node.EventType.TOUCH_MOVE,this.touchMove,this)
            n_mask.on(Node.EventType.TOUCH_END,this.touchEnd,this)
        }
    }

    protected touchStart(event:EventTouch){
        if(this.isTouchThrough)
            event.preventSwallow = true;
    }

    protected touchMove(event:EventTouch){
        if(this.isTouchThrough)
            event.preventSwallow = true;
    }

    protected touchEnd(event:EventTouch){
        if(this.isTouchThrough)
            event.preventSwallow = true;
        this.hidden();
    }


    setPopupId(popupId: number) {
        this._popupId = popupId;
    }

    getPopupId() {
        return this._popupId;
    }

    protected start() {
    }

    protected update(deltaTime: number) {
    }

    show(arg?: any) {

    }

    protected onDestroy(): void {
        super.onDestroy();

        let n_mask = this.node.getChildByName("mask")
        if(n_mask && this.isTouchOtherClose)
        n_mask.off(Node.EventType.TOUCH_END,this.hidden,this)
    }

    async hidden() {
        this.node.destroy();
    }
}



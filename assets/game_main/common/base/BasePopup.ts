import { _decorator, Button, Component, Node, Sprite } from 'cc';
import { EventDispatcher } from 'framework/event/EventDispatcher';
import { BaseView } from './BaseView';
import { log } from 'cc';
import { g_PopupManager, PopupManager } from './PopupManager';
import { TransitionAnim } from 'common/component/TransitionAnim';


const { ccclass, property } = _decorator;

@ccclass('BasePopup')
export class BasePopup extends BaseView {

    _eventFuncMap:Object = null;

    _popupId:number = 0;
    showing: boolean;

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
        this.showing = true
        console.log('BasePopup.show', this.name)
        let trsAnim: TransitionAnim = this.getComponent(TransitionAnim)
        if (trsAnim) {
            trsAnim.showEnter()
        }
        this.node.active = true
        PopupManager.addShowingPop(this)
    }

    protected onDestroy(): void {
        PopupManager.removeLayer(this)
        super.onDestroy();
    }

    async hidden( isDestroy: boolean = false ) {
        this.showing = false
        PopupManager.removeShowingPop(this)
        let trsAnim: TransitionAnim = this.getComponent(TransitionAnim)
        if (trsAnim) {
            await trsAnim.showExit()
        }
        this.node.active = this.showing

        if(isDestroy)
            this.node.destroy()
    }
}



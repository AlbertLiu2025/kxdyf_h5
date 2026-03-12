import { log } from 'cc';
import { tween } from 'cc';
import { _decorator, Component, Node } from 'cc';
import { BasePopup } from 'common/base/BasePopup';
const { ccclass, property } = _decorator;

@ccclass('PopupTest')
export class PopupTest extends BasePopup {
    start() {
        setTimeout(function () {
            this.node.destroy();
          }.bind(this), 3000);

    }

    update(deltaTime: number) {
        
    }

    show(arg) {
        log(arg)
    }
}



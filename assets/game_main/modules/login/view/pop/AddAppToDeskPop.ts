import { Button } from 'cc';
import { EditBox } from 'cc';
import { Layout } from 'cc';
import { Label } from 'cc';
import { _decorator, Component, Node } from 'cc';
import { BasePopup } from 'common/base/BasePopup';
import { LogicEvent } from 'common/event/LogicEvent';
import { LoginCtr } from '../../control/LoginCtr';
import { Color } from 'cc';
import { EventDispatcher } from 'framework/event/EventDispatcher';
import { sys } from 'cc';
import { PopupManager } from 'common/base/PopupManager';
import { PopupId } from 'common/data/config/PopupConfig';
import { log } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('AddAppToDeskPop')
export class AddAppToDeskPop extends BasePopup {



    // 男士背景
    @property(Node)
    NodeIosBg: Node = null!;

    // 女士背景
    @property(Node)
    NodeGoogleBg: Node = null!;



    protected onLoad(): void {
    }

    
    start() {
        
       // log('AddAppToDeskPop',sys.platform)
        //log('sys.browserType=',sys.browserType)
        if(sys.Platform.IOS == sys.platform) {
            this.NodeIosBg.active = true
            this.NodeGoogleBg.active = false
        } else if(sys.platform == sys.Platform.MOBILE_BROWSER ) {
           
            if(sys.browserType ==sys.BrowserType.CHROME) {
                this.NodeIosBg.active = false
                this.NodeGoogleBg.active = true
            } else {
                this.node.active = false
                setTimeout(() => {
                    this.onClickClose()
                }, 10);
            }

            
        } else {
            this.node.active = false
            setTimeout(() => {
                this.onClickClose()
            }, 10);
        }
    }

    onClickClose() {  
        //this.hidden()
        PopupManager.destroyLayer(PopupId.ADD_APP_TO_DESK)
    }


    update(deltaTime: number) {  
    }

    show(arg?: any[]) {
        super.show()
    }

    onClickEnter() {  

    }

}



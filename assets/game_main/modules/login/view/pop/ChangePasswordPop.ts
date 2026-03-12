/**
 * 
 * @FileName: CustomComponent.ts
 * @ClassName: CustomComponent
 * @Author: kuovane
 * @CreateDate: Tue Mar 05 2024 10:16:25 GMT+0800 (中国标准时间)
 * @FilePath: db://assets/game_main/modules/login/view/pop/CustomComponent.ts
 * @Description: 
 * 
 */

import { _decorator, Component, Node } from 'cc';
import { BasePopup } from 'common/base/BasePopup';
import { PopupManager } from 'common/base/PopupManager';
import { PopupId } from 'common/data/config/PopupConfig';
import { LogicEvent } from 'common/event/LogicEvent';
import { EventDispatcher } from 'framework/event/EventDispatcher';
const { ccclass, property } = _decorator;

@ccclass('ChangePasswordPop')
export class ChangePasswordPop extends BasePopup {


    loginArgs:any;
    protected onLoad(): void {
    }

    
    start() {
        
    }

    onClickClose() {  
        this.hidden()
        EventDispatcher.dispatch(LogicEvent.LOGIN_SIGN_IN,this.loginArgs[0],this.loginArgs[1],this.loginArgs[2],this.loginArgs[3],this.loginArgs[4])
        PopupManager.destroyLayer(PopupId.FIND_PASSWORD)
        
    }


    update(deltaTime: number) {  
    }

    show(arg?: any[]) {
        super.show()

        this.loginArgs = arg[0];
    }


}



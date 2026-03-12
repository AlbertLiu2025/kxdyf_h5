/**
 * 
 * @FileName: CustomTypeScript.ts
 * @ClassName: CustomTypeScript
 * @Author: kuovane
 * @CreateDate: Wed Feb 28 2024 17:09:38 GMT+0800 (中国标准时间)
 * @FilePath: db://assets/game_main/modules/login/view/pop/LoginGameServicePop.ts
 * @Description: 
 * 
 */

import { Button } from 'cc';
import { EditBox } from 'cc';
import { Layout } from 'cc';
import { Label } from 'cc';
import { _decorator, Component, Node } from 'cc';
import { BasePopup } from 'common/base/BasePopup';
import { LogicEvent } from 'common/event/LogicEvent';
import { LoginCtr } from '../../control/LoginCtr';
import { Color } from 'cc';
import { PopupManager } from 'common/base/PopupManager';
import { PopupId } from 'common/data/config/PopupConfig';
import { ToastManager } from 'common/manager/ToastManager';
import { LoginRegister } from './LoginRegister';
import { instantiate } from 'cc';
import { Prefab } from 'cc';
import { PhoneItem } from './PhoneItem';
import { RegisterConfig } from 'modules/login/data/LoginConfig';
import { ScrollView } from 'cc';
import { EmailItem } from './EmailItem';
import { log } from 'cc';
import { Localization } from 'common/localization/Localization';
import { UITransform } from 'cc';
import { Vec3 } from 'cc';
import { tween } from 'cc';
import { Tween } from 'cc';
import { easing } from 'cc';
import { Sprite } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('LoginGameServicePop')
export class LoginGameServicePop extends BasePopup {
    
    start() {

    }

    update(deltaTime: number) {  
 
     
    }

    onClickClose() {  
        this.hidden()
    }

}



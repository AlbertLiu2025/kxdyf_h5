import { _decorator, log} from 'cc';
import { EventDispatcher } from 'framework/event/EventDispatcher';
import { BaseView } from './BaseView';
import { LogicEvent } from 'common/event/LogicEvent';
import { ISceneLaunchedData } from './SceneManager';

const { ccclass, property } = _decorator;

@ccclass('BaseScene')
export class BaseScene extends BaseView {

    public m_sceneLaunchData:ISceneLaunchedData = null;

 
    registerEvents() {
        super.registerEvents();
        EventDispatcher.register(LogicEvent.SCENE_TRANSFER_PARAMS,this.OnSceneLaunched,this)
    }

    //场景切换传参
    OnSceneLaunched(data){
        this.m_sceneLaunchData = data;
    }

    start() {
        
    }

    update(deltaTime: number) {
        
    }
}



import { _decorator, Component, log, Node } from 'cc';

import { EventDispatcher } from 'framework/event/EventDispatcher';
import {  PopupManager } from 'common/base/PopupManager';
import { PopupId } from 'common/data/config/PopupConfig';
import { BaseScene } from 'common/base/BaseScene';
import { LogicEvent } from 'common/event/LogicEvent';
import { EditBox } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('TestScene')
export class TestScene extends BaseScene {

    @property(EditBox)
    ed_test:EditBox = null; 

    initEvents(){
        this._eventFuncMap =  Object.create(null);
        this._eventFuncMap[LogicEvent.EVENT_TEST] = [this.onEventTest,this]
    }


    start() {
        // log("event test 1");
        // EventDispatcher.dispatch(LogicEvent.EVENT_TEST)
        // log("event test 2");
        // EventDispatcher.unRegisterAllEventByTarget(this)
        // log("event test 3");
        // EventDispatcher.dispatch(LogicEvent.EVENT_TEST)
        // log("event test 4");

        // setTimeout(function () {
        //     EventDispatcher.dispatch(LogicEvent.EVENT_TEST)
        //   }.bind(this), 4000);

        // this.ed_test.node.active = false;
        // this.scheduleOnce(()=>{
        // this.ed_test.node.active = true;
        // })

    }

    update(deltaTime: number) {
        
    }

    async onEventTest(){
        log("onEventTest");
        // let pop = await PopupManager.show(PopupId.TEST,123)
        // log("2222222222222", pop)
        
    }
}



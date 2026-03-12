import { Button } from 'cc';
import { EditBox } from 'cc';
import { Toggle } from 'cc';
import { ScrollView } from 'cc';
import { log } from 'cc';
import { tween } from 'cc';
import { math } from 'cc';
import { Color } from 'cc';
import { Layout } from 'cc';
import { Label } from 'cc';
import { _decorator, Component, Node } from 'cc';
import { BasePopup } from 'common/base/BasePopup';
import { LogicEvent } from 'common/event/LogicEvent';
import { ToastManager } from 'common/manager/ToastManager';
import { EventDispatcher } from 'framework/event/EventDispatcher';
import { CheckCodeData } from 'modules/login/data/CheckCodeData';
const { ccclass, property } = _decorator;

@ccclass('EmailItem')
export class EmailItem extends Component {

    @property(Label)
    LabelEmail: Label = null!;


    
    @property(Node)
    nodeSelect: Node = null!;

    emailSuffix : string = "";
  
    _cbObj: any;
    _cbFunc: any;


    protected onLoad(): void { 
    }

    getStr(){
        return this.emailSuffix
    }

    setCallback(obj: any, cb: any ) {  
        this._cbObj = obj;
        this._cbFunc = cb;
    }

    onClickSelect() {  
        this._cbFunc(this._cbObj) 
        log('onClickEmailArrow');
    }

    showSelectBg(bShow : boolean) {
        this.nodeSelect.active = bShow
    }
    setData(name: string) {
        this.emailSuffix = name
    
        this.LabelEmail.string = this.emailSuffix
    }

    start() {
        
    }

    update(deltaTime: number) {
        
    }
}



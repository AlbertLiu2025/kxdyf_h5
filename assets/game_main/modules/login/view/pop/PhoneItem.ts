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

@ccclass('PhoneItem')
export class PhoneItem extends Component {
    @property(Label)
    LabelPhonePre: Label = null!;


    @property(Node)
    nodeSelect: Node = null!;

    countryName : string = "";
    countryNum : number = 86;
    
    _cbObj: any;
    _cbFunc: any;

    protected onLoad(): void {  
    }

    setCallback(obj: any, cb: any ) {  
     this._cbObj = obj;
     this._cbFunc = cb;
    }

    getStr(){
        return "+"+this.countryNum
    }

    onClickSelect() {   
          this._cbFunc(this._cbObj)
          this.showSelectBg(true)
        log('onClickEmailArrow');
    }

    showSelectBg(bShow : boolean) {
        this.nodeSelect.active = bShow
    }

    setData(name: string, num: number) {
        this.countryNum = num
        this.countryName = name
        this.LabelPhonePre.string = "+" + num +"  "+this.countryName
    }

    start() {
        this.nodeSelect.active = false
    }

    update(deltaTime: number) {
        
    }
}



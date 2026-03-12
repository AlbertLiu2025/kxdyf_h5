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
import { gAccountData } from 'common/data/AccountData/AccountData';
import { sys } from 'cc';
import { NodeUtils } from 'framework/utils/NodeUtil';
import { Vec3 } from 'cc';
import { tween } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('RegisterSuccessPop')
export class RegisterSuccessPop extends BasePopup {


    //  输入框
    @property(EditBox)
    EditBoxName: EditBox = null!;
    

    // 进入
    @property(Button)
    BtnEnter: Button = null!;

    // 男士
    @property(Button)
    BtnBoy: Button = null!;


    // 女士
    @property(Button)
    BtnGirl: Button = null!;


    // 进入游戏
    @property(Label)
    LabelEnter: Label = null!;

    // 男士
    @property(Label)
    LabelBoy: Label = null!;
    
    // 女士
    @property(Label)
    LabelGirl: Label = null!;


    // 男士背景
    @property(Node)
    NodeBoyBg: Node = null!;

    // 女士背景
    @property(Node)
    NodeGirlBg: Node = null!;


        
    //  initEvents() {
    //      this._eventFuncMap =  Object.create(null);
    //      this._eventFuncMap[LogicEvent.CHANGE_NAME_SUCCESS] = [this.onEventRegister,this]
        
    //  }

    registerEditBox() {
        this.EditBoxName.node.on('editing-did-began', this.editBoxBegan, this);
    }
   
    editBoxBegan() {
         NodeUtils.updateEditBoxs()
     }
    protected onLoad(): void {
        this.registerEditBox()
    }

    
    start() {
        this.onClickGirl()
       
    }

    update(deltaTime: number) {  
        this.EditBoxName._impl['_updateMatrix']()

    }
    private showEnterAnim() {
        this.node.scale = new Vec3(0.8,0.8,0.8)
        tween(this.node)
        .to(0.15, { scale:Vec3.ONE},{easing:'sineOut'})
        .start();
    }

    show(arg?: any[]) {
        super.show(arg)
        this.showEnterAnim();
        this.EditBoxName.string = gAccountData.nick? gAccountData.nick : '';
    }

    

    onClickEnter() {  
        // this.BtnBoy.enabled = false;
        // this.BtnGirl.enabled = false;
        // this.BtnEnter.enabled = false;
        let isBoy = this.NodeBoyBg.active == true;
        if(isBoy) {
            gAccountData.icon = 'resources@default_male'
        } else {
            gAccountData.icon = 'resources@default_female'
        }
        sys.localStorage.setItem(gAccountData.uid +"icon",gAccountData.icon)
        
        EventDispatcher.dispatch(LogicEvent.LOGIN_CHANGE_NAME_AND_ENTER,isBoy,this.EditBoxName.string);
        this.hidden()
    }

    onClickBoy() {  
        this.NodeBoyBg.active = true;
        this.NodeGirlBg.active = false;
        this.LabelBoy.color = new Color(189,195,215);
        this.LabelGirl.color = new Color(83,88,109);
    }

    onClickGirl() {  
        this.NodeBoyBg.active = false;
        this.NodeGirlBg.active = true;
        this.LabelBoy.color = new Color(83,88,109);
        this.LabelGirl.color = new Color(189,195,215);
    }

}



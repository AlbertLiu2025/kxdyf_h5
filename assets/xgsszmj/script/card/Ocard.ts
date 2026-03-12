import { _decorator, Component, Node } from 'cc';
import { CardBase, E_CARD_TYPE } from 'common/base/mahjong/CardBase';
import { xgsszmjEvent } from '../config/xgsszmjEvent';
const { ccclass, property } = _decorator;

@ccclass('Ocard')
export class Ocard extends CardBase {

    private m_maskNode: Node = null;

    private n_bg:Node = null;
    private n_value:Node = null;

    onLoad(){
        super.onLoad();
        this.findMask();
        this.n_bg = this.node.getChildByName("bg");
        this.n_value = this.node.getChildByName("value");
        if(!this.n_bg)
            this.n_bg = this.node.getChildByPath("child/bg");

        if(!this.n_value)
            this.n_value = this.node.getChildByPath("child/value");
    }

    reset(){
        this.m_maskNode.active = false;
    }

    setCardType(type:E_CARD_TYPE){
        super.setCardType(type)
    }

    initEvents() {
        this._eventFuncMap = {};
        this._eventFuncMap[xgsszmjEvent.OUT_CARD_MASK_SHOW] = [this.checkShowMask, this];
        this._eventFuncMap[xgsszmjEvent.OUT_CARD_MASK_CANCEL] = [this.checkMaskSume, this];
    }

    checkShowMask(args: any) {
        if(this.getCardType() != E_CARD_TYPE.OUT_CARD || this.getCardType() != E_CARD_TYPE.OPT_CARD)
            return

        if(this.m_maskNode.active)
            return

        this.m_maskNode.active = true;
    }

    checkMaskSume(args: any) {
        if(this.getCardType() != E_CARD_TYPE.OUT_CARD)
            return

        if(!this.m_maskNode.active)
            return

        //没有牌值传过来就直接恢复
        if(!args){
            this.m_maskNode.active = false;
            return
        }

        if (this.m_maskNode && args[0].getCardValue() == this.getCardValue())
            this.m_maskNode.active = false;
    }

    private findMask():Node{
        if (!this.m_maskNode)
            this.m_maskNode = this.node.getChildByName('n_mask');
        if (!this.m_maskNode)
            this.m_maskNode = this.node.getChildByPath('child/n_mask');
        return this.m_maskNode
    }

    setChildActive( active :boolean ){
        this.n_bg.active = active;
        this.n_value.active = active;
    }

    
}



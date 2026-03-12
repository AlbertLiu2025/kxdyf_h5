import { _decorator, Component, Node } from 'cc';
import { BaseView } from '../BaseView';
import { g_SpriteFrameLoader } from 'common/utils/SpriteFrameLoader';
import { Sprite } from 'cc';
import { Utils } from 'framework/utils/Utils';
import { SceneManager } from '../SceneManager';
const { ccclass, property } = _decorator;

export enum E_CARD_TYPE{
    HAND_CARD,
    HAND_GRAP_CARD,
    OPT_CARD,
    OUT_CARD,//打出的牌
}

@ccclass('CardBase')
export class CardBase extends BaseView {

    public cardType:E_CARD_TYPE;

    private cardValue:Node;
    private m_cardValue:number;

    private m_cardId:string;

    protected onLoad(): void {
        this.cardValue = this.node.getChildByName("value");
        if(!this.cardValue)
            this.cardValue = this.node.getChildByPath("child/value");
        // this.m_cardId = "card-"+Math.random().toString(36).slice(-8) + new Date().getTime();
    }

    start() {

    }

    //fixedValue  直接传牌值
    async setCardSprite( value:number , fixedValue?:number){

        this.m_cardValue = value;
        let path = 'res/common/cardValue/handCard/'
        // if(this.cardType == E_CARD_TYPE.MY_HAND_CARD){
        //     path += ''; 
        // }
        if(SceneManager.bundleName == 'twslzmj'){
            value =  fixedValue ? fixedValue : value >> 8;
        }
        path +=  Utils.numberToHexString(value) + '/spriteFrame';

        try {
            let spriteFrame =  await g_SpriteFrameLoader.GetCardSprite(SceneManager.bundleName,path)
            if(this.cardValue && spriteFrame){
                this.cardValue.getComponent(Sprite).spriteFrame = null;
                this.cardValue.getComponent(Sprite).spriteFrame = spriteFrame;
            }
        } catch (error) {
            console.error('setCardSprite error:',error,value,path)
        }

    }

    public setCardValue(value:number){
        this.m_cardValue = value;
    }

    public getCardValue(){
        return this.m_cardValue;
    }

    setCardType(type:E_CARD_TYPE){
        this.cardType = type;
    }


    getCardType(){
        return this.cardType;
    }
}



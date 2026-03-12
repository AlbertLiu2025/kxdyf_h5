import { _decorator, Component, Node } from 'cc';
import { CardBase } from 'common/base/mahjong/CardBase';
import { IOperationResult } from '../config/twslzmjProtoInterface';
import { tween } from 'cc';
import { Vec3 } from 'cc';
import { TweenEasing } from 'cc';
import { UIOpacity } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('big_out_card')
export class big_out_card extends CardBase {
    
    showCard(data:IOperationResult){
        let cardValue = data.opCard;
        this.setCardSprite(cardValue)

        this.scheduleOnce(()=>{
            if(this.node.isValid){
                // this.node.destroy();
                this.fadeOut();
            }
        },3)
    }


    fadeOut(){
        if(!this.node.isValid)
            return

        tween(this.node)
        .to(0.12, {scale: new Vec3(0.8, 0.8)}, {easing: 'linear' as TweenEasing})
        .start();

        tween(this.node.getComponent(UIOpacity))
        .to(0.12, {opacity:50})
        .call(()=>{
            if(this.node.isValid)
            this.node.destroy();
        })
        .start()

    }
}



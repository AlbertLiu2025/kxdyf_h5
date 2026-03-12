import { v3 } from 'cc';
import { Vec3 } from 'cc';
import { tween } from 'cc';
import { _decorator, Component, Node } from 'cc';
import { EventDispatcher } from 'framework/event/EventDispatcher';
import { twslzmjEvent } from '../config/twslzmjEvent';
import { IFixBanker } from '../config/twslzmjProtoInterface';
const { ccclass, property } = _decorator;

@ccclass('ani_pma_zhuang')
export class ani_pma_zhuang extends Component {
    start() {

    }

    playAni(data:IFixBanker,zhuangNode:Node,callback:Function){

        let speed = 1200;
        let endWorldPos = zhuangNode.getWorldPosition();
        let distance = Vec3.distance(this.node.worldPosition,endWorldPos);
        let time = distance / speed;

        tween(this.node.worldPosition)
        .delay(0.5)
        .to(time,{x:endWorldPos.x,y:endWorldPos.y,z:endWorldPos.z},{onUpdate:(target:Vec3, ratio)=>{
            this.node.setWorldPosition(v3(target.x,target.y,target.z))
        },})
        .call(()=>{
            EventDispatcher.dispatch(twslzmjEvent.SHOW_HEAD_ZHUANG,data.bankSeatId);
            callback && callback();
        })
        .start();

        tween(this.node)
        .delay(0.5)
        .to(0.5,{scale:v3(0.3,0.3)})
        .start();

    }
}



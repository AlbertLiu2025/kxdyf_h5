import { _decorator, Component, Node } from 'cc';
import { BaseLayer } from 'common/base/BaseLayer';
import { IHuInfo, ITingInfo } from '../config/twslzmjProtoInterface';
import { CardBase } from 'common/base/mahjong/CardBase';
import { instantiate } from 'cc';
import { Label } from 'cc';
import { twslzmjEvent } from '../config/twslzmjEvent';
const { ccclass, property } = _decorator;

@ccclass('twslzmjTing')
export class twslzmjTing extends BaseLayer {

    @property(Node)
    n_card:Node = null;

    @property(Label)
    lbl_zhang_num:Label = null;
    

    @property(Node)
    n_lyt_right:Node = null;

    initEvents(){
        this._eventFuncMap =  Object.create(null);
        this._eventFuncMap[twslzmjEvent.CLOSE_TING_LAYER] = [this.hidden,this];
    }


    show(args:any){
        let data:ITingInfo = args.data;

        // let leftCard = this.n_card;
        // let cardTs = leftCard.getComponent(CardBase);
        // cardTs.setCardSprite(data.card);

        let zhang = this.initInfo(data.info);
        this.lbl_zhang_num.string = ""+zhang;
    }

    initInfo(huInfo:IHuInfo[]):number{
        this.n_lyt_right.destroyAllChildren();
        let zhang = 0;
        huInfo.forEach(( info :IHuInfo)=>{
            let card = instantiate(this.n_card);
            card.active = true;
            card.parent = this.n_lyt_right;
            let cardTs = card.getComponent(CardBase);
            let value = info.card;
            cardTs.setCardSprite(value);
            card.getChildByName('lbl_zhang').getComponent(Label).string = info.remain + "张";
            zhang += info.remain;
        })
        return zhang;
    }

}



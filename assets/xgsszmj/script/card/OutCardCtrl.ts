import { _decorator, Component, Node } from 'cc';
import { IOperation, IOutCard, IPlayerInfo } from '../config/xgsszmjProtoInterface';
import { OutCard } from './OutCard';
import { Prefab } from 'cc';
import { xgsszmjGameData } from '../data/xgsszmjGameData';
import { Utils } from 'framework/utils/Utils';
import { instantiate } from 'cc';
import { Vec3 } from 'cc';
import { ExgsszmjOPCODE } from '../config/xgsszmjOpcode';
import { BaseView } from 'common/base/BaseView';
import { xgsszmjEvent } from '../config/xgsszmjEvent';
import { IOUTCARDINFO } from '../config/xgsszmjConst';
import { t } from '../../../../extensions/i18n/assets/LanguageData';
import { Widget } from 'cc';
import xgsszmjComFunc from '../ctrl/xgsszmjComFunc';
import { EventDispatcher } from 'framework/event/EventDispatcher';

const { ccclass, property } = _decorator;

@ccclass('OutCardCtrl')
export class OutCardCtrl extends BaseView {

    private _handArr: OutCard[] = [];
    
    @property(Prefab)
    prefab_outCardArr:Prefab[] = [];

    private n_arrow:Node = null;

    initEvents(): void {
        this._eventFuncMap = {}
        this._eventFuncMap[xgsszmjEvent.OUT_CARD_INFO] = [this.onOutCardInfo, this];

    }

    //牌堆
    protected onLoad(): void {
        for(let i = 0; i<4; i++){
            let headNode = this.node.getChildByName("out"+i);
            if(headNode){
                let handcard:OutCard = headNode.getComponent(OutCard);
                handcard.setCardPrefab(this.prefab_outCardArr[i]);
                this._handArr.push(handcard);
            }
        }
    }

    protected start(): void {
        let isHorizontal = xgsszmjComFunc.getIsHorizontal();
        this.refeshSize(isHorizontal);
    }


    outCard( data:IOutCard , cid?:number){
        let card:Node = this.createOutCard(data.seatId,data.card,false);
        // this.showArrow(card);
    }

    syncOutCard(player:IPlayerInfo){
        let cards = player.outCards;
        let seatId = player.seatId;
        cards.forEach(( card )=>{
            if(card.ostatus != 1)
            this.createOutCard(seatId,card.card,true);
        })
    }


    createOutCard(seatId:number,card:number,isActive:boolean,cid?:number):Node{
        if(cid === undefined)
        cid = xgsszmjGameData.getInstance().getClientSeatId(seatId);
        let lastCard = this._handArr[cid].outCard(card,isActive);
        return lastCard;
    }

    //别人碰杠胡了 需要拿走拍桌上的牌
    removeLastCard(data:IOperation,time:number = 0){
        let cid = xgsszmjGameData.getInstance().getClientSeatId(data.cardSeatId);
        let card = this._handArr[cid].removeLastCard(data,time);
        this.hideArrow();
        return card;
    }

    //展示最后出牌的箭头
    async showArrow(card:Node){
        if(!this.n_arrow){
            await Utils.loadPrefabAsync('xgsszmj',"prefab/ani/out_card_arrow").then((prfab)=>{
                prfab.addRef();
                let node = instantiate(prfab);
                node.parent = this.node
                this.n_arrow = node;
            })
        }

        this.scheduleOnce(()=>{
            this.n_arrow.active = true;
            if(card.isValid){
                let cwps = card.getWorldPosition();
                this.n_arrow.setWorldPosition(cwps.x,cwps.y+20,0);
            }
        })
    }

    //收到出牌信息
    onOutCardInfo( args:any  ){
        let data: IOUTCARDINFO = args[0];
        let cid = data.cid;
        this._handArr[cid].outCardAni(data,( node )=>{
            this.showArrow(node);
        });
    }

    private hideArrow(){
        if(!this.n_arrow)
            return
        this.n_arrow.active = false;
    }

    reset(){
        this._handArr.forEach( ( card )=>{
            card.reset()
        } )
        this.hideArrow();
        EventDispatcher.dispatch(xgsszmjEvent.OUT_CARD_MASK_CANCEL,this);
    }

    refeshSize(isHorizontal:boolean){
        // this._handArr[1].getComponent(Widget).right = isHorizontal ? 270 : 120;
        // this._handArr[3].getComponent(Widget).left = isHorizontal ? 235 : 85;
    }

    onDestroy() {
        this.n_arrow && this.n_arrow.destroy();
    }
}



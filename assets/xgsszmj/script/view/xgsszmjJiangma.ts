import { sp } from 'cc';
import { _decorator, Component, Node } from 'cc';
import { BaseLayer } from 'common/base/BaseLayer';
import { IDoubleCards } from '../config/xgsszmjProtoInterface';
import { Root } from 'cc';
import { director } from 'cc';
import { Prefab } from 'cc';
import { instantiate } from 'cc';
import { Sprite } from 'cc';
import { Utils } from 'framework/utils/Utils';
import { g_SpriteFrameLoader } from 'common/utils/SpriteFrameLoader';
import { Label } from 'cc';
import { BasePopup } from 'common/base/BasePopup';
const { ccclass, property } = _decorator;

@ccclass('xgsszmjJiangma')
export class xgsszmjJiangma extends BasePopup {

    @property(sp.Skeleton)
    ske_title:sp.Skeleton = null;

    @property(sp.Skeleton)
    ske_zhongma:sp.Skeleton = null;

    @property(Node)
    pre_row:Node = null;

    @property(Node)
    pre_parent:Node = null;

    @property(Node)
    pre_card:Node = null;

    @property(Node)
    n_cardBg:Node = null;

    @property(Label)
    lbl_maNum:Label = null;

    private m_data:IDoubleCards = null;
    private m_endCallback:Function = null;

    protected onLoad(): void {
        this.ske_zhongma.node.active = false;
    }
    start() {
    }

    initZhongmaNum(){
        let num = 0;
        this.m_data.doubleCards.forEach( card => { 
            let isZhongma = this.findIsZhongma(card);
            if(isZhongma)
                num++;
        })
        this.lbl_maNum.string = ""+num;
    }

    async delayCloseSelf(){
        let time = 0.5;
        await Utils.delayWait(time*1000);//等待奖马动画播放完成并且停留一段时间
        this.ske_zhongma.node.active = true;
        await Utils.delayWait(1500);//停留展示中码数量
        this.m_endCallback && this.m_endCallback();
        await Utils.delayWait(1000); //等结算弹出来再静默关闭
        console.log("关闭jiangma界面")
        this.n_cardBg.destroyAllChildren();
        this.ske_zhongma.node.active = false;
        this.node.active = false;
    }

    show(args:any){
        super.show();

        console.log("xgsszmjJiangma_show:",args)

        let data :IDoubleCards = args.data;
        // data = jiangmac;
        this.m_data = data;
        this.m_endCallback = args.endCallback;


        this.initZhongmaNum( );
        this.createLayout();


    }

    createLayout(){
        let len = this.m_data.doubleCards.length;

        //根据总数决定创建多少行 一行设定8个
        let row = Math.ceil(len/8)
        for(let i=0; i <row; i++){
            let lyt_row = instantiate(this.pre_row);
            lyt_row.active = true;
            lyt_row.name = 'lyt_row'+(i+1);
            lyt_row.parent = this.n_cardBg;
        }

        //创建牌的父节点
        for(let i = 1; i<= len; i++){
            let n_parent = instantiate(this.pre_parent);
            n_parent.active = true;
            let _row = Math.ceil(i/8);
            n_parent.parent = this.n_cardBg.getChildByName('lyt_row'+_row);
            this.createCard(i-1,n_parent);
        }

    }

    createCard(index:number,parent:Node){
        this.scheduleOnce(()=>{
            this.newCard(index,parent);
        },0.1+(index*0.2))
    }

    newCard(index:number,parent:Node){
        let n_card = instantiate(this.pre_card);
        n_card.active = true;
        console.log("newCard:",parent.isValid)
        n_card.parent = parent;

        let cardValue = this.m_data.doubleCards[index];
        let isZhongma = this.findIsZhongma(cardValue);

        let target = n_card.getChildByName('target');
        let cardNode = target.getChildByName("card");
        this.setCardSprite(cardNode,cardValue);

        let ani = n_card.getComponent(sp.Skeleton);
        let aniName = isZhongma ? 'animation' : 'animation2'
        ani.setAnimation(0,aniName,false);

        ani.setCompleteListener(()=>{
            if(index == this.m_data.doubleCards.length - 1)
                this.delayCloseSelf();
        })

        if(!isZhongma){
            this.scheduleOnce(()=>{
                    target.getChildByName("black").active = true;
            },0.5)
        }
        
        this.scheduleOnce(()=>{
            cardNode.active = true;
        },0.3)

    }

    private findIsZhongma( value:number ){
        for(let v of this.m_data.zhongmaCards){
            if(v == value){
                return true
            }
        }
        return false
    }

    async setCardSprite( cardNode:Node , value:number ){
        let path = 'res/common/cardValue/handCard/'
        path +=  Utils.numberToHexString(value) + '/spriteFrame';
        let spriteFrame =  await g_SpriteFrameLoader.GetCardSprite('xgsszmj',path)
        if(cardNode && spriteFrame)
            cardNode.getComponent(Sprite).spriteFrame = spriteFrame;
        cardNode.active = false;
    }

}



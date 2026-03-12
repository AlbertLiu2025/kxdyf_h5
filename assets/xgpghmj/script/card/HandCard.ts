import { _decorator, Component, Node } from 'cc';
import { EDESK_DIRECT, IOUTCARDINFO } from '../config/xgpghmjConst';
import { Prefab } from 'cc';
import { instantiate } from 'cc';
import { MyHandCard } from './MyHandCard';
import { IChiPengGangGroup, IDealCard, IGrapCard, IHandCards, IOutCard, IPlayerInfo, ITingInfo } from '../config/xgpghmjProtoInterface';
import { xgpghmjGameData } from '../data/xgpghmjGameData';
import { OtherHandCard } from './OtherHandCard';
import { EXGPGHMJOPCODE } from '../config/xgpghmjOpcode';
import { CardBase, E_CARD_TYPE } from 'common/base/mahjong/CardBase';
import { EventDispatcher } from 'framework/event/EventDispatcher';
import { xgpghmjEvent } from '../config/xgpghmjEvent';
import { BaseView } from 'common/base/BaseView';
import { Vec2 } from 'cc';
import { v2 } from 'cc';
import { Vec3 } from 'cc';
import { v3 } from 'cc';
import xgpghmjComFunc from '../ctrl/xgpghmjComFunc';
import { Layout } from 'cc';
import { UITransform } from 'cc';
import { gameSizeRefresh } from '../ctrl/gameSizeRefresh';
import { tween } from 'cc';
const { ccclass, property } = _decorator;

const removeMap = {
    [EXGPGHMJOPCODE.OPE_PENG] : 2,
    [EXGPGHMJOPCODE.OPE_GANG] : 3,
    [EXGPGHMJOPCODE.OPE_AN_GANG] : 4,
    [EXGPGHMJOPCODE.OPE_BU_GANG] : 1,
}

@ccclass('HandCard')
export class HandCard extends BaseView {

    private deskDirection:EDESK_DIRECT;
    private cardPrefab:Prefab;
    private showCardPrefab:Prefab;
    private n_grap:Node;
    private n_grap2:Node;
    private n_line1:Node;
    private n_line2:Node;
    private arr_ncardList:MyHandCard[];
    private m_cardList:number[];

    private m_isAi:number = 0;
    private lastOutCardInfo:IOUTCARDINFO = null;

    private isHorizontal = false;

    protected onLoad(): void {
        let name = this.node.name;
        name = name.replace("hand","");
        this.deskDirection = Number(name);

        this.n_grap = this.node.getChildByName("grap");
        this.n_grap2 = this.node.getChildByName("grap2");
        this.n_line1 = this.node.getChildByName("line1");
        this.n_line2 = this.node.getChildByName("line2");

        let line1Lyt = this.n_line1.getComponent(Layout)
        if(this.deskDirection == EDESK_DIRECT.SELF  && line1Lyt.isValid){
            line1Lyt.enabled = false;
        }
    }

    protected start(): void {

    }

    initEvents(): void {
        this._eventFuncMap = {}
        this._eventFuncMap[xgpghmjEvent.OUT_CARD_INFO] = [this.onOutCardInfo, this];
    }

    private onOutCardInfo(args:any){
        this.lastOutCardInfo = args[0];
    }

    reset( isRmoveAll :boolean = true ){
        // this.m_isAi = 0;
        this.arr_ncardList = [];
        this.m_cardList = [];
        if(isRmoveAll){
            this.n_grap2.destroyAllChildren();
            this.n_line2.destroyAllChildren();
        }
        this.n_grap.destroyAllChildren();
        this.n_line1.destroyAllChildren();

        let isHorizontal = xgpghmjComFunc.getIsHorizontal();
        this.refeshSize(isHorizontal);
    }

    setCardPrefab( prefab:Prefab , showPrefab:Prefab ){
        this.cardPrefab = prefab;
        this.showCardPrefab = showPrefab;
    }

    //碰杠了 删除手牌
    onOperation(data:any){
        let opCode:EXGPGHMJOPCODE = data.opCode;
        let removeCard = removeMap[opCode];

        if(this.deskDirection == EDESK_DIRECT.SELF){
            for(let i=0; i<removeCard;i++){
                // let card = this.findCardFromList(data.opCard);
                // card && card.destroyCard(i == removeCard-1);
                this.deleteCard(data.opCard,i == removeCard-1)
            }
        }else{
            //需要删除手牌数量
            for(let i=0;i<this.n_line1.children.length;i++){
                if(i<removeCard){
                    console.log("其他玩家删除手牌：")
                    this.n_line1.children[i] && this.n_line1.children[i].destroy();
                }
            }
        }

        //如果是碰牌 需要移动一张牌到摸牌位置
        if(opCode == EXGPGHMJOPCODE.OPE_PENG){
            if(this.deskDirection == EDESK_DIRECT.SELF){
                let lastCard = this.arr_ncardList.pop();
                let value = lastCard.getCardValue();
                lastCard.node.destroy();
                this.updateCardPos();
                this.createGrapCard(value);
            }else{
                this.n_line1.children[removeCard] && this.n_line1.children[removeCard].destroy();
                this.createGrapCard();
            }
        }


    }

    //出牌了
    outCard( data:IOutCard ):Node{
        //出牌了
        console.log("HandCard__outCard:",this.deskDirection,data.card)
        let selfIsSend = false;
        if(this.deskDirection == EDESK_DIRECT.SELF && this.lastOutCardInfo && this.lastOutCardInfo.cid == 0 && this.lastOutCardInfo.value == data.card)
            selfIsSend = true;
        
        //如果是自己 判断自己是否主动发送过出牌动画
        if(this.deskDirection != EDESK_DIRECT.SELF || !selfIsSend){
            //发给出牌堆去处理出牌动画
            let cid = xgpghmjGameData.getInstance().getClientSeatId(data.seatId)
            let senddata :IOUTCARDINFO = {
                cid:cid,
                value:data.card,
                worldPos:this.n_grap.getWorldPosition(),
            }
            EventDispatcher.dispatch(xgpghmjEvent.OUT_CARD_INFO,senddata);
        }
        
        //自己出牌
        if(this.deskDirection ==EDESK_DIRECT.SELF){

            let card = this.deleteCard(data.card,true,true);
            // let card = this.findCardFromList(data.card);
            // card && card.destroy();
            // this.updateCardList(card.getCardValue(),0,true);
            EventDispatcher.dispatch(xgpghmjEvent.OUT_CARD_MASK_CANCEL,card);
        }else{
            this.n_grap.removeAllChildren();
        }
        return
    }

    //听牌信息
    tingCard(ting:ITingInfo[]){
        let maxValue = 0;//最大张数
        let maxCard = 0;
        let numObj = {}

        //小于2的话计算最大听牌没有意义
        if(ting.length > 1){
            for(let i = 0; i<ting.length; i++){
                let count = 0;
                for(let j = 0; j<ting[i].info.length;j++){
                    count += ting[i].info[j].remain;
                }
                numObj[count] = { card : ting[i].card };
                if(count > maxValue){
                    maxValue = count;
                    maxCard = ting[i].card;
                }
            }

            console.log("numObjnumObjnumObj:",numObj)
    
            if( Object.keys(numObj).length < 2)
                maxCard = -1;
        }

        console.log("听牌最大值为：",maxCard)
        this.initTingUI(ting,maxCard);
    }

    resetTingCard(){
        for(let i=this.arr_ncardList.length-1; i>=0;i--){
            this.arr_ncardList[i].resetTing();
        }
    }

    private initTingUI(ting:ITingInfo[],maxCard:number){
        for(let i=this.arr_ncardList.length-1; i>=0;i--){
            for(let j = 0; j<ting.length; j++){
                if(this.arr_ncardList[i].getCardValue() == ting[j].card){
                    this.arr_ncardList[i].setTing(ting[j],maxCard)
                }
            }
        }
    }


    private findCardFromList( value:number ):MyHandCard{
        for(let i=this.arr_ncardList.length-1; i>=0;i--){
            if(this.arr_ncardList[i].getCardValue() == value){
                return this.arr_ncardList[i];
            }
        }
        console.error("can find card:",value);
        return
    }

    //摸牌了
    grapCard( data: IGrapCard ){
        this.createGrapCard(data.card);
        if(this.deskDirection == EDESK_DIRECT.SELF)
            this.m_cardList.push(data.card);
        
    }


    //发牌了
    dealCard( data:IDealCard ){
        let serverSeat = xgpghmjGameData.getInstance().getSvrSeatId(this.deskDirection);//simonfix
        let cardNum = data.cardsCount[serverSeat-1];
        let isOperator = xgpghmjComFunc.checkIsOperator(cardNum);
        this.createCardList(data.cards,cardNum,isOperator,false);
    }

    syncOnePlayerCard(data:IPlayerInfo){
        let isOperator = xgpghmjComFunc.checkIsOperator(data.cardCount,data.groups);
        this.createCardList(data.handCards,data.cardCount,isOperator,true);
    }

    //创建手牌list
    private createCardList(list:number[],cardNum:number,isOperator:boolean,isSync:boolean){
        this.m_cardList = list;
        this.m_cardList.sort((a,b)=>a-b);
        let timeInterval = isSync ? 0 :0.5
        cardNum = isOperator ? cardNum-1 : cardNum;
        this.n_line1.destroyAllChildren();
        this.arr_ncardList = [];

        let _createCard = (startPos:number,endPos:number)=>{
            if(startPos>cardNum-1) //超过数量return
            return

            if(this.deskDirection == EDESK_DIRECT.SELF){
                let num = endPos - startPos
                if(startPos+num > cardNum){
                    num = startPos+num - cardNum
                    endPos = startPos + num
                }
                this.cretaMyCard(list,startPos,endPos);
            }else{
                let num = endPos - startPos
                if(startPos+num > cardNum)
                    num = startPos+num - cardNum
                this.creteOtherCard(num);
            }
        }


        this.scheduleOnce(()=>{
            _createCard(0,4);//0 1 2 3
        })

        this.scheduleOnce(()=>{
            _createCard(4,8);// 4 5 6 7
        },timeInterval)

        this.scheduleOnce(()=>{
            _createCard(8,12);// 8 9 10 11

        },timeInterval * 2)
        
        this.scheduleOnce(()=>{
            _createCard(12,13);//12
            //发牌庄家创建摸牌 
            if(isOperator){
                let idx = list.length-1
                this.createGrapCard(list[idx]);
            }

        },timeInterval * 3)
    }


    private cretaMyCard(list:number[],startPos:number,endPos:number){
        for(let i = startPos; i<endPos; i++ ){
            let card  = instantiate(this.cardPrefab);
            card.parent = this.n_line1;
            card.setPosition(this.getCardPos(i));
            card.setSiblingIndex(-i-1)
            let myhandcard: MyHandCard = card.getComponent(MyHandCard);
            myhandcard.initCard(list[i],i)
            myhandcard.setCardType(E_CARD_TYPE.HAND_CARD);
            myhandcard.setRmoveCall(this.deleteCard.bind(this));
            this.arr_ncardList.push(myhandcard);
        }
    }

    private getCardPos(i:number):Vec3{

        let x, y  = 0;
        if(this.isHorizontal){
            x = 40.5+i*76;
            y = 58;
        }else{
            y = i < 7 ? 58:174;
            x = 40.5+(i % 7)*76;
        }

        return v3(x,y,0)
    }

    private creteOtherCard(count:number){
        for(let i = 0; i<count; i++ ){
            let card  = instantiate(this.cardPrefab);
            card.parent = this.n_line1;
            let otherHandCard: OtherHandCard = card.getComponent(OtherHandCard);
            otherHandCard.setCardType(E_CARD_TYPE.HAND_GRAP_CARD);
        }
    }

    //直接刷新牌
    private updateHandCard(isInsertAni:boolean,callback:Function){
        this.m_cardList.sort((a,b)=>a-b);
        let tempNList:MyHandCard[] = [];
        let grapCard = null;
        for(let i = 0; i<this.m_cardList.length;i++){
            let card:MyHandCard = this.findNodeByValue(this.m_cardList[i])
            if(card.getCardType() == E_CARD_TYPE.HAND_GRAP_CARD){
                let node  = instantiate(this.cardPrefab);
                node.parent = this.n_line1;
                card = node.getComponent(MyHandCard);
                card.initCard(this.m_cardList[i])
                card.setRmoveCall(this.deleteCard.bind(this));
                console.log("拷贝摸牌:",card)
                grapCard = node;
            }

            if(!card){
                console.error("出错了 找不到这张牌！！")
                return
            }
            card.node.setPosition(this.getCardPos(i));
            card.node.setSiblingIndex(-i-1);
            card.setCardType(E_CARD_TYPE.HAND_CARD);
            card.updateSrcPosition(this.getCardPos(i));
            tempNList.push(card);
        }
        this.arr_ncardList = tempNList;
        console.log("播放插入动画0:",isInsertAni,!!grapCard,this.isHorizontal)
        if(isInsertAni && grapCard && this.isHorizontal && !this.m_isAi){ //横屏播放插牌动画
            this.showInsertAction(grapCard,callback);
        }else{
            callback && callback();
        }
    }

    private updateCardPos(){
        let childLen =  this.getIsHasGrapCard() ? this.arr_ncardList.length - 1 : this.arr_ncardList.length
        //竖屏两排的情况下不处理
        if(!this.isHorizontal && childLen>=7 || this.isHorizontal && childLen>=13)
            return

        console.log("手牌数量updateCardPos:",childLen)

        if(this.isHorizontal){
            let lessLen = 13 - childLen;
            console.log("lessLen0:",lessLen)
            this.n_line1.setX(-550+(76/2)*lessLen);
        }else{
            let lessLen = 7 - childLen;
            console.log("lessLen1:",lessLen)
            this.n_line1.setX(-339+(76/2)*lessLen);
        }

        let child = this.arr_ncardList[childLen - 1].node;
        let pos = child.getWorldPosition();

        let x = pos.x+76+32;//下一个牌的位置 再加间隔
        let newPos = new Vec3(x,pos.y,0);
        this.n_grap.setWorldPosition(newPos);

    }


    private showInsertAction(node:Node,callback:Function){
        let startPos = this.n_grap.getWorldPosition();
        let endPos = node.getWorldPosition();

        let endWorldPos1 = new Vec3(startPos.x,startPos.y+120,0);
        let endWorldPos2 = new Vec3(endPos.x,startPos.y+120,0);

        let times2 = (endWorldPos1.x - endWorldPos2.x) / 3000
        console.error("播放插入动画",times2)

        node.setWorldPosition(startPos);
        tween(node.worldPosition)
        .to(0.1,{x:endWorldPos1.x,y:endWorldPos1.y,z:0},{onUpdate:(target:Vec3, ratio)=>{
            node.setWorldPosition(v3(target.x,target.y,0))
        },})
        .to(times2,{x:endWorldPos2.x,y:endWorldPos2.y,z:0},{onUpdate:(target:Vec3, ratio)=>{
            node.setWorldPosition(v3(target.x,target.y,0))
        },})
        .to(0.1,{x:endPos.x,y:endPos.y,z:0},{onUpdate:(target:Vec3, ratio)=>{
            node.setWorldPosition(v3(target.x,target.y,0))
        },})
        .call(()=>{
            callback && callback();
            console.log("动画完成")
        })
        .start();

    }


    //从手牌里面找到一张这个牌
    private findNodeByValue(value:number):MyHandCard{
        for(let i = 0; i<this.arr_ncardList.length;i++){
            if(this.arr_ncardList[i].getCardValue() == value){
                let node = this.arr_ncardList.splice(i,1)
                return node[0];
            }
        }
        console.error("findNodeByValue error！！",value)
        return
    }

    //创建摸牌 在数组中的位置
    private createGrapCard(value?:number){
        let card  = instantiate(this.cardPrefab);
        card.parent = this.n_grap;
        card.name = 'grapcard'
        if(this.deskDirection == EDESK_DIRECT.SELF){
            // if(index === undefined){
            //     this.d_cardList.push(value);
            //     index = this.d_cardList.length - 1;
            // }
            let myhandcard: MyHandCard = card.getComponent(MyHandCard);
            myhandcard.initCard(value);
            myhandcard.setCardType(E_CARD_TYPE.HAND_GRAP_CARD);
            myhandcard.setRmoveCall(this.deleteCard.bind(this));
            this.arr_ncardList.push(myhandcard);
        }else{
            let otherHandCard: OtherHandCard = card.getComponent(OtherHandCard);
            otherHandCard.setCardType(E_CARD_TYPE.HAND_GRAP_CARD);
        }

    }

    //展示的大牌
    private createShowCard( index:number ,value : number,parent:Node){
        let card  = instantiate(this.showCardPrefab);
        card.parent = parent;
        // card.position = this.getCardPos(index);
        card.getComponent(CardBase).setCardSprite(value);
    }

    //结算展示牌
    public showCard(player:IPlayerInfo,callback?:Function){
        let isHasGrap = this.getIsGrap(player);
        
        this.n_grap.destroyAllChildren();
        this.n_line1.destroyAllChildren();

        console.log("let isHasGrap :", isHasGrap);

        let handCards = player.handCards;
        let len = handCards.length;

        if(this.deskDirection == EDESK_DIRECT.SELF){
            this.n_grap2.setX(this.n_grap.position.x);
            this.n_line2.setX(this.n_line1.position.x);
            console.log('this.n_grap',this.n_grap.position , this.n_grap2.position,this.n_line1.position,this.n_line2.position)
        }


        if(isHasGrap){
            this.createShowCard(len-1,handCards[len-1],this.n_grap2);
            len -= 1;
        }

        for(let i = 0; i<len; i++){
            this.createShowCard(i,handCards[i],this.n_line2);
        }
        // callback && callback();
    }

    // 是否14张牌
    private getIsGrap(player:IPlayerInfo){
        let handCount = player.handCards.length;
        let isGrap = xgpghmjComFunc.checkIsOperator(handCount,player.groups);
        return isGrap;
    }

    //判断摸牌堆是否有牌
    private getIsHasGrapCard(){
        for(let i = this.arr_ncardList.length-1 ; i>=0; i--){
            if(this.arr_ncardList[i].getCardType() == E_CARD_TYPE.HAND_GRAP_CARD){
                return true;
            }
        }
        return false;
    }


    //是否更新牌 是否有插入动画
    private deleteCard(value:number,isUpdate:boolean,isInsertAni?:boolean){
        //从数据中删除
        let ret = this.deleteValueFromList(value);
        let ret1 = this.deleteNodeFromList(value);
        if(!ret || !ret1){
            console.log("deleteCard error:",!!ret,!!ret1)
            return
        }
        if(ret1.getCardType() == E_CARD_TYPE.HAND_GRAP_CARD)
            isUpdate = false
        
        if(isUpdate){
            this.updateHandCard(isInsertAni,()=>{
                this.updateCardPos();
            });
        }
        if(ret1.node.isValid)
            ret1.node.destroy();

        this.n_grap.destroyAllChildren();
        return ret1;
    }

    //从数据数组中删除
    deleteValueFromList(value:number){
        for(let i = 0 ; i<this.m_cardList.length; i++){
            if(this.m_cardList[i] == value){
                let ret = this.m_cardList.splice(i,1)
                return ret[0];
            }
        }
        return
    }
    //从节点数组中删除
    deleteNodeFromList(value:number):MyHandCard{
        for(let i = this.arr_ncardList.length-1 ; i>=0; i--){
            if(this.arr_ncardList[i].getCardValue() == value){
                let ret = this.arr_ncardList.splice(i,1)
                return ret[0];
            }
        }
        return
    }

    onPlayerAi(isAi:number){
        this.m_isAi = isAi;
        if(isAi)
            EventDispatcher.dispatch(xgpghmjEvent.TOUCH_HAND_CARD);
    }


    //是否横屏
    refeshSize(isHorizontal:boolean){
        if(this.deskDirection == EDESK_DIRECT.SELF){
            this.isHorizontal = isHorizontal;
            this.n_line1.setX(isHorizontal?-550:-339);
            this.n_line2.setX(isHorizontal?-550:-339);
            this.n_line2.getComponent(UITransform).width = isHorizontal?1000:550;
            this.n_grap.setX(isHorizontal?512:262.5);
            this.n_grap2.setX(isHorizontal?512:262.5);
            if(this.arr_ncardList && this.arr_ncardList.length){
                this.updateCardPos();
                this.syncCardPos();
            }
        }
    }

    //同步手牌的位置
    syncCardPos(){
        if(!this.arr_ncardList)
            return

        for(let i = this.arr_ncardList.length-1 ; i>=0; i--){
            if(this.arr_ncardList[i].getCardType() == E_CARD_TYPE.HAND_CARD){
                if(this.arr_ncardList[i].isValid)
                this.arr_ncardList[i].node.position = this.getCardPos(i);
            }
        }
    }

    // setIsAi(data:any){
    //     let userId = data.userId;
    //     let isAi = data.isAi;
    //     this.m_isAi = isAi;
    // }
}



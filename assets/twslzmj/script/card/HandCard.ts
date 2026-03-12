import { _decorator, Component, Node } from 'cc';
import { EDESK_DIRECT, IOUTCARDINFO } from '../config/twslzmjConst';
import { Prefab } from 'cc';
import { instantiate } from 'cc';
import { MyHandCard } from './MyHandCard';
import { IBuHua, IBuHuaZhaPai, IDealCard, IGrabCard, IHandCard, IHandCards, IOperation, IOperationResult, IPlayerInfo, ITingInfo } from '../config/twslzmjProtoInterface';
import { twslzmjGameData } from '../data/twslzmjGameData';
import { OtherHandCard } from './OtherHandCard';
import { EtwslzmjOPCODE } from '../config/twslzmjOpcode';
import { CardBase, E_CARD_TYPE } from 'common/base/mahjong/CardBase';
import { EventDispatcher } from 'framework/event/EventDispatcher';
import { twslzmjEvent } from '../config/twslzmjEvent';
import { BaseView } from 'common/base/BaseView';
import { Vec2 } from 'cc';
import { v2 } from 'cc';
import { Vec3 } from 'cc';
import { v3 } from 'cc';
import twslzmjComFunc from '../ctrl/twslzmjComFunc';
import { Layout } from 'cc';
import { UITransform } from 'cc';
import { gameSizeRefresh } from '../ctrl/gameSizeRefresh';
import { tween } from 'cc';
import { Utils } from 'framework/utils/Utils';
const { ccclass, property } = _decorator;

const removeMap = {
    [EtwslzmjOPCODE.OPE_PENG]: 2,
    [EtwslzmjOPCODE.OPE_GANG]: 3,
    [EtwslzmjOPCODE.OPE_AN_GANG]: 4,
    [EtwslzmjOPCODE.OPE_BU_GANG]: 1,
    [EtwslzmjOPCODE.OPE_LEFT_CHI]: 2,
    [EtwslzmjOPCODE.OPE_RIGHT_CHI]: 2,
    [EtwslzmjOPCODE.OPE_MIDDLE_CHI]: 2,
}


@ccclass('HandCard')
export class HandCard extends BaseView {

    private deskDirection: EDESK_DIRECT;
    private cardPrefab: Prefab;
    private showCardPrefab: Prefab;
    private n_grap: Node;
    private n_grap2: Node;
    private n_line1: Node;
    private n_line2: Node;
    private arr_ncardList: MyHandCard[];
    private m_cardList: number[];

    private m_isAi: number = 0;
    private lastOutCardInfo: IOUTCARDINFO = null;

    private isHorizontal = false;

    //是否聼牌
    private m_tingOpcode: number = 0;

    //手里的花牌  用于花牌替换
    private m_huaCards: number[] = [];

    protected onLoad(): void {
        let name = this.node.name;
        name = name.replace("hand", "");
        this.deskDirection = Number(name);

        this.n_grap = this.node.getChildByName("grap");
        this.n_grap2 = this.node.getChildByName("grap2");
        this.n_line1 = this.node.getChildByName("line1");
        this.n_line2 = this.node.getChildByName("line2");

        let line1Lyt = this.n_line1.getComponent(Layout)
        if (this.deskDirection == EDESK_DIRECT.SELF && line1Lyt.isValid) {
            line1Lyt.enabled = false;
        }
    }

    protected start(): void {

    }

    initEvents(): void {
        this._eventFuncMap = {}
        this._eventFuncMap[twslzmjEvent.OUT_CARD_INFO] = [this.onOutCardInfo, this];
    }

    private onOutCardInfo(args: any) {
        this.lastOutCardInfo = args[0];
    }

    reset(isRmoveAll: boolean = true) {
        // this.m_isAi = 0;
        this.arr_ncardList = [];
        this.m_cardList = [];
        this.m_huaCards = [];
        if (isRmoveAll) {
            this.n_grap2.destroyAllChildren();
            this.n_line2.destroyAllChildren();
        }
        this.n_grap.destroyAllChildren();
        this.n_line1.destroyAllChildren();

        let isHorizontal = twslzmjComFunc.getIsHorizontal();
        this.refeshSize(isHorizontal);
    }

    setCardPrefab(prefab: Prefab, showPrefab: Prefab) {
        this.cardPrefab = prefab;
        this.showCardPrefab = showPrefab;
    }

    //碰杠了 删除手牌
    onOperation(data: IOperationResult) {
        let opCode: EtwslzmjOPCODE = data.opCode;
        let removeCard = removeMap[opCode];

        if (this.deskDirection == EDESK_DIRECT.SELF) {
            let count = 0;
            for (let i = 0; i < data.opCards.length; i++) {
                if (count >= removeCard)
                    break

                let haveCard = this.findHandsIsHave(data.opCards[i]);
                if (haveCard) {
                    console.log("删除手牌:", (data.opCards[i]>>8).toString(16), i, count, removeCard)
                    count++;
                    this.deleteCard(data.opCards[i], count == removeCard);
                }
            }
        } else {
            //需要删除手牌数量
            for (let i = 0; i < this.n_line1.children.length; i++) {
                if (i < removeCard) {
                    console.log("其他玩家删除手牌：")
                    this.n_line1.children[i] && this.n_line1.children[i].destroy();
                }
            }
        }

        //如果是碰牌 需要移动一张牌到摸牌位置
        if (opCode == EtwslzmjOPCODE.OPE_PENG || opCode == EtwslzmjOPCODE.OPE_LEFT_CHI || opCode == EtwslzmjOPCODE.OPE_RIGHT_CHI || opCode == EtwslzmjOPCODE.OPE_MIDDLE_CHI) {
            if (this.deskDirection == EDESK_DIRECT.SELF) {
                let lastCard = this.arr_ncardList.pop();
                let value = lastCard.getCardValue();
                lastCard.node.destroy();
                this.updateCardPos();
                this.createGrapCard(value);
            } else {
                this.n_line1.children[removeCard] && this.n_line1.children[removeCard].destroy();
                this.createGrapCard();
            }
        }
    }

    //出牌了
    outCard(data: IOperationResult): Node {
        //出牌了
        let opCard = data.opCard;
        console.log("HandCard__outCard:", this.deskDirection, opCard)
        let selfIsSend = false;
        if (this.deskDirection == EDESK_DIRECT.SELF && this.lastOutCardInfo && this.lastOutCardInfo.cid == 0 && this.lastOutCardInfo.value == opCard)
            selfIsSend = true;

        //如果是自己 判断自己是否主动发送过出牌动画
        if (this.deskDirection != EDESK_DIRECT.SELF || !selfIsSend) {
            //发给出牌堆去处理出牌动画
            let cid = twslzmjGameData.getInstance().getClientSeatId(data.seatId)
            let senddata: IOUTCARDINFO = {
                cid: cid,
                value: opCard,
                worldPos: this.n_grap.getWorldPosition(),
            }
            EventDispatcher.dispatch(twslzmjEvent.OUT_CARD_INFO, senddata);
        }

        //自己出牌
        if (this.deskDirection == EDESK_DIRECT.SELF) {

            let card = this.deleteCard(opCard, true, true);
            // let card = this.findCardFromList(data.card);
            // card && card.destroy();
            // this.updateCardList(card.getCardValue(),0,true);
            EventDispatcher.dispatch(twslzmjEvent.OUT_CARD_MASK_CANCEL, card);
        } else {
            this.n_grap.removeAllChildren();
        }
        return
    }

    //听牌信息
    tingCard(ting: ITingInfo[]) {
        let maxValue = 0;//最大张数
        let maxCard = 0;
        let numObj = {}

        //小于2的话计算最大听牌没有意义
        if (ting.length > 1) {
            for (let i = 0; i < ting.length; i++) {
                let count = 0;
                for (let j = 0; j < ting[i].info.length; j++) {
                    count += ting[i].info[j].remain;
                }
                numObj[count] = { card: ting[i].card };
                if (count > maxValue) {
                    maxValue = count;
                    maxCard = ting[i].card;
                }
            }

            console.log("numObjnumObjnumObj:", numObj)

            if (Object.keys(numObj).length < 2)
                maxCard = -1;
        }

        console.log("听牌最大值为：", maxCard)
        this.initTingUI(ting, maxCard);
    }

    resetTingCard() {
        for (let i = this.arr_ncardList.length - 1; i >= 0; i--) {
            this.arr_ncardList[i].resetTing();
        }
    }

    private initTingUI(ting: ITingInfo[], maxCard: number) {
        // console.log("initTingUI000000:",this.arr_ncardList)
        for (let i = this.arr_ncardList.length - 1; i >= 0; i--) {
            for (let j = 0; j < ting.length; j++) {
                // console.log("initTingUI:",i , j , this.arr_ncardList[i].getCardValue() , ting[j].card)
                if (this.arr_ncardList[i].getCardValue() == ting[j].card) {
                    this.arr_ncardList[i].setTing(ting[j], maxCard)
                }
            }
        }
    }

    //摸牌了
    grapCard(data: IGrabCard) {
        this.createGrapCard(data.card);
        if (this.deskDirection == EDESK_DIRECT.SELF){
            this.m_cardList.push(data.card);
            let tingOpcode = twslzmjGameData.getInstance().getUserTingOpCode(data.userId);
            console.log("摸牌后tingOpcode:", tingOpcode)
            if (tingOpcode) 
            EventDispatcher.dispatch(twslzmjEvent.SHOW_HAND_CARD_MASK, null,true);
        }
    }


    //发牌了
    dealCard(data: IDealCard) {
        let serverSeat = twslzmjGameData.getInstance().getSvrSeatId(this.deskDirection);//simonfix
        let cardNum = data.cardsCount[serverSeat - 1];
        let isOperator = twslzmjComFunc.checkIsOperator(cardNum);
        this.createCardList(data.cards, cardNum, isOperator, false);
    }

    syncOnePlayerCard(data: IPlayerInfo) {
        let handCount = data.handCards.length;
        let isOperator = twslzmjComFunc.checkIsOperator(handCount, data.opGroups);
        this.createCardList(data.handCards, handCount, isOperator, true);
    }

    // setTingOpCode(tingOpcode: number){
    //     this.m_tingOpcode = tingOpcode;
    // }

    //创建手牌list
    private createCardList(list: number[], cardNum: number, isOperator: boolean, isSync: boolean) {
        this.m_cardList = Utils.deepCloneArray(list);
        this.m_cardList.sort((a, b) => a - b);
        let timeInterval = isSync ? 0 : 0.3;
        cardNum = isOperator ? cardNum - 1 : cardNum;
        this.n_line1.destroyAllChildren();
        this.arr_ncardList = [];

        let _createCard = (startPos: number, endPos: number) => {
            if (startPos > cardNum - 1) //超过数量return
                return

            if (this.deskDirection == EDESK_DIRECT.SELF) {
                let num = endPos - startPos
                if (startPos + num > cardNum) {
                    num = startPos + num - cardNum
                    endPos = startPos + num
                }
                this.cretaMyCard(list, startPos, endPos);
            } else {
                let num = endPos - startPos
                if (startPos + num > cardNum)
                    num = startPos + num - cardNum
                this.creteOtherCard(num);
            }
        }


        this.scheduleOnce(() => {
            _createCard(0, 4);//0 1 2 3
        })

        this.scheduleOnce(() => {
            _createCard(4, 8);// 4 5 6 7
        }, timeInterval)

        this.scheduleOnce(() => {
            _createCard(8, 12);// 8 9 10 11

        }, timeInterval * 2)

        this.scheduleOnce(() => {
            _createCard(12, 16);//12
            //发牌庄家创建摸牌 
            if (isOperator) {
                let idx = list.length - 1
                this.createGrapCard(list[idx]);
            }
        }, timeInterval * 3)
    }


    private cretaMyCard(list: number[], startPos: number, endPos: number) {
        for (let i = startPos; i < endPos; i++) {
            let card = instantiate(this.cardPrefab);
            card.parent = this.n_line1;
            card.setPosition(this.getCardPos(i));
            card.setSiblingIndex(-i - 1)
            let myhandcard: MyHandCard = card.getComponent(MyHandCard);
            myhandcard.initCard(list[i], i)
            myhandcard.setCardType(E_CARD_TYPE.HAND_CARD);
            myhandcard.setRmoveCall(this.deleteCard.bind(this));
            this.arr_ncardList.push(myhandcard);
        }
    }

    private getCardPos(i: number): Vec3 {

        let x, y = 0;
        if (this.isHorizontal) {
            x = 40.5 + i * 76;
            y = 58;
        } else {
            y = i < 7 ? 58 : i < 14 ? 174 : 290;
            x = 40.5 + (i % 7) * 76;
        }

        return v3(x, y, 0)
    }

    private creteOtherCard(count: number) {
        for (let i = 0; i < count; i++) {
            let card = instantiate(this.cardPrefab);
            card.parent = this.n_line1;
            let otherHandCard: OtherHandCard = card.getComponent(OtherHandCard);
            otherHandCard.setCardType(E_CARD_TYPE.HAND_GRAP_CARD);
        }
    }

    //直接刷新牌
    private updateHandCard(isInsertAni: boolean, callback: Function) {
        // console.log("updateHandCard00:", this.m_cardList)
        this.m_cardList.sort((a, b) => a - b);
        let tempNList: MyHandCard[] = [];
        let grapCard = null;
        // console.log("updateHandCard11:", this.m_cardList)
        for (let i = 0; i < this.m_cardList.length; i++) {
            // console.log("updateHandCard22:", i,this.m_cardList[i])
            let card: MyHandCard = this.findNodeByValue(this.m_cardList[i])
            if (!card) {
                return
            }
            if (card.getCardType() == E_CARD_TYPE.HAND_GRAP_CARD) {
                let node = instantiate(this.cardPrefab);
                node.parent = this.n_line1;
                card = node.getComponent(MyHandCard);
                card.initCard(this.m_cardList[i], i)
                card.setRmoveCall(this.deleteCard.bind(this));
                console.log("拷贝摸牌:", card)
                grapCard = node;
            }

            card.node.setPosition(this.getCardPos(i));
            card.node.setSiblingIndex(-i - 1);
            card.setCardType(E_CARD_TYPE.HAND_CARD);
            card.updateSrcPosition(this.getCardPos(i));
            tempNList.push(card);
        }
        this.arr_ncardList = tempNList;
        // console.log("刷新后的牌列表：",this.arr_ncardList)
        // console.log("播放插入动画0:",isInsertAni,!!grapCard,this.isHorizontal)
        if (isInsertAni && grapCard && this.isHorizontal && !this.m_isAi) { //横屏播放插牌动画
            this.showInsertAction(grapCard, callback);
        } else {
            callback && callback();
        }
    }

    private updateCardPos() {
        let childLen = this.getIsHasGrapCard() ? this.arr_ncardList.length - 1 : this.arr_ncardList.length
        //竖屏两排的情况下不处理
        if (!this.isHorizontal && childLen >= 7 || this.isHorizontal && childLen >= 13)
            return

        if (this.isHorizontal) {
            let lessLen = 13 - childLen;
            console.log("lessLen0:", lessLen)
            this.n_line1.setX(-550 + (76 / 2) * lessLen);
        } else {
            let lessLen = 7 - childLen;
            console.log("lessLen1:", lessLen)
            this.n_line1.setX(-339 + (76 / 2) * lessLen);
        }

        let child = this.arr_ncardList[childLen - 1].node;
        let pos = child.getWorldPosition();
        // console.log("updateCardPos:",pos)


        let x = pos.x + 76 + 32;//下一个牌的位置 再加间隔
        let newPos = new Vec3(x, pos.y, 0);
        this.n_grap.setWorldPosition(newPos);


        console.log("updateCardPos,", this.n_grap.getPosition().x, this.n_line1.getPosition().x)

    }


    private showInsertAction(node: Node, callback: Function) {
        let startPos = this.n_grap.getWorldPosition();
        let endPos = node.getWorldPosition();

        let endWorldPos1 = new Vec3(startPos.x, startPos.y + 120, 0);
        let endWorldPos2 = new Vec3(endPos.x, startPos.y + 120, 0);

        let times2 = (endWorldPos1.x - endWorldPos2.x) / 3000
        console.error("播放插入动画", times2)

        node.setWorldPosition(startPos);
        tween(node.worldPosition)
            .to(0.1, { x: endWorldPos1.x, y: endWorldPos1.y, z: 0 }, {
                onUpdate: (target: Vec3, ratio) => {
                    node.setWorldPosition(v3(target.x, target.y, 0))
                },
            })
            .to(times2, { x: endWorldPos2.x, y: endWorldPos2.y, z: 0 }, {
                onUpdate: (target: Vec3, ratio) => {
                    node.setWorldPosition(v3(target.x, target.y, 0))
                },
            })
            .to(0.1, { x: endPos.x, y: endPos.y, z: 0 }, {
                onUpdate: (target: Vec3, ratio) => {
                    node.setWorldPosition(v3(target.x, target.y, 0))
                },
            })
            .call(() => {
                callback && callback();
                console.log("动画完成")
            })
            .start();

    }


    //从手牌里面找到一张这个牌
    private findNodeByValue(value: number): MyHandCard {
        // console.log("findNodeByValuelength:", this.arr_ncardList.length,value)
        for (let i = 0; i < this.arr_ncardList.length; i++) {
            if (this.arr_ncardList[i].getCardValue() == value) {
                let node = this.arr_ncardList.splice(i, 1)
                return node[0];
            }
        }
        console.error("findNodeByValue error！！", value)
        return
    }

    //创建摸牌 在数组中的位置
    private createGrapCard(value?: number) {
        let card = instantiate(this.cardPrefab);
        card.parent = this.n_grap;
        card.name = 'grapcard'
        if (this.deskDirection == EDESK_DIRECT.SELF) {
            // if(index === undefined){
            //     this.d_cardList.push(value);
            //     index = this.d_cardList.length - 1;
            // }
            let myhandcard: MyHandCard = card.getComponent(MyHandCard);
            myhandcard.initCard(value);
            myhandcard.setCardType(E_CARD_TYPE.HAND_GRAP_CARD);
            myhandcard.setRmoveCall(this.deleteCard.bind(this));
            this.arr_ncardList.push(myhandcard);
        } else {
            let otherHandCard: OtherHandCard = card.getComponent(OtherHandCard);
            otherHandCard.setCardType(E_CARD_TYPE.HAND_GRAP_CARD);
        }

    }

    //展示的大牌
    private createShowCard(index: number, value: number, parent: Node) {
        let card = instantiate(this.showCardPrefab);
        card.parent = parent;
        // card.position = this.getCardPos(index);
        card.getComponent(CardBase).setCardSprite(value);
    }

    //结算展示牌
    public showCard(player: IHandCard, callback?: Function) {
        let isHasGrap = this.getIsGrap(player);

        this.n_grap.destroyAllChildren();
        this.n_line1.destroyAllChildren();

        console.log("let isHasGrap :", isHasGrap);

        let handCards = player.handCards;
        let len = handCards.length;

        if (this.deskDirection == EDESK_DIRECT.SELF) {
            this.n_grap2.setX(this.n_grap.position.x);
            this.n_line2.setX(this.n_line1.position.x);
            console.log('this.n_grap11', this.n_grap.position, this.n_grap2.position, this.n_line1.position, this.n_line2.position)
        }


        if (isHasGrap) {
            this.createShowCard(len - 1, handCards[len - 1], this.n_grap2);
            len -= 1;
        }

        for (let i = 0; i < len; i++) {
            this.createShowCard(i, handCards[i], this.n_line2);
        }
        // callback && callback();
    }

    //判断摸牌堆是否有牌
    private getIsHasGrapCard() {
        for (let i = this.arr_ncardList.length - 1; i >= 0; i--) {
            if (this.arr_ncardList[i].getCardType() == E_CARD_TYPE.HAND_GRAP_CARD) {
                return true;
            }
        }
        return false;
    }

    // 是否庄家
    private getIsGrap(player: IHandCard) {
        let handCount = player.handCards.length;
        let isGrap = twslzmjComFunc.checkIsOperator(handCount, player.opGroups);
        return isGrap;
    }


    //是否更新牌 是否有插入动画
    private deleteCard(value: number, isUpdate: boolean, isInsertAni?: boolean) {
        //从数据中删除
        let ret = this.deleteValueFromList(value);
        let ret1 = this.deleteNodeFromList(value);
        if (!ret || !ret1) {
            console.error("deleteCard error:", !!ret, !!ret1)
            return
        }
        console.error("删除一个手牌：0x", value>>8, ret, !!ret1)
        if (ret1.getCardType() == E_CARD_TYPE.HAND_GRAP_CARD)
            isUpdate = false

        console.log("是否刷新手牌:",isUpdate);
        if (isUpdate) {
            this.updateHandCard(isInsertAni, () => {
                this.updateCardPos();
            });
        }
        if (ret1.node.isValid)
            ret1.node.destroy();

        this.n_grap.destroyAllChildren();
        return ret1;
    }

    //从数据数组中删除
    deleteValueFromList(value: number) {
        // console.log("------------deleteValueFromList:", this.m_cardList,value)
        for (let i = 0; i < this.m_cardList.length; i++) {
            if (this.m_cardList[i] == value) {
                let ret = this.m_cardList.splice(i, 1)
                return ret[0];
            }
        }
        return
    }
    //从节点数组中删除
    deleteNodeFromList(value: number): MyHandCard {
        // console.log("-----------------deleteNodeFromList:", this.arr_ncardList.length)
        for (let i = this.arr_ncardList.length - 1; i >= 0; i--) {
            if (this.arr_ncardList[i].getCardValue() == value) {
                let ret = this.arr_ncardList.splice(i, 1)
                return ret[0];
            }
        }
        return
    }

    onPlayerAi(isAi: number) {
        this.m_isAi = isAi;
        if (isAi)
            EventDispatcher.dispatch(twslzmjEvent.TOUCH_HAND_CARD);
    }


    //是否横屏
    refeshSize(isHorizontal: boolean) {
        if (this.deskDirection == EDESK_DIRECT.SELF) {
            console.log("横屏适配：refeshSize")
            this.isHorizontal = isHorizontal;
            this.n_line1.setX(isHorizontal ? -550 : -339);
            this.n_line2.setX(isHorizontal ? -550 : -339);
            this.n_line2.getComponent(UITransform).width = isHorizontal ? 1000 : 550;
            this.n_grap.setX(isHorizontal ? 512 : 262.5);
            this.n_grap2.setX(isHorizontal ? 512 : 262.5);
            if (this.arr_ncardList && this.arr_ncardList.length) {
                this.syncCardPos();
                this.updateCardPos();
            }
        }
    }

    //同步每个牌的位置
    syncCardPos() {
        for (let i = this.arr_ncardList.length - 1; i >= 0; i--) {
            if (this.arr_ncardList[i].getCardType() == E_CARD_TYPE.HAND_CARD) {
                if (this.arr_ncardList[i].isValid)
                    this.arr_ncardList[i].node.position = this.getCardPos(i);
            }
        }
    }

    //标记手牌里的花牌
    onTagHua(data: IOperationResult) {
        this.m_huaCards = data.opCards;
    }

    exChangeHuaCard(data: IBuHuaZhaPai) {
        //替换数据
        console.log("----m_cardList:", this.m_cardList)
        console.log("---缓存的花牌数据:",this.m_huaCards)
        for (let i = 0; i < this.m_cardList.length; i++) {
            for (let j = 0; j < this.m_huaCards.length; j++) {
                if (this.m_cardList[i] == this.m_huaCards[j]) {
                    this.m_cardList[i] = data.cards[j];
                    console.error("补花0:", this.m_huaCards[j] , data.cards[j] )
                }
            }
        }

        //替换节点
        console.log("----arr_ncardList:", this.arr_ncardList)
        for (let i = 0; i < this.arr_ncardList.length; i++) {
            for (let j = 0; j < this.m_huaCards.length; j++) {
                let vaule = this.m_huaCards[j];
                if (this.arr_ncardList[i].getCardValue() == vaule) {
                    this.arr_ncardList[i].setCardSprite(data.cards[j])
                    console.error("补花1:", this.m_huaCards[j], data.cards[j], data.cards[j].toString(16))
                }
            }
        }
        this.m_huaCards = [];
    }

    findHandsIsHave(value: number){
        return this.m_cardList.find( item => item == value )
    }
    // setIsAi(data:any){
    //     let userId = data.userId;
    //     let isAi = data.isAi;
    //     this.m_isAi = isAi;
    // }
}



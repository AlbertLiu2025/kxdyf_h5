import { Prefab } from 'cc';
import { _decorator, Component, Node } from 'cc';
import { IOperation, IOutCard } from '../config/xgsszmjProtoInterface';
import { instantiate } from 'cc';
import { EDESK_DIRECT, IOUTCARDINFO } from '../config/xgsszmjConst';
import { Layout } from 'cc';
import { Ocard } from './Ocard';
import { Vec2 } from 'cc';
import { Vec3 } from 'cc';
import { ExgsszmjOPCODE } from '../config/xgsszmjOpcode';
import { tween } from 'cc';
import { v3 } from 'cc';
import { math } from 'cc';
import { UITransform } from 'cc';
import { OutCardCtrl } from './OutCardCtrl';
import { CardBase, E_CARD_TYPE } from 'common/base/mahjong/CardBase';
const { ccclass, property } = _decorator;

@ccclass('OutCard')
export class OutCard extends CardBase {
    private cardPrefab: Prefab;
    private deskDirection: EDESK_DIRECT;

    private _outCardList: Ocard[] = [];


    protected onLoad(): void {
        let name = this.node.name;
        name = name.replace("out", "");
        this.deskDirection = Number(name);
    }

    start() {

    }

    reset() {
        this._outCardList = [];
        this.node.destroyAllChildren();
    }

    setCardPrefab(prefab: Prefab) {
        this.cardPrefab = prefab;
    }

    //出牌动画
    outCardAni(data: IOUTCARDINFO,callback:Function) {
        let len = this._outCardList.length;
        console.log("chudijigeweizhi:",)
        let pos = this.getCardPos(len);
        let endWorldPos = this.node.getComponent(UITransform).convertToWorldSpaceAR(pos);

        let card = instantiate(this.cardPrefab);
        card.parent = this.node.parent;
        card.getComponent(Ocard).setCardSprite(data.value);
        card.setWorldPosition(data.worldPos);

        // const constVe3Arr = [
        //     v3(0,100,0),v3(-50,0,0),v3(0,-100,0),v3(50,0,0)
        // ]

        const speed = 2000;
        let distance = Vec2.distance(card.worldPosition, endWorldPos);

        let time = distance / speed;

        tween(card.worldPosition)
            .to(time, { x: endWorldPos.x, y: endWorldPos.y, z: endWorldPos.z }, {
                onUpdate: (target: Vec3, ratio) => {
                    card.setWorldPosition(v3(target.x, target.y, target.z))
                },
            })
            .call(() => {
                card.destroy();
                let lastCard = this.checkLastCard(data.value);
                if (lastCard) {
                    lastCard.setChildActive(true);
                    callback && callback(lastCard.node)
                }
                    // this.node.parent.getComponent(OutCardCtrl).showArrow(lastCard.node);
            })
            .start();
    }


    checkLastCard(value) {
        if (!this._outCardList.length) {
            console.error('this._outCardList.length:', this._outCardList.length)
            return
        }
        let lastCard = this._outCardList[this._outCardList.length - 1]
        if (lastCard.getCardValue() == value) {
            return lastCard
        }
        console.error('cardValue:', lastCard.getCardValue(), value)
        return
    }

    //先创建出牌 等动画播放完显示
    outCard(cardValue: number, isActive: boolean): Node {
        let card = instantiate(this.cardPrefab);
        card.parent = this.node;
        let oCardTs = card.getComponent(Ocard);
        oCardTs.setCardType(E_CARD_TYPE.OUT_CARD);
        oCardTs.setCardSprite(cardValue);
        this._outCardList.push(oCardTs);
        let len = this._outCardList.length;
        //右边层级问题单独处理
        let position = this.getCardPos(len - 1);
        card.setPosition(position);
        if (this.deskDirection == EDESK_DIRECT.SELF) {
            card.setSiblingIndex(-len);
        } else if (this.deskDirection == EDESK_DIRECT.RIGHT) {
            card.setSiblingIndex(-len);
        } else if (this.deskDirection == EDESK_DIRECT.TOP) {

        } else if (this.deskDirection == EDESK_DIRECT.LEFT) {

        }
        // card.setScale(this.getCardScale());

        if (!isActive) {
            oCardTs.setChildActive(false);
            //上一个强制显示
            let len = this._outCardList.length
            if (len > 2) {
                this._outCardList[len - 2].setChildActive(true);
            }
        }
        return card
    }

    getCardScale(){
        const cScaleArr = [0.91,0.91,0.91,0.91];
        let scale = cScaleArr[this.deskDirection];
        return v3(scale,scale,1);  
    }


    getCardPos(idx: number): math.Vec3 {
        let x, y = 0;
        if (this.deskDirection == EDESK_DIRECT.SELF) {
            x = 19 + (idx % 12) * 36;
            y = idx < 12 ? -21.5 : 21.5;
        } else if (this.deskDirection == EDESK_DIRECT.RIGHT) {
            x = idx < 12 ? 73 : 25;
            y = 22 + (idx % 12) * 29;
        } else if (this.deskDirection == EDESK_DIRECT.TOP) {
            x = -19 + (idx % 12) * -36;
            y = idx < 12 ? 21.5 : -21.5;
        } else if (this.deskDirection == EDESK_DIRECT.LEFT) {
            x = idx < 12 ? -13 : 35;
            y = -22 + (idx % 12) * -29;
        }
        return v3(x, y, 0);
    }

    removeLastCard(data: IOperation,time:number) {
        if (data.opCode == ExgsszmjOPCODE.OPE_PENG || data.opCode == ExgsszmjOPCODE.OPE_GANG || data.opCode == ExgsszmjOPCODE.OPE_HU) {
            if (!this._outCardList.length)
                return
            let card = this._outCardList.pop()
            if (data.opCard == card.getCardValue()) {
                this.scheduleOnce(()=>{
                    if(card.node.isValid)
                    card.node.destroy();
                },time)
            }
            return card;
        }
    }




}

import { _decorator, Component, Node } from 'cc';
import { IBuHua, IDealCard, IGameOver, IGrapCard, IOutCard, IPlayerInfo, ITingInfo } from '../config/xgsszmjProtoInterface';
import { MyHandCard } from './MyHandCard';
import { HandCard } from './HandCard';
import { Prefab } from 'cc';
import { xgsszmjGameData } from '../data/xgsszmjGameData';
import { kUserInfoData } from 'common/data/UserData/UserInfoData';
import { kHallDataInterface } from 'modules/hall/data/HallDataInterface';
import { EventDispatcher } from 'framework/event/EventDispatcher';
import { xgsszmjEvent } from '../config/xgsszmjEvent';
import { Utils } from 'framework/utils/Utils';
import { Size } from 'cc';
import { Widget } from 'cc';
import xgsszmjComFunc from '../ctrl/xgsszmjComFunc';
const { ccclass, property } = _decorator;

@ccclass('HandCardCtrl')
export class HandCardCtrl extends Component {

    @property(Prefab)
    prefab_handCardArr:Prefab[] = [];

    @property(Prefab)
    prefab_showhandCardArr:Prefab[] = [];

    private _handArr: HandCard[] = [];

    protected onLoad(): void {
        for(let i = 0; i<4; i++){
            let headNode = this.node.getChildByName("hand"+i);
            if(headNode){
                let handcard:HandCard = headNode.getComponent(HandCard);
                handcard.setCardPrefab(this.prefab_handCardArr[i],this.prefab_showhandCardArr[i]);
                this._handArr.push(handcard);
            }
        }
    }

    protected start(): void {
        let isHorizontal = xgsszmjComFunc.getIsHorizontal();
        console.log("HandCardCtrlrefeshSizerefeshSize:",isHorizontal)
        // this.refeshSize(isHorizontal);
    }

    //用户摸牌
    grapCard( data:IGrapCard ){
        let cid = xgsszmjGameData.getInstance().getClientSeatId(data.seatId);
        this._handArr[cid].grapCard(data);
    }

    //用户托管通知
    onPlayerAi( data:any ){
        let userId = data.userId;
        let isAi = data.isAi;
        if(userId == kUserInfoData.getUserId()){
            this._handArr[0].onPlayerAi(isAi);
        }
    }


    //发牌
    dealCard( data: IDealCard){
        for(let i = 0; i<this._handArr.length; i++){
            this._handArr[i].dealCard(data);
        }
        // this._handArr[0].calculateAllCardPos(data.cards.length);
        // this._handArr[0].cretaMyCard(data.cards,0,data.cards.length)
    }

    syncPlayerHandCard( data: IPlayerInfo,cid?:number){
        if(cid === undefined)
        cid = xgsszmjGameData.getInstance().getClientSeatId(data.seatId);
        this._handArr[cid].syncOnePlayerCard(data);
    }

    //出牌
    outCard( data: IOutCard,cid?:number){
        if(cid === undefined)
        cid = xgsszmjGameData.getInstance().getClientSeatId(data.seatId);

        if(cid == 0)
            this.resetTingCard();
        
        this._handArr[cid].outCard(data);
    }

    //碰杠
    onOperation( data: any,cid?:number){
        if(cid === undefined)
            cid = xgsszmjGameData.getInstance().getClientSeatId(data.seatId);
        this._handArr[cid].onOperation(data);
    }

    //听牌信息
    myTingCard(ting:ITingInfo[]){
        this._handArr[0].tingCard(ting);
    }

    //胡牌 展示手牌
    showCard(data:IGameOver,callback?:Function){
        return new Promise<void>((resolve) => {
            //统计到4个人都倒排之后 延长1秒进行下一项
            let callbackCount = 0;
            let fun = ()=>{
                callbackCount++;
                if(callbackCount == 4){
                    callback && callback();
                    resolve();
                }
            }
            
            //自摸和放炮展示时间不一样
            data.players.forEach(async ( player:IPlayerInfo)=>{
                let times = 0; 
                //放炮
                if((data.endType == 1 || data.endType == 3)){
                    times = player.status == 1 ? 0 : 1000;
                }
                if(times)
                await Utils.delayWait(times);
                let cid = xgsszmjGameData.getInstance().getClientSeatId(player.seatId);
                this._handArr[cid].showCard(player);
                fun && fun();
            })
		});
    }
    
    resetTingCard(){
        this._handArr[0].resetTingCard();
        EventDispatcher.dispatch(xgsszmjEvent.CLOSE_TING_LAYER);
    }

    onBuHua(data:IBuHua){
        let cid = xgsszmjGameData.getInstance().getClientSeatId(data.seatId);
        if(cid == 0){
            console.log("SelfBuhua:",data)
            this._handArr[cid].onBuHua(data);
        }
    }

    reset(){
        this._handArr.forEach( ( card )=>{
            card.reset()
        })

        console.log("handcardctrl___reset")
        // this.n_maskAi.active = false;
    }

    refeshSize(isHorizontal:boolean){
        this._handArr[0].refeshSize(isHorizontal);
        this._handArr[1].getComponent(Widget).right = isHorizontal ? 150 : 0;
        this._handArr[3].getComponent(Widget).left = isHorizontal ? 150 : 0;
    }


    // hideMaskAi(){
    //     this.n_maskAi.active = false;
    // }
}



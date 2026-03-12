import { _decorator, Component, Node } from 'cc';
import { IBuHua, IDealCard, IGrabCard, IHandCard, IHandCards, IOperationResult, IOpGroup, IPlayerInfo, ITingInfo } from '../config/twslzmjProtoInterface';
import { MyHandCard } from './MyHandCard';
import { HandCard } from './HandCard';
import { Prefab } from 'cc';
import { twslzmjGameData } from '../data/twslzmjGameData';
import { kUserInfoData } from 'common/data/UserData/UserInfoData';
import { kHallDataInterface } from 'modules/hall/data/HallDataInterface';
import { EventDispatcher } from 'framework/event/EventDispatcher';
import { twslzmjEvent } from '../config/twslzmjEvent';
import { Utils } from 'framework/utils/Utils';
import { Size } from 'cc';
import { Widget } from 'cc';
import twslzmjComFunc from '../ctrl/twslzmjComFunc';
import { BaseView } from 'common/base/BaseView';
const { ccclass, property } = _decorator;

@ccclass('HandCardCtrl')
export class HandCardCtrl extends BaseView {

    @property(Prefab)
    prefab_handCardArr:Prefab[] = [];

    @property(Prefab)
    prefab_showhandCardArr:Prefab[] = [];

    private _handArr: HandCard[] = [];

    initEvents(): void {
        this._eventFuncMap = {}

    }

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
        let isHorizontal = twslzmjComFunc.getIsHorizontal();
        console.log("HandCardCtrlrefeshSizerefeshSize:",isHorizontal)
        this.refeshSize(isHorizontal);
    }

    //用户摸牌
    grapCard( data:IGrabCard ){
        let cid = twslzmjGameData.getInstance().getClientSeatId(data.seatId);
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
    }

    syncPlayerHandCard( data: IPlayerInfo){
        let cid = twslzmjGameData.getInstance().getClientSeatId(data.seatId);
        this._handArr[cid].syncOnePlayerCard(data);
        // this._handArr[cid].setTingOpCode(data.tingOpcode);
    }

    //出牌
    outCard( data: IOperationResult,cid?:number){
        if(cid === undefined)
        cid = twslzmjGameData.getInstance().getClientSeatId(data.seatId);

        if(cid == 0)
            this.resetTingCard();
        
        this._handArr[cid].outCard(data);
    }

    //碰杠
    onOperation( data: IOperationResult,cid?:number){
        if(cid === undefined)
            cid = twslzmjGameData.getInstance().getClientSeatId(data.seatId);
        this._handArr[cid].onOperation(data);
    }

    //听牌信息
    myTingCard(ting:ITingInfo[]){
        this._handArr[0].tingCard(ting);
    }

    //胡牌 展示手牌
    showCard(data:IHandCards,callback?:Function){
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
            data.handCards.forEach(async ( handcard:IHandCard , index:number )=>{
                let times = 0; 
                //放炮
                if(times)
                await Utils.delayWait(times);
                let cid = twslzmjGameData.getInstance().getClientSeatId(index+1);
                this._handArr[cid].showCard(handcard);
                fun && fun();
            })
		});
    }
    
    resetTingCard(){
        this._handArr[0].resetTingCard();
        EventDispatcher.dispatch(twslzmjEvent.CLOSE_TING_LAYER);
    }

    //标记手里面的花牌
    onTagHua(data:IOperationResult){
        let cid = twslzmjGameData.getInstance().getClientSeatId(data.seatId);
        if(cid == 0){
            this._handArr[cid].onTagHua(data);
        }
    }

    exChangeHuaCard(data:IBuHua){
        let cid = twslzmjGameData.getInstance().getClientSeatId(data.seatId);
        if(cid == 0){
            this._handArr[cid].exChangeHuaCard(data);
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



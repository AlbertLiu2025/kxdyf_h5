import { Prefab } from 'cc';
import { _decorator, Component, Node } from 'cc';
import { OptCard } from './OptCard';
import { xgpghmjGameData } from '../data/xgpghmjGameData';
import { IPlayerInfo } from '../config/xgpghmjProtoInterface';
import { Widget } from 'cc';
import xgpghmjComFunc from '../ctrl/xgpghmjComFunc';
const { ccclass, property } = _decorator;

@ccclass('OptCardCtrl')
export class OptCardCtrl extends Component {

    @property(Prefab)
    prefab_optCardUpArr:Prefab[] = [];

    @property(Prefab)
    prefab_optCardDownArr:Prefab[] = [];
    
    private _handArr: OptCard[] = [];

    protected onLoad(): void {
        for(let i = 0; i<4; i++){
            let headNode = this.node.getChildByName("opt"+i);
            if(headNode){
                let card:OptCard = headNode.getComponent(OptCard);
                card.setCardPrefabUp(this.prefab_optCardUpArr[i]);
                card.setCardPrefabDown(this.prefab_optCardDownArr[i]);
                this._handArr.push(card);
            }
        }
    }

    protected start(): void {
        let isHorizontal = xgpghmjComFunc.getIsHorizontal();
        this.refeshSize(isHorizontal);
    }

    syncOutCard(player:IPlayerInfo){
        let cid = xgpghmjGameData.getInstance().getClientSeatId(player.seatId);
        player.groups.forEach((group)=>{
            this._handArr[cid].onOperation(group);
        })
    }

    onOperation(data:any,cid?:number){
        if(cid === undefined)
        cid = xgpghmjGameData.getInstance().getClientSeatId(data.seatId)
        this._handArr[cid].onOperation(data);
    }

    refeshSize(isHorizontal:boolean){
        this._handArr[0].getComponent(Widget).bottom = isHorizontal ? 300 : 400;
        this._handArr[1].getComponent(Widget).right = isHorizontal ? 150 : 0;
        this._handArr[3].getComponent(Widget).left = isHorizontal ? 150 : 0;
    }

    reset(){
        this._handArr.forEach( ( card )=>{
            card.reset()
        } )
    }

}



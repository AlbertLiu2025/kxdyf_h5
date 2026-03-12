import { Prefab } from 'cc';
import { _decorator, Component, Node } from 'cc';
import { xgsszmjGameData } from '../data/xgsszmjGameData';
import { instantiate } from 'cc';
import { CardBase } from 'common/base/mahjong/CardBase';
import { IBuHua, IPlayerInfo } from '../config/xgsszmjProtoInterface';
import { Ocard } from './Ocard';
import { ExgsszmjOPCODE } from '../config/xgsszmjOpcode';
import xgsszmjComFunc from '../ctrl/xgsszmjComFunc';
import { EDESK_DIRECT } from '../config/xgsszmjConst';
const { ccclass, property } = _decorator;

@ccclass('HuaCardCtrl')
export class HuaCardCtrl extends Component {

    @property(Prefab)
    prefab_huaCardArr:Prefab[] = [];

    private _huaNodeArr: Node[] = [];

    protected onLoad(): void {
        for(let i = 0; i<4; i++){
            let huaNode = this.node.getChildByName("hua"+i);
            this._huaNodeArr.push(huaNode);
        }
    }

    reset(){
        this._huaNodeArr.forEach( node => node.destroyAllChildren() )
    }

    syncHuaCard(player:IPlayerInfo){
        let cid = xgsszmjGameData.getInstance().getClientSeatId(player.seatId);
        player.groups.forEach((group)=>{
            if(group.opCode == ExgsszmjOPCODE.OPE_SHA_BAO && group.extern == 'last'){
                group.cards.forEach( value => {
                    let card = instantiate(this.prefab_huaCardArr[cid]);
                    card.getComponent(Ocard).setCardSprite(value);
                    this.setCardScale(cid,card);
                    card.parent = this._huaNodeArr[cid];
                })
            }
        })
    }

    setCardScale( cid:number , node:Node ){
        if(cid == EDESK_DIRECT.SELF || cid == EDESK_DIRECT.TOP){
            xgsszmjComFunc.setNodeScaleBySize(28.5,42.75,node);
        }else{
            xgsszmjComFunc.setNodeScaleBySize(37.5,33,node);
        }
    }

    onBuHua(data:IBuHua,cid?:number){
        if(cid === undefined)
        cid = xgsszmjGameData.getInstance().getClientSeatId(data.seatId)

        data.newHuaCards.forEach( value => {
            let card = instantiate(this.prefab_huaCardArr[cid])
            card.getComponent(Ocard).setCardSprite(value);
            this.setCardScale(cid,card);
            card.parent = this._huaNodeArr[cid];
        })
    }

}



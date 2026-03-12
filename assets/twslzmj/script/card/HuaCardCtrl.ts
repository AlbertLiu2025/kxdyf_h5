import { Prefab } from 'cc';
import { _decorator, Component, Node } from 'cc';
import { twslzmjGameData } from '../data/twslzmjGameData';
import { instantiate } from 'cc';
import { CardBase } from 'common/base/mahjong/CardBase';
import { IBuHua, IOperationResult, IPlayerInfo } from '../config/twslzmjProtoInterface';
import { Ocard } from './Ocard';
import { EtwslzmjOPCODE } from '../config/twslzmjOpcode';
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
        let cid = twslzmjGameData.getInstance().getClientSeatId(player.seatId);
        player.opGroups.forEach((group)=>{
            if(group.opCode == EtwslzmjOPCODE.OPE_HUA_GANG){
                group.opCards.forEach( value => {
                    let card = instantiate(this.prefab_huaCardArr[cid])
                    card.getComponent(Ocard).setCardSprite(value);
                    card.parent = this._huaNodeArr[cid];
                })
            }
        })
    }

    onBuHua(data:IOperationResult,cid?:number){
        if(cid === undefined)
        cid = twslzmjGameData.getInstance().getClientSeatId(data.seatId)

        data.opCards.forEach( value => {
            let card = instantiate(this.prefab_huaCardArr[cid])
            card.getComponent(Ocard).setCardSprite(value);
            card.parent = this._huaNodeArr[cid];
        })
    }
}



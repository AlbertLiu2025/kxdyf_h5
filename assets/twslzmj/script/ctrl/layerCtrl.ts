import { _decorator, Component, Node } from 'cc';
import { kUserInfoData } from 'common/data/UserData/UserInfoData';
import { EventDispatcher } from 'framework/event/EventDispatcher';
import { kHallDataInterface } from 'modules/hall/data/HallDataInterface';
import { twslzmjEvent } from '../config/twslzmjEvent';
import { UITransform } from 'cc';
import { gameSizeRefresh } from './gameSizeRefresh';
import twslzmjComFunc from './twslzmjComFunc';
import { twslzmjGameData } from '../data/twslzmjGameData';
import { Utils } from 'framework/utils/Utils';
import { instantiate } from 'cc';
import { IOperationResult } from '../config/twslzmjProtoInterface';
const { ccclass, property } = _decorator;

@ccclass('layerCtrl')
export class layerCtrl extends Component {

    @property(Node)
    n_maskAi:Node = null;


    reset(){
        this.n_maskAi.active = false;
        for(let i = 0;i<4;i++){
            let node = this.node.getChildByName("player"+i);
            node.destroyAllChildren();
        }
    }

    protected start(): void {
        let isHorizontal = twslzmjComFunc.getIsHorizontal();
        this.refeshSize(isHorizontal);
    }

    public onPlayerAi( data:any){
        let userId = data.userId;
        let isAi = data.isAi;
        if(userId == kUserInfoData.getUserId()){
            this.n_maskAi.active = isAi;
        }
    }

    refeshSize(isHorizontal:boolean){
        let opTrans = this.n_maskAi.getChildByName("opMask").getComponent(UITransform);
        opTrans.height = isHorizontal ? 120 : 240;
        opTrans.width = isHorizontal ? 1150 : 680;
        this.n_maskAi.getChildByName("btn_cancelAi").setY(isHorizontal?215:270);
    }

    showTingTips(data:IOperationResult){
        let cid = twslzmjGameData.getInstance().getClientSeatId(data.seatId);
        let parentNode = this.node.getChildByName("player"+cid);

        Utils.loadPrefabAsync('twslzmj',"prefab/item/img_ting").then((prfab)=>{
            prfab.addRef();
            let node = instantiate(prfab);
            node.parent = parentNode;
        })
    }

    // hideTingTips(cid:number){
    //     if(cid === undefined)
    //         return;
    //     let parentNode = this.node.getChildByName("player"+cid);
    //     parentNode.destroyAllChildren();
    // }


    onBtn_click(event) {
        let name = event.target.name;

        console.log("layerCtrlonBtn_click__name:", name)

        switch (name) {
            case 'btn_cancelAi':
                kHallDataInterface.sendAi(0);
                break;
            default:
                break;
        }
    }
}



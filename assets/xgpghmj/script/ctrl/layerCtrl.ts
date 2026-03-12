import { _decorator, Component, Node } from 'cc';
import { kUserInfoData } from 'common/data/UserData/UserInfoData';
import { EventDispatcher } from 'framework/event/EventDispatcher';
import { kHallDataInterface } from 'modules/hall/data/HallDataInterface';
import { xgpghmjEvent } from '../config/xgpghmjEvent';
import { UITransform } from 'cc';
import { gameSizeRefresh } from './gameSizeRefresh';
import xgpghmjComFunc from './xgpghmjComFunc';
const { ccclass, property } = _decorator;

@ccclass('layerCtrl')
export class layerCtrl extends Component {

    @property(Node)
    n_maskAi:Node = null;

    reset(){
        this.n_maskAi.active = false;
    }
    protected start(): void {
        let isHorizontal = xgpghmjComFunc.getIsHorizontal();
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



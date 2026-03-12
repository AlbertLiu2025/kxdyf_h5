import { _decorator, Component, Node } from 'cc';
import { kUserInfoData } from 'common/data/UserData/UserInfoData';
import { EventDispatcher } from 'framework/event/EventDispatcher';
import { kHallDataInterface } from 'modules/hall/data/HallDataInterface';
import { xgsszmjEvent } from '../config/xgsszmjEvent';
import { UITransform, Sprite } from 'cc';
import { gameSizeRefresh } from './gameSizeRefresh';
import xgsszmjComFunc from './xgsszmjComFunc';
import { Utils } from 'framework/utils/Utils';
const { ccclass, property } = _decorator;

@ccclass('layerCtrl')
export class layerCtrl extends Component {

    @property(Node)
    n_maskAi:Node = null;

    reset(){
        this.n_maskAi.active = false;
    }
    protected start(): void {
        let isHorizontal = xgsszmjComFunc.getIsHorizontal();
        // this.refeshSize(isHorizontal);
    }

    public onPlayerAi( data:any){
        let userId = data.userId;
        let isAi = data.isAi;
        if(userId == kUserInfoData.getUserId()){
            this.n_maskAi.active = isAi;
        }
        if (data.isMatch){
            let sp_bg = this.n_maskAi.getChildByName("btn_cancelAi").getComponent(Sprite);
            let path = "xgsszmj@res/table/btn_seat.png"
            Utils.loadSpriteFromBundle(sp_bg, path);
            this.n_maskAi.getChildByName("btn_cancelAi").getComponent(UITransform).setContentSize(178, 64);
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



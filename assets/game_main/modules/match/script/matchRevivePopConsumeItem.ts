import { _decorator, Component, Node, Sprite, Label } from 'cc';
import { IReviveNotify } from '../../../match/script/data/matchConst';
import { kUserInfoData } from 'common/data/UserData/UserInfoData';
import { matchRvivePop } from './matchRvivePop';
const { ccclass, property } = _decorator;

@ccclass('matchRevivePopConsumeItem')
export class matchRevivePopConsumeItem extends Component {

    data: any = null;
    tmpDelegate: any = null;
    onLoad() {

    }

    start() {

    }

    onDestroy() {
        
    }

    init(object: any, data: any, tmpActive: boolean) {
        this.data = data;
        this.tmpDelegate = object;
        this.node.getChildByName("img_sel").active = false
        this.node.getChildByName("img_nor").active = true
        let sp_icon = this.node.getChildByName("sp_icon").getComponent(Sprite);
        let lbl_num = this.node.getChildByName("lbl_num").getComponent(Label);
        lbl_num.string = "×" + data.need_count;
        this.node.getChildByName("lbl_or").active = tmpActive;
        kUserInfoData.requestGoodsDetailInfoById(data.prop_type, sp_icon);
    }

    getData(){
        return this.data;
    }

    onBtn_itemClick(event) {
        this.tmpDelegate.updateSelectProp(this.data);
        this.node.getChildByName("img_sel").active = true
        this.node.getChildByName("img_nor").active = false
    }
}

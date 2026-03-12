import { _decorator, Component, Node } from 'cc';
import { IMatchItemInfo } from '../../../../match/script/data/matchConst';
import { Label } from 'cc';
import { Sprite } from 'cc';
import { PopupManager } from 'common/base/PopupManager';
import { PopupId } from 'common/data/config/PopupConfig';
import { Utils } from 'framework/utils/Utils';
const { ccclass, property } = _decorator;

@ccclass('itemHistroy')
export class itemHistroy extends Component {

    @property(Label)
    lbl_name: Label = null;

    @property(Label)
    lbl_time: Label = null;

    @property(Sprite)
    sp_icon: Sprite = null;

    private m_data: IMatchItemInfo = null;

    init( data: IMatchItemInfo){
        this.m_data = data;
        this.setTypeName();
        this.syncSquareBg();
        this.lbl_time.string = Utils.formatDateYYYYMMDD(new Date(data.endtime));
    }

    setTypeName(){
        let strArr = ['日賽', '週賽', '月賽', '年賽' ,'歡樂時賽'];
        this.lbl_name.string = strArr[this.m_data.matchproperty];
    }

    syncSquareBg() {
        //福利赛标识：0?:日赛 1?:周赛 2?:月赛 3?:年赛 4?:时赛
        let str = "res/page/orangeSquare";
        if (this.m_data.matchproperty == 0) {
            str = "res/page/blueSquare";
        } else if (this.m_data.matchproperty == 4) {
            str = "res/page/greenSquare";
        }

        str = 'resources@' + str;
        Utils.loadSpriteFromBundle(this.sp_icon, str);
    }

    onBtn_click(event:any){
        PopupManager.show(PopupId.MATCH_REPORT, { data: this.m_data });
    }

}



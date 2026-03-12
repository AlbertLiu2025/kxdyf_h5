import { Label } from 'cc';
import { instantiate } from 'cc';
import { Prefab } from 'cc';
import { _decorator, Component, Node } from 'cc';
import { BasePopup } from 'common/base/BasePopup';
import { EItemPanelType, matchItem } from 'modules/hall/view/match/matchItem';
import { matchItemSimple } from 'modules/hall/view/match/matchItemSimple';
const { ccclass, property } = _decorator;

@ccclass('matchTypeList')
export class matchTypeList extends BasePopup {

    @property(Node)
    n_scrollViewContent: Node = null;

    @property(Label)
    lbl_title: Label = null;

    @property(Prefab)
    pre_item: Prefab = null;

    @property(Prefab)
    pre_item_simple: Prefab = null;

    private m_data: any = null;

    start() {

    }

    show(arg?: any): void {
        super.show(arg);

        this.m_data = arg.data;

        this.initTitle(arg.type);
        
        this.initItemList();
    }

    initItemList() {
        this.n_scrollViewContent.destroyAllChildren();
        for (let i = 0; i < this.m_data.length; i++) {
            let item = null;
            if (i == 0) {
                item = instantiate(this.pre_item);
                item.getComponent(matchItem).e_itemPanelType = EItemPanelType.HORIZONTAL;
                item.getComponent(matchItem).init(this.m_data[i]);
            } else {
                item = instantiate(this.pre_item_simple);
                item.getComponent(matchItemSimple).init(this.m_data[i]);
            }
            item.parent = this.n_scrollViewContent;
            item.active = true;
        }
    }

    initTitle( type:number ){
        let strArr = ['日賽', '週賽', '月賽', '年賽' ,'歡樂時賽'];
        this.lbl_title.string = strArr[type];
    }

    onBtn_click(event: any, data: string) {
        let name = event.target.name;
        switch (name) {
            case 'btn_back':
                this.hidden();
                break;
            default:
                break;
        }
    }

 
}



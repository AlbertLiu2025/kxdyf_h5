import { Size } from 'cc';
import { Prefab } from 'cc';
import { instantiate, Vec3 } from 'cc';
import { _decorator, Component, Node } from 'cc';
import { BaseLayer } from 'common/base/BaseLayer';
import TableView, { TableViewCellNode } from 'common/component/TableView';
import { faceItem } from 'modules/chat/view/faceItem';
import { matchItem } from 'modules/hall/view/match/matchItem';
import { IMatchItemInfo } from '../data/matchConst';
import { UITransform } from 'cc';
import { Label } from 'cc';
import { PopupManager } from 'common/base/PopupManager';
import { PopupId } from 'common/data/config/PopupConfig';
const { ccclass, property } = _decorator;


@ccclass('matchTypePanel')
export class matchTypePanel extends BaseLayer {

    private m_data:IMatchItemInfo[] = [];

    @property(Prefab)
    n_Item:Prefab = null;

    @property(Label)
    lbl_title:Label = null;

    @property(TableView)
    m_tableView:TableView = null;

    start() {
        // console.log("timeMatchPane____start:",this.n_Item)
    }

    show(args:any){
        super.show(args);
        this.m_data = args.data;
        this.m_tableView.reloadData();

        this.initUI();
    }

    initUI() {
        let strArr = ['日賽', '週賽', '月賽', '年賽' ,'歡樂時賽'];
        this.lbl_title.string = strArr[this.getPanelType()];
    }


    getPanelType() {
        return this.m_data[0].matchproperty;
    }

    updateData(args:any){
        this.m_data = args.data;
        this.m_tableView.setData(this.m_data);
        this.m_tableView.reloadData();
    }

    //------tableview 相关
    numberOfCellsInTableView() {
        return this.m_data.length;
    }

    tableCellSizeForIndex() {
        return this.n_Item.data.getComponent(UITransform).contentSize;
    }

    updateItem(idx: number, cell: TableViewCellNode) {
        let item = cell.getChildByName("n_match_list_item")
        if (!item) {
            item = instantiate(this.n_Item)
            item.name = "n_match_list_item"
            cell.addChild(item)
            item.position = new Vec3(0, 0, 0);
        }
        item.getComponent(matchItem).init(this.m_data[idx])
    }

    onBtn_click(event) {
        let name = event.target.name;

        switch (name) {
            case 'lbl_lookAll':
                PopupManager.show(PopupId.MATCH_TYPE_LIST, { type:this.getPanelType(),  data: this.m_data })
                break;
            default:
                break;
        }
    }
}



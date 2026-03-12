import { Label, Color } from 'cc';
import { Size, instantiate, Vec3 } from 'cc';
import { _decorator, Component, Node } from 'cc';
import { BasePopup } from 'common/base/BasePopup';
import { PopupManager } from 'common/base/PopupManager';
import TableView, { TableViewCellNode } from 'common/component/TableView';
import { PopupId } from 'common/data/config/PopupConfig';
import { faceItem } from 'modules/chat/view/faceItem';
import { IMatchItemInfo } from '../../../../match/script/data/matchConst';
import { kMatchDataInterface } from '../../../../match/script/data/matchDataInterface';
import { kSocketManager } from 'framework/net/socket/SocketManager';
import { PhpSocketCmd } from 'framework/net/socket/PhpSocketCmd';
import { myMatchItem } from './item/myMatchItem';
import { IMatchInfo, matchRecoredItem } from './item/matchRecoredItem';
import { Toggle } from 'cc';
const { ccclass, property } = _decorator;

enum ETOGGLE_TYPE {
    MATCH,
    HISTROY,
}

@ccclass('myMatchWin')
export class myMatchWin extends BasePopup {

    @property(Node)
    n_toggle:Node = null;

    @property(Node)
    n_item_my_match:Node = null;

    @property(Node)
    n_item_recorded:Node = null;

    @property(Node)
    n_recordeTitle:Node = null;

    @property(TableView)
    myMatch_tableView: TableView = null;

    @property(TableView)
    recorded_tableView: TableView = null;

    @property(Toggle)
    tog_recorde:Toggle = null;

    n_noTips:Node = null;

    private m_myMatchDataArr:Array<IMatchItemInfo> = [];
    private m_srcRecordDataArr:Array<any> = [];
    private m_myRecordDataArr:Array<any> = [];
    private m_curChooseType:ETOGGLE_TYPE = 0;

    protected onLoad(): void {
        super.onLoad();
        kMatchDataInterface.setObserver(this);

        this.n_noTips = this.node.getChildByName('lbl_noTips');
    }

    protected onDestroy(): void {
        super.onDestroy();
        kMatchDataInterface.clearObserver(this);
    }

    start() {
        this.chooseToggle(ETOGGLE_TYPE.MATCH)
    }


    chooseToggle(type: ETOGGLE_TYPE) {

        for (let i = 0; i < 2; i++) {
            let n_toggle = this.n_toggle.getChildByName("toggleBtn_" + i);
            let lbl_text = n_toggle.getChildByName('lbl_text').getComponent(Label);
            let n_choose = n_toggle.getChildByName('choose');

            n_choose.active = i == type;
            lbl_text.color = i == type ? new Color(126, 220, 255, 255) : new Color(128, 140, 184, 255);
        }

        this.showPage(type);
    }

    showPage(type: ETOGGLE_TYPE) {

        this.m_curChooseType = type;
        this.n_recordeTitle.active = type == ETOGGLE_TYPE.HISTROY;
        this.myMatch_tableView.node.active = type == ETOGGLE_TYPE.MATCH;
        this.recorded_tableView.node.active = type == ETOGGLE_TYPE.HISTROY;

        if(type == ETOGGLE_TYPE.MATCH){
            kMatchDataInterface.requestPhpGetSponsorList();
        }else{
            kSocketManager.sendMsg(PhpSocketCmd.PHP_MATCH_RECORD_MATCH_LIST,{});
        }
    }


    //------tableview 相关
    numberOfCellsInTableView() {
        if(this.m_curChooseType == ETOGGLE_TYPE.MATCH){
            return this.m_myMatchDataArr.length;
        }else{
            return this.m_myRecordDataArr.length;
        }
    }

    tableCellSizeForIndex() {

        if(this.m_curChooseType == ETOGGLE_TYPE.MATCH){
            return new Size(677,124)
        }else{
            return new Size(675,71)
        }
    }

    updateItem(idx: number, cell: TableViewCellNode) {
        let item = cell.getChildByName("n_item")
        if (!item) {
            if(this.m_curChooseType == ETOGGLE_TYPE.MATCH){
                item = instantiate(this.n_item_my_match);
            }else{
                item = instantiate(this.n_item_recorded);
            }
            item.name = "n_item"
            cell.addChild(item)
            item.position = new Vec3(0,0,0);
        }

        if(this.m_curChooseType == ETOGGLE_TYPE.MATCH){
            item.getComponent(myMatchItem).updateData(this.m_myMatchDataArr[idx]);
        }else{
            item.getComponent(matchRecoredItem).updateData(this.m_myRecordDataArr[idx]);
        }
        // item.getComponent(NormalListItem).updateData(this.m_dataList[idx])

    }


    onGetSponsorMatch( data : any){
        this.m_myMatchDataArr = [];
        data.info.sponsorlist.forEach((element:IMatchItemInfo) => {
            if(element.status == 1){
                this.m_myMatchDataArr.push(element);
            }
        });

        this.n_noTips.active = this.m_myMatchDataArr.length == 0;
        this.myMatch_tableView.reloadData();
    }

    onResponseData(data: any) {
        this.m_myRecordDataArr = [];
        this.m_srcRecordDataArr = data.info.list;
        this.m_myRecordDataArr = this.m_srcRecordDataArr;
        this.n_noTips.active = this.m_myRecordDataArr.length == 0;
        this.recorded_tableView.reloadData();
    }


    onToggleBtnClick(tog: Toggle, data: string) {

        let isClick = tog.isChecked;

        if(isClick){
            this.m_myRecordDataArr = this.m_srcRecordDataArr.filter( (item:IMatchInfo) => item.rewards != "")
        }else{
            this.m_myRecordDataArr = this.m_srcRecordDataArr;
        }

        this.n_noTips.active = this.m_myRecordDataArr.length == 0;
        this.recorded_tableView.reloadData();
    }


    onBtn_click(event: any, data: string) {
        let name = event.target.name;

        switch (name) {
            case 'btn_back':
                this.hidden();
                break;
            case 'toggleBtn_0':
            case 'toggleBtn_1':
                name = name.replace('toggleBtn_', "");
                let index = Number(name);
                this.chooseToggle(index);
                break;
            case 'btn_recorde':
                PopupManager.show(PopupId.MY_RECORDED_DETAIL_WIN);
                break;
            default:
                break;
        }
    }
}



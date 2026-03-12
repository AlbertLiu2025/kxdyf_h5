import { Label } from 'cc';
import { RichText } from 'cc';
import { _decorator, Component, Node } from 'cc';
import { BasePopup } from 'common/base/BasePopup';
import { SceneManager } from 'common/base/SceneManager';
import { kUserInfoData } from 'common/data/UserData/UserInfoData';
import { IDingshiWaitTable, IMatchDingJuMatchOverReward, IReviveInfo, IReviveNotify, IRoundListInfo } from '../../../match/script/data/matchConst';
import { matchData } from '../../../match/script/data/matchData';
import { instantiate } from 'cc';
import { Sprite } from 'cc';
import { kMatchDataInterface } from '../../../match/script/data/matchDataInterface';
import { ToastManager } from 'common/manager/ToastManager';
import { Utils } from 'framework/utils/Utils';
import { kPropConfig } from 'common/data/config/PropConfig';
import { matchRevivePopConsumeItem } from './matchRevivePopConsumeItem';
const { ccclass, property } = _decorator;

@ccclass('matchRvivePop')
export class matchRvivePop extends BasePopup {

    @property(Label)
    lbl_time: Label = null;

    @property(Label)
    lbl_tips: Label = null;

    @property(Label)
    lbl_score: Label = null;

    @property(Label)
    lbl_rank: Label = null;

    @property(Node)
    n_have: Node = null;

    @property(Node)
    n_huo: Node = null;

    @property(Node)
    n_propItem: Node = null;

    @property(Node)
    n_propItem1: Node = null;

    @property(Node)
    n_propContent: Node = null;

    private m_data: IReviveNotify = null;//复活数据
    private m_time: number = 10;//倒计时
    private m_callBack: Function = null;//点击按钮的回调

    private m_curReviveType: number = -1;


    start() {

    }

    protected onDestroy(): void {
        super.onDestroy();
        kMatchDataInterface.clearObserver(this);
    }

    protected onLoad(): void {
        super.onLoad();
        kMatchDataInterface.setObserver(this);
    }

    show(args?: any): void {
        super.show(args);
        this.m_callBack = args.callback;
        this.m_data = args.data;

        this.m_time = this.m_data.time || 10;
        this.unschedule(this.scheduleTime);
        this.schedule(this.scheduleTime, 1);

        this.initUI();
    }

    initUI() {
        // let waitTable: IDingshiWaitTable = matchData.getInstance().getWaitTable();
        // let cfg = matchData.getInstance().getProcessConfig();
        // let roundList: IRoundListInfo[] = cfg.stageList[0].roundList;
        // let curInfo = roundList[waitTable.curRoundCount - 1];
        // this.lbl_tips.string = `當前排名${this.m_data.rank}，前${curInfo.promotionNumber}晉級，復活後直接進入下一輪`;

        this.lbl_score.string = this.m_data.score.toString();
        this.lbl_rank.string = this.m_data.rank.toString();

        //消耗
        this.m_data.prop_list.forEach((item, index) => {
            let itemNode = instantiate(this.n_propItem);
            itemNode.active = true;
            itemNode.parent = this.n_propContent;
            itemNode.name = "propItem" + index
            itemNode.getComponent(matchRevivePopConsumeItem).init(this, item, index < this.m_data.prop_list.length - 1);
            if (index == 0) {
                itemNode.getChildByName("img_sel").active = true
                itemNode.getChildByName("img_nor").active = false
            }

            //拥有
            let itemNode1 = instantiate(this.n_propItem1);
            itemNode1.active = true;
            itemNode1.parent = this.n_have;
            let sp_icon1 = itemNode1.getChildByName("sp_icon").getComponent(Sprite);
            let lbl_num1 = itemNode1.getChildByName("lbl_num").getComponent(Label);

            kUserInfoData.requestGoodsDetailInfoById(item.prop_type,sp_icon1);

            if(item.prop_type == 0 || item.prop_type == 1 || item.prop_type == 2){
                lbl_num1.string = "×" + kUserInfoData.getMoneyById(item.prop_type, false);
            }else{
                lbl_num1.string = '×' + kUserInfoData.getPropNumByType(item.prop_type)
            }
        })
    }

    requestRevive() {
        let requestPropNum = 0
        if(this.m_curReviveType == 0 || this.m_curReviveType == 1 || this.m_curReviveType == 2){
            let num = kUserInfoData.getMoneyById(this.m_curReviveType, false);
            if(num > 0){
                requestPropNum = num;
            }
        }else{
            let num = kUserInfoData.getPropNumByType(this.m_curReviveType);
            if(num > 0){
                requestPropNum = num;
            }
        }
        if (requestPropNum == 0) {
            ToastManager.showToast('道具數量不足');
            return;
        }
        console.log("requestPropTyperequestPropType:",requestPropNum)

        kMatchDataInterface.requestRevive(this.m_curReviveType, true);
        this.closeSelf(true);
    }

    //复活响应之后刷新道具信息
    onReviveResponse(reviveInfo: IReviveInfo) {
        if(this.m_curReviveType>0){
            this.m_curReviveType = -1;
            if(this.m_curReviveType == 1){
                kUserInfoData.requestUserMoney();
            }else if(this.m_curReviveType == 10005){
                kUserInfoData.requestPropsCoreInfo();
            }
        }
    }



    scheduleTime() {
        this.lbl_time.string = this.m_time.toString();
        this.m_time--;
        if (this.m_time <= 0) {
            kMatchDataInterface.requestRevive(-1, false);
            this.closeSelf(false);
        }
    }


    closeSelf(isRevive: boolean) {
        this.unschedule(this.scheduleTime);
        this.hidden();
        this.m_callBack && this.m_callBack(isRevive);//是否复活
    }

    updateSelectProp(data: any){
        for (let i = 0; i < this.n_propContent.children.length; i++) {
            let item = this.n_propContent.getChildByName("propItem" + i)
            if (item){
                item.getChildByName("img_sel").active = false
                item.getChildByName("img_nor").active = true
            }
        }
        this.m_curReviveType = data.prop_type
    }


    onBtn_click(event) {
        let name = event.target.name;

        console.log("onBtn_click__name:", name)

        switch (name) {
            case 'btn_no':
                kMatchDataInterface.requestRevive(-1, false)
                this.closeSelf(false);
                break;

            case 'btn_yes':
                this.requestRevive();
                break;
            default:
                break;
        }
    }
}



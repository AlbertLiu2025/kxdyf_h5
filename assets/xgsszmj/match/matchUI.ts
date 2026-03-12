import { Label } from 'cc';
import { _decorator, Component, Node } from 'cc';
import { kMatchDataInterface } from '../../game_main/match/script/data/matchDataInterface';
import { IDingshiWaitTable, IMatchDingJuInfo, INotifyMatchTime, IReviveInfo, IReviveNotify, IRoundListInfo } from '../../game_main/match/script/data/matchConst';
import { matchData } from '../../game_main/match/script/data/matchData';
import { RichText } from 'cc';
import { PopupManager } from 'common/base/PopupManager';
import { Widget } from 'cc';
import { PopupId } from 'common/data/config/PopupConfig';
import { BaseView } from 'common/base/BaseView';
import { EventDispatcher } from 'framework/event/EventDispatcher';
import { xgsszmjEvent } from '../../xgsszmj/script/config/xgsszmjEvent';
import { xgsszmjPrefabId, xgsszmjPrefabInfo } from '../../xgsszmj/script/config/xgsszmjPrefabConfig';
import xgsszmjComFunc from '../../xgsszmj/script/ctrl/xgsszmjComFunc';
import { IGameOver } from '../../xgpghmj/script/config/xgpghmjProtoInterface';
const { ccclass, property } = _decorator;

@ccclass('matchUI')
export class matchUI extends BaseView {

    private lbl_round: Label;

    private lbl_title_4: Label;
    private lbl_jd: Label;
    private lbl_ls: Label;
    private lbl_js: Label;
    private lbl_jj: Label;

    private n_waitTip: Node;

    private rich_rank: RichText;
    private rich_wait: RichText;

    private n_timeTips: Node;
    private n_nextRoundTips: Node;
    private n_bg: Node;
    private n_result: Node;

    private m_curRank: number = 0;
    private m_totalRank: number = 0;
    private m_matchDingJuInfo: IMatchDingJuInfo = null;

    private m_isReceivedRevive: boolean = false; // 是否展示复活通知
    private m_overRewardData:any = null; // 结束奖励数据



    start() {
        let isHorizontal = xgsszmjComFunc.getIsHorizontal();
        this.refeshSize(isHorizontal);
    }

    refeshSize(isHorizontal: boolean) {
        let player1 = this.node.getChildByPath("resultNode/player1");
        let player3 = this.node.getChildByPath("resultNode/player3");

        player1.getComponent(Widget).right = isHorizontal ? 273 : 123;
        player3.getComponent(Widget).left = isHorizontal ? 273 : 123;
    }


    protected onLoad(): void {
        kMatchDataInterface.setObserver(this);
        this.lbl_round = this.node.getChildByPath('btn_round/lbl_round').getComponent(Label);
        this.lbl_title_4 = this.node.getChildByPath('matchInfoBg/lbl_title_4').getComponent(Label);
        this.lbl_jd = this.node.getChildByPath('matchInfoBg/lbl_jd').getComponent(Label);
        this.lbl_ls = this.node.getChildByPath('matchInfoBg/lbl_ls').getComponent(Label);
        this.lbl_js = this.node.getChildByPath('matchInfoBg/lbl_js').getComponent(Label);
        this.lbl_jj = this.node.getChildByPath('matchInfoBg/lbl_jj').getComponent(Label);
        this.n_waitTip = this.node.getChildByName('n_waitTip');
        this.rich_rank = this.n_waitTip.getChildByName('rich_rank').getComponent(RichText);
        this.rich_wait = this.n_waitTip.getChildByName('rich_table').getComponent(RichText);
        this.n_timeTips = this.node.getChildByName('n_timeTips');
        this.n_nextRoundTips = this.node.getChildByName('n_nextRoundTips');
        this.n_bg = this.node.getChildByName('bg');
        // this.n_result = this.node.getChildByName('resultNode');
    }

    public showMatchResult(data: IGameOver) {
        // this.n_result.active = true;
        PopupManager.showLayer(xgsszmjPrefabId.MATCH_RESULT, {
            prefabId: xgsszmjPrefabId.MATCH_RESULT,
            bundleName: xgsszmjPrefabInfo[xgsszmjPrefabId.MATCH_RESULT][1],
            prefabPath: xgsszmjPrefabInfo[xgsszmjPrefabId.MATCH_RESULT][2],
            parent: this.node.getChildByPath('resultNode'),
            data: data,
        })
    }

    onResponseMatchDingJuInfo(data: IMatchDingJuInfo) {
        this.n_waitTip.active = false;
        this.n_bg.active = false;
        let countStr = `第${data.bureauNum}/${data.bureauCount}局`
        this.lbl_round.string = `共${data.nTotalQuan}圈（第${data.curQuan}圈）` + countStr;
        this.m_matchDingJuInfo = data;
        let cfg = matchData.getInstance().getProcessConfig();
        let roundList: IRoundListInfo[] = cfg.stageList[0].roundList;
        let curInfo = roundList[data.bureauNum - 1];
        this.lbl_jd.string = curInfo.roundName;
        this.lbl_ls.string = `第${data.roundNum}輪`;
        this.lbl_title_4.string = `前${curInfo.promotionNumber}晉級`
        this.lbl_js.string = data.bureauNum.toString();

        EventDispatcher.dispatch(xgsszmjEvent.MATCH_UPDATE_USER_SCORE,data)
    }

    onResponseDingshiWaitTable(data: IDingshiWaitTable) {
        this.n_waitTip.active = true;
        this.n_bg.active = true;
        let cfg = matchData.getInstance().getProcessConfig();
        let roundList: IRoundListInfo[] = cfg.stageList[0].roundList;
        let curInfo = roundList[data.curRoundCount - 1];

        this.rich_rank.string = `<color=#A0FFF4>本輪最終排名前<color=#FFF302>${curInfo.promotionNumber}</c>名可晉級，您當前排名第<color=#FFF302>${this.m_curRank || '-'}</c>/${this.m_totalRank || '-'}名</color>`;
        this.rich_wait.string = `<color=#A0FFF4>第<color=#FFF302>${data.curQuan}</c>/${data.totalQuan}圈還剩${data.leftTableCount}桌比賽中</color>`;
    }

    onResponseDingshiTableInfo(data: any) {
        this.m_curRank = data.curPos;
        this.m_totalRank = data.totalNum;
        this.lbl_jj.string = `${data.curPos}/${data.totalNum}`;
    }

    onReviveResponse(data:IReviveInfo){
        //有可能直接收到复活结果，复活币和金条不足的情况下。
        let revivePop =  PopupManager.getLayer(PopupId.MATCH_REVIVE);
        if(revivePop){
            revivePop.hidden();
        }else{
            this.showRevivePopup(data);
        }
    }

    onReviveNotify(data:IReviveNotify){
        this.showRevivePopup(data);
    }


    private showRevivePopup(data:any){
        this.m_isReceivedRevive = true;
        PopupManager.show(PopupId.MATCH_REVIVE,{data:data,callback:( isRevive:boolean )=>{
            this.m_isReceivedRevive = false;
            if(!isRevive && this.m_overRewardData){ //不同意复活就展示结算
                PopupManager.show(PopupId.MATCH_OVER_RANK,this.m_overRewardData);
                this.m_overRewardData = null;
            }
        }})
    }

    onResponseMatchDingJuMatchOverReward(data:any){
        this.m_overRewardData = data;
        //收到了复活通知就不展示结算先
        if(this.m_isReceivedRevive)
            return
        PopupManager.show(PopupId.MATCH_OVER_RANK,data)
        this.m_overRewardData = null;
    }


    timeSchedule() {
        this.timeCount++;
        let cha = this.timeInfo.timeOut - this.timeCount;
        this.n_timeTips.getChildByName('lbl_time').getComponent(Label).string = cha + 's';
        this.n_nextRoundTips.getChildByName('lbl_time').getComponent(Label).string = cha + 's';
        if (cha <= 0) {
            this.unschedule(this.timeSchedule);
            this.n_timeTips.active = false;
            this.n_nextRoundTips.active = false;
            this.n_bg.active = false;
        }
    }

    timeInfo: INotifyMatchTime = null;
    timeCount = 0;
    onNotifyMatchTime(data: INotifyMatchTime) {
        this.timeInfo = data;
        this.timeCount = 1;
        this.n_waitTip.active = false;
        this.n_bg.active = false;

        if (data.timeType == 1) {
            this.n_timeTips.active = true;
            this.n_timeTips.getChildByName('lbl_time').getComponent(Label).string = data.timeOut + 's';
            this.n_timeTips.getChildByName('lbl_ju').getComponent(Label).string = `本圈第${this.m_matchDingJuInfo.bureauCount}局`;
        } else if (data.timeType == 2) {
            this.n_nextRoundTips.active = true;
            this.n_bg.active = true;
            this.n_nextRoundTips.getChildByName('lbl_time').getComponent(Label).string = data.timeOut + 's';
            let cfg = matchData.getInstance().getProcessConfig();
            let roundList: IRoundListInfo[] = cfg.stageList[0].roundList;
            let curInfo = roundList[this.m_matchDingJuInfo.bureauNum - 1];
            let jdStr = `${curInfo.roundName}階段 第${this.m_matchDingJuInfo.bureauNum}/${this.m_matchDingJuInfo.bureauCount}`;
            let richText = `<color=#FFFFFF>當前<color=#18D07E>${jdStr}</c>局已全部結束，即將進入下一輪</color>`;
            this.n_nextRoundTips.getChildByName('rich_tips').getComponent(RichText).string = richText;
        }

        this.schedule(this.timeSchedule, 1);
    }

    onNotifyMatchTime2(data: INotifyMatchTime) {
        this.scheduleOnce(() => {
            this.n_timeTips.active = false;
            this.n_nextRoundTips.active = false;
            this.n_bg.active = false;
        }, data.timeOut)
    }

    initCom() {
        this.node.active = true;
    }


    hide() {
        this.node.active = false;
    }

    protected onDestroy(): void {
        kMatchDataInterface.clearObserver(this);
    }



    onBtn_click(event) {
        let name = event.target.name;
        console.log("onBtn_click__name:", name)

        switch (name) {
            case 'btn_round':
                PopupManager.show(PopupId.MATCH_GAME_RECORD_LIST)
                break;
            case 'matchInfoBg':
                PopupManager.show(PopupId.MATCH_INFO_PANNEL)
                break
            default:
                break;
        }
    }


}



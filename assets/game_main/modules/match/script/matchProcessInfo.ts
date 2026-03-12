import { Label } from 'cc';
import { _decorator, Component, Node } from 'cc';
import { kMatchDataInterface } from '../../../match/script/data/matchDataInterface';
import { IDingshiWaitTable, IMatchDingJuInfo, INotifyMatchTime, IReviveInfo, IReviveNotify, IRoundListInfo, IRankDetail } from '../../../match/script/data/matchConst';
import { matchData } from '../../../match/script/data/matchData';
import { RichText } from 'cc';
import { PopupManager } from 'common/base/PopupManager';
import { Widget } from 'cc';
import { PopupId } from 'common/data/config/PopupConfig';
import { BaseLayer } from 'common/base/BaseLayer';
import { matchProcess } from 'modules/match/script/matchProcess';
import { Utils } from 'framework/utils/Utils';
const { ccclass, property } = _decorator;

@ccclass('matchProcessInfo')
export class matchProcessInfo extends BaseLayer {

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
    private n_matchProcess: Node;

    private m_curRank: number = 0;
    private m_totalRank: number = 0;
    private m_matchDingJuInfo: IMatchDingJuInfo = null;

    private m_isReceivedRevive: boolean = false; // 是否展示复活通知
    private m_overRewardData:any = null; // 结束奖励数据

    start() {
        // let isHorizontal = xgsszmjComFunc.getIsHorizontal();
        // this.refeshSize(isHorizontal);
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
        this.n_waitTip = this.node.getChildByName('n_waitTip');
        this.rich_rank = this.n_waitTip.getChildByName('rich_rank').getComponent(RichText);
        this.rich_wait = this.n_waitTip.getChildByName('rich_table').getComponent(RichText);
        this.n_timeTips = this.node.getChildByName('n_timeTips');
        this.n_nextRoundTips = this.node.getChildByName('n_nextRoundTips');
        this.n_matchProcess = this.node.getChildByName('matchProcess');
        // this.n_result = this.node.getChildByName('resultNode');
    }

    onResponseMatchDingJuInfo(data: IMatchDingJuInfo) {
        this.m_matchDingJuInfo = data;
        // this.n_waitTip.active = false;
        // this.n_bg.active = false;
        // this.n_matchProcess.updateInfo(data);
        // let countStr = `第${data.bureauNum}/${data.bureauCount}局`
        // this.lbl_round.string = `共${data.nTotalQuan}圈（第${data.curQuan}圈）` + countStr;
        // let cfg = matchData.getInstance().getProcessConfig();
        // let roundList: IRoundListInfo[] = cfg.stageList[0].roundList;
        // let curInfo = roundList[data.bureauNum - 1];
        // this.lbl_jd.string = curInfo.roundName;
        // this.lbl_ls.string = `第${data.roundNum}輪`;
        // this.lbl_title_4.string = `前${curInfo.promotionNumber}晉級`
        // this.lbl_js.string = data.bureauNum.toString();
    }

    private getMatchScoreWaysType(): boolean {
        let scoreWays: boolean = false;
        let stageInfo = matchData.getInstance().getDingJuInfo();
        if(!stageInfo)
            return scoreWays
        if (stageInfo.stage == 5) {
            let vctordef = stageInfo.vctordef;
            if (vctordef && vctordef.scoreWays && vctordef.scoreWays == 1){
                scoreWays = true
            }
        }
        return scoreWays
    }


    onResponseDingshiWaitTable(data: IDingshiWaitTable) {
        this.n_waitTip.active = true;
        // this.n_bg.active = true;
        // let cfg = matchData.getInstance().getProcessConfig();
        // let roundList: IRoundListInfo[] = cfg.stageList[0].roundList;
        // let curInfo = roundList[data.curRoundCount - 1];

        let rankStr = '';
        this.m_curRank = 2
        this.m_totalRank = 8
        if (this.m_curRank > 0 && this.m_totalRank > 0) {
            rankStr = Utils.string_format(`,您當前排名第<color=#FFF302>{0}</c>/{1}名`, this.m_curRank || '-', this.m_totalRank || '-');
        }

        let tipStr = '';
        let winStr = this.getMatchScoreWaysType() ? '分' : '勝';
        let weedOutStr = this.getMatchScoreWaysType() ? '分' : '負';
        if (data.curRoundCount && data.totalRound && data.curRoundCount == data.totalRound && data.promotionLine > 0) {
            tipStr = Utils.string_format('<color=#FFF302>{0}{1}</c>直接進入最高獲獎名單,不用再進行比賽', data.promotionLine, winStr);
            if (data.weedOutLine && data.weedOutLine > 0){
                tipStr = tipStr + Utils.string_format(',<color=#FFF302>{0}</c>{1}提前淘汰', data.weedOutLine, weedOutStr);
            }
            tipStr = tipStr + rankStr;
        }else{
            tipStr = Utils.string_format('本輪最終排名前<color=#FFF302>{0}</c>名可晉級', data.promotionNumber);
            if (data.promotionLine > 0) {
                tipStr = tipStr + Utils.string_format(',<color=#FFF302>{0}{1}</c>可直接提前晉級', data.promotionLine, winStr);
            }
            tipStr = '<color=#A0FFF4>' + tipStr + rankStr + '</color>';
        }
        this.rich_rank.string = tipStr;

        let curCount = data.curGameCount || 0;
        let allCount = data.allGameCount || 0;
        let quanInning = data.quanInning || 0;
        let curQuan = data.curQuan || 0;
        let totalQuan = data.totalQuan || 0;
        let curNum = quanInning > 1 ? curQuan : curCount;
        let allNum = quanInning > 1 ? totalQuan : allCount;
        let turnStr = quanInning > 1 ? '圈' : '局';

        let leftStr = Utils.string_format('<color=#A0FFF4>第<color=#FFF302>{0}</c>/{1}{2}已全部結束</color>', curNum, allNum, turnStr);
        if (data.leftTableCount && data.leftTableCount > 0) {
            leftStr = Utils.string_format('<color=#A0FFF4>第<color=#FFF302>{0}</c>/{1}{2}還剩<color=#FFF302>{3}</c>桌比賽中</color>', curNum, allNum, turnStr, data.leftTableCount);
        }
        if (data.userInfo && Number(data.userInfo.lunkong) == 1) { //1轮空 0没有
            let lunkongWin = Number(data.userInfo.lunkongWin);
            let prefixStr = Utils.string_format('本{0}輪空,勝場+<color=#6ABEFF>{1}</c>', turnStr, lunkongWin);
            if (this.getMatchScoreWaysType()) { //计分玩法
                prefixStr = Utils.string_format('本{0}輪空,分數將在本{1}結束後更新', turnStr, turnStr);
            }
            leftStr = '<color=#A0FFF4>' + prefixStr + ',' + leftStr + '</color>';
        }
        this.rich_wait.string = leftStr;
    }

    onResponseDingshiTableInfo(data: any) {
        this.m_curRank = data.curPos;
        this.m_totalRank = data.totalNum;
        this.n_matchProcess.getComponent(matchProcess).updateRankInfo(this.m_curRank, this.m_totalRank);
        // this.lbl_jj.string = `${data.curPos}/${data.totalNum}`;
    }

    onResponseRankDetail(data: IRankDetail) {
        this.m_curRank = data.myRankDetail.rank;
        this.m_totalRank = data.totalNum;
        this.n_matchProcess.getComponent(matchProcess).updateRankInfo(this.m_curRank, this.m_totalRank);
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

    onResponseDingshiUserPromotion( data: any) {
        PopupManager.show(PopupId.MATCH_PROMOTE_WAITING, data)
    }

    onResponseMatchDingJuRoundOver( data: any) {
        PopupManager.show(PopupId.MATCH_PROMOTE_WAITING, data)
    }

    onResponseMatchDingJuMatchContinue( data: any) {
        PopupManager.hidden(PopupId.MATCH_PROMOTE_WAITING)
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
        // this.n_timeTips.getChildByName('lbl_time').getComponent(Label).string = cha + 's';
        let rich_time = this.n_timeTips.getChildByName('lbl_time').getComponent(RichText);
        rich_time.string = `<color=#0fffff>${cha}</color><color=#ffffff>s</color>`;

        this.n_nextRoundTips.getChildByName('lbl_time').getComponent(Label).string = cha + 's';
        if (cha <= 0) {
            this.unschedule(this.timeSchedule);
            this.n_timeTips.active = false;
            this.n_nextRoundTips.active = false;
        }
    }

    timeInfo: INotifyMatchTime = null;
    timeCount = 0;
    onNotifyMatchTime(data: INotifyMatchTime) {
        this.timeInfo = data;
        this.timeCount = 1;
        this.n_waitTip.active = false;

        if (data.timeType == 1) {
            this.n_timeTips.active = true;
            this.n_timeTips.getChildByName('lbl_time').getComponent(Label).string = data.timeOut + 's';
            this.n_timeTips.getChildByName('lbl_ju').getComponent(Label).string = `本圈第${this.m_matchDingJuInfo.bureauCount}局`;
        } else if (data.timeType == 2) {
            // this.n_nextRoundTips.active = false;
            // this.n_nextRoundTips.getChildByName('lbl_time').getComponent(Label).string = data.timeOut + 's';
            // let cfg = matchData.getInstance().getProcessConfig();
            // let roundList: IRoundListInfo[] = cfg.stageList[0].roundList;
            // let curInfo = roundList[this.m_matchDingJuInfo.bureauNum - 1];
            // let jdStr = `${curInfo.roundName}階段 第${this.m_matchDingJuInfo.bureauNum}/${this.m_matchDingJuInfo.bureauCount}`;
            // let richText = `<color=#FFFFFF>當前<color=#18D07E>${jdStr}</c>局已全部結束，即將進入下一輪</color>`;
            // this.n_nextRoundTips.getChildByName('rich_tips').getComponent(RichText).string = richText;
        }

        this.schedule(this.timeSchedule, 1);
    }

    onNotifyMatchTime2(data: INotifyMatchTime) {
        // this.scheduleOnce(() => {
        //     this.n_timeTips.active = true;
        //     this.n_nextRoundTips.active = false;
        //     this.n_bg.active = false;
        // }, data.timeOut)
        if (!this.m_matchDingJuInfo){
            this.m_matchDingJuInfo = matchData.getInstance().getDingJuInfo();
        }

        this.timeInfo = data;
        this.timeCount = 1;
        this.n_waitTip.active = false;
        this.n_timeTips.active = true;
        this.n_timeTips.getChildByName('lbl_time').getComponent(RichText).string = `<color=#0fffff>${data.timeOut}</color><color=#ffffff>s</color>`;
        this.n_timeTips.getChildByName('lbl_ju').getComponent(Label).string = `本圈第${this.m_matchDingJuInfo.bureauCount}局`;
        this.schedule(this.timeSchedule, 1);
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
                // PopupManager.show(PopupId.MATCH_GAME_RECORD_LIST)
                break;
            case 'matchProcess':
                PopupManager.show(PopupId.MATCH_INFO_PANNEL)
                break
            default:
                break;
        }
    }


}

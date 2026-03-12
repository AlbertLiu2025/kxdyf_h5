/**
 * 
 * @FileName: matchJoinWaiting.ts
 * @ClassName: MatchJoinWaiting
 * @Author: xuye180
 * @CreateDate: Tue Aug 06 2024 10:06:36 GMT+0800 (中国标准时间)
 * @FilePath: <%URL%>
 * @Description: 
 * 
 */

import { Label } from 'cc';
import { _decorator, Component, Node } from 'cc';
import { BasePopup } from 'common/base/BasePopup';
import { kMatchDataInterface } from '../../../match/script/data/matchDataInterface';
import { LogicEvent } from 'common/event/LogicEvent';
import { ToastManager } from 'common/manager/ToastManager';
import { EventDispatcher } from 'framework/event/EventDispatcher';
import { IJoinDingjusai, IMatchItemInfo, IUpdatePeopple } from '../../../match/script/data/matchConst';
import { Utils } from 'framework/utils/Utils';
import { matchData } from '../../../match/script/data/matchData';
import { Sprite } from 'cc';
import { kSocketManager } from 'framework/net/socket/SocketManager';
const { ccclass, property } = _decorator;

@ccclass('matchJoinWaiting')
export class matchJoinWaiting extends BasePopup {

    @property(Node)
    n_saizhi: Node = null;

    @property(Label)
    lbl_time: Label = null;

    @property(Label)
    lbl_desc: Label = null;

    @property(Label)
    lbl_people: Label = null;

    @property(Node)
    n_rewardBg: Node = null;

    private m_args: any = null;
    private m_itemData:IMatchItemInfo = null;//比赛信息
    private m_joinData:IJoinDingjusai = null;//参赛信息

    initEvents(): void {
        super.initEvents();
        this._eventFuncMap = Object.create(null);
        this._eventFuncMap[LogicEvent.GET_MATCH_LIST_SUSSESS] = [this.onGetMatchListSussess, this];
    }


    onLoad() {
        super.onLoad();
        kMatchDataInterface.setObserver(this);
        console.log('matchJoinWaiting onload')

    }

    protected start(): void {

    }

    show(arg?: any): void {
        super.show(arg);
        this.m_args = arg || {};
        this.m_itemData = arg.itemData;
        this.m_joinData = arg.joinData;

        if(this.m_joinData && this.m_itemData){
            this.updateUI();
        }else{
            if(arg.matchId){
                this.onGetMatchListSussess();
                // kMatchDataInterface.enrollMatch(arg.matchId);
                kMatchDataInterface.requestMatchDetail(arg.matchId);
            }
        }
        kSocketManager.stopWaitMsg();
    }

    onGetMatchListSussess(){
        if(!this.m_args.matchId)
            return
        let data = matchData.getInstance().getMathInfoById(this.m_args.matchId);
        this.m_itemData = data;

        this.updateTime();
        this.unschedule(this.updateTime);
        this.schedule(this.updateTime, 1);

    }

    public onResponseJionDingjusai(data:any){
        console.log("比赛重连报名");
        this.m_joinData = data;
        this.updatePeoples(this.m_joinData.num,this.m_joinData.totalNum);
    }

    private updateUI(){
        this.updatePeoples(this.m_joinData.num,this.m_joinData.totalNum);
        this.updateTime();
        this.unschedule(this.updateTime);
        this.schedule(this.updateTime, 1);
        this.updataReward();
        this.updateDesc();
    }

    public onResponseMatchDetail(data:any){
        this.updataReward();
        this.updateDesc();
    }

    private updateDesc(){
        let matchDetailData = matchData.getInstance().getMatchDetailData();
        this.lbl_desc.string = matchDetailData.desc;
    }

    private updataReward(){
        let matchDetailData = matchData.getInstance().getMatchDetailData();
        let award= matchDetailData.award;
        let icon:Array<string>  = matchDetailData.icon;

        award.forEach((item:any,index:number)=>{
            let rewardNode = this.n_rewardBg.getChildByName('reward'+index);
            if(rewardNode){
                let lbl_title = rewardNode.getChildByName('lbl_title').getComponent(Label);
                let sp_icon = rewardNode.getChildByName('sp_icon').getComponent(Sprite);
                lbl_title.string = item.desc;
                Utils.loadHeadUrl(sp_icon,icon[index+1]);
            }
        })
        
    }

    private updatePeoples(num:number,totalNum:number){
        this.lbl_people.string = '人數：'+ num + '/' + totalNum;
    }

    private updateTime(){
        let now = Math.floor(new Date().getTime() / 1000);
        let cha = this.m_itemData.stime - now;
        this.lbl_time.string = Utils.formatHourMinute(cha);
        if (cha <= 0) {
            this.lbl_time.string = Utils.formatHourMinute(0);
            this.unschedule(this.updateTime);
        }
    }

    //更新人数
    public onResponseUpdatePeoleCount(data:IUpdatePeopple){
        // console.log('----更新人数:---:',data)
        this.updatePeoples(data.num,data.totalNum);
    }
    
    //比赛开始
    public onResponseMatchDingJuMatchStart(data:any){
        ToastManager.showToast("比赛开始");
        EventDispatcher.dispatch(LogicEvent.ENTER_ROOM_TEMP, { gameId: this.m_itemData.gameid, isMatch: true })
    }

    //退赛成功
    public onResponseWithDraw(data:any){
        // kMatchDataInterface.requestPhpGetSponsorList();
        this.hidden();
    }

    // //比赛重连
    // public onResponseMatchDjReconnect(data:any){
    //     console.log('----比赛重连重连---:',data)
    //     EventDispatcher.dispatch(LogicEvent.ENTER_ROOM_TEMP, { gameId: data.gameId, isMatch: true })
    // }

    onDestroy() {
        super.onDestroy();
        kMatchDataInterface.clearObserver(this);
    }
    
    async hidden() {
        super.hidden();
        // kMatchDataInterface.requestPhpGetSponsorList();
    }

    onBtn_click(event) {
        let name = event.target.name;

        console.log("onBtn_click__name:", name)

        switch (name) {
            case 'btn_back':
                let matchId = matchData.getInstance().getMatchId();
                kMatchDataInterface.requestExitWaiting(matchId);
                // this.hidden();
                break;
            case 'btn_saizhi':
                let isActive = this.n_saizhi.active;
                this.n_saizhi.active = !isActive;
                break;
            default:
                break;
        }
    }
}

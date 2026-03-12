import { Label } from 'cc';
import { _decorator, Component, Node } from 'cc';
import { PopupManager } from 'common/base/PopupManager';
import { PopupId } from 'common/data/config/PopupConfig';
import { LogicEvent } from 'common/event/LogicEvent';
import { EventDispatcher } from 'framework/event/EventDispatcher';
import { Utils } from 'framework/utils/Utils';
import { IMatchItemInfo } from '../../../../match/script/data/matchConst';
import { kMatchDataInterface } from '../../../../match/script/data/matchDataInterface';
import { Sprite } from 'cc';
import { RichText } from 'cc';
import { SpriteFrame } from 'cc';
import { Color } from 'cc';
import { v2 } from 'cc';
import { Vec2 } from 'cc';
import { Vec3 } from 'cc';
import { v3 } from 'cc';
import { utils } from '../../../../../../extensions/gen-hotupdate-resources/@types/packages/scene/@types/cce/3d/manager/animation/utils';
const { ccclass, property } = _decorator;


enum EMatchState {
    hasNotStarted = 0,	//--比赛未开始
    processing = 1,	//-比赛进行中
    finish = 2,	//--比赛已经结束
}


enum EItemPanelType {
    HORIZONTAL = 'HORIZONTAL' ,//横
    VERTICAL = 'VERTICAL' //竖
}

@ccclass('matchItemSimple')
export class matchItemSimple extends Component {

    @property(Label)
    lbl_reward: Label = null;

    @property(Label)
    lbl_status: Label = null;

    @property(Label)
    lbl_curPeple: Label = null;

    @property(Label)
    lbl_btnText: Label = null;

    @property(Sprite)
    sp_reward: Sprite = null;

    private m_data: IMatchItemInfo = null;

    @property(Node)
    private n_itemBg: Node = null;


    start() {

    }

    init(args: IMatchItemInfo) {
        //@ts-ignore
        args = args || {}
        this.m_data = args;
        this.initItem();
    }


    scheduleTime(){
        let cha = this.getCha();
        this.lbl_status.color = new Color(255, 0,0);//紅色
        this.lbl_status.string = '即將開賽 ' + Utils.formatHourMinute(cha).slice(2);
        if(cha <= 0){
            this.unschedule(this.scheduleTime);
            this.lbl_status.string = '進行中';
        }
    }

    getCha(){
        let stime = this.m_data.stime;
        let now = new Date().getTime() / 1000;
        let cha = stime - now;
        return cha;
    }



    initStatusTxt( matchState: EMatchState){
        if (matchState == EMatchState.hasNotStarted) {
            this.lbl_status.color = new Color(251, 215,0);//黃色
            this.lbl_status.string = Utils.formatMothDay(this.m_data.firstbegintime * 1000) + this.m_data.loopendtime;
            //已報名
            if(this.m_data.status){
                let stime = this.m_data.stime;
                let now = new Date().getTime() / 1000;
                if(stime-now < 300){
                    this.scheduleTime();
                    this.unschedule(this.scheduleTime);
                    this.scheduleOnce(this.scheduleTime, 1);
                }
            }
        } else {
            if (matchState == EMatchState.processing) {
                this.lbl_status.string = '進行中';            
            }

            if (matchState == EMatchState.finish) {
                this.lbl_status.string = '已完賽'; 
            }
        }
    }

    initItem() {
        this.lbl_curPeple.string = this.m_data.allapplynum.toString();
        let matchState = this.getStatus();

        //不会变的数据   不需要刷新
        if(this.sp_reward)
        Utils.loadSpriteFromUrl(this.sp_reward, this.m_data.advicon);

        this.lbl_reward.string = '$' + Utils.formatNumber(this.m_data.PoolTotal)  + '總';
        this.syncItemBg(matchState);

        let spIdx = this.m_data.status ? 1 : 0

        //是否报名 
        if (matchState == EMatchState.hasNotStarted) {
            this.lbl_btnText.string = this.m_data.status ? '進入' :'報名';
        }else{
            this.lbl_btnText.string = '查看'
        }

        this.initStatusTxt(matchState);

        //是否展示報名標簽
        let isSign = this.m_data.status == 1 || this.m_data.status == 2 || this.m_data.status == 4;
        this.n_itemBg.getChildByName('n_yibaoming').active = isSign;
    }


    syncItemBg(matchState: EMatchState) {
        //福利赛标识：0?:日赛 1?:周赛 2?:月赛 3?:年赛 4?:时赛
        let str = "res/page/simple_week";
        if (this.m_data.matchproperty == 0) {
            str = "res/page/simple_day";
        } else if (this.m_data.matchproperty == 4) {
            str = "res/page/simple_hour";
        }

        str = 'resources@' + str;
        // if (matchState == EMatchState.processing)
        //     str += 'ing'

        let sp_bg = this.n_itemBg.getComponent(Sprite);
        Utils.loadSpriteFromBundle(sp_bg, str);
    }


    private getStatus(): EMatchState {
        // let delay = 0;
        let matchState = EMatchState.processing;
        let etime = this.m_data.etime;
        let stime = this.m_data.stime;
        let now = new Date().getTime() / 1000;
        if (now < stime) {
            matchState = EMatchState.hasNotStarted;
            // delay = etime - now;
        } else if (etime && now >= etime) {
            matchState = EMatchState.finish;
        } else {
            // delay = etime - now;
        }

        let tmpFixedMatchStatus = this.m_data.fixedMatchStatus;
        if (tmpFixedMatchStatus) {
            if (tmpFixedMatchStatus == 2)
                matchState = EMatchState.finish;
            // if tmpFixedMatchStatus == 1 and tmpDelayEnter == 1 then
            // timeStr = "延遲進場"
        }
        return matchState;
    }

    public getItemId(): number {
        return this.m_data.id;
    }

    public getDataIsSame(newData: IMatchItemInfo): boolean {
        return JSON.stringify(this.m_data) == JSON.stringify(newData);
    }


    onBtn_click(event) {
        let name = event.target.name;

        switch (name) {
            // case 'n_match_list_item':
            case 'bmbtnbg':
                PopupManager.show(PopupId.MATCH_DETAIL, { data: this.m_data });
                break;
                
                
            
            case 'btn_matchReport':
                PopupManager.show(PopupId.MATCH_REWARD_RANK, { data: this.m_data });
                break;
            default:
                break;
        }
    }
}



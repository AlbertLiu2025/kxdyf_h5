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
const { ccclass, property } = _decorator;


enum EMatchState {
    hasNotStarted = 0,	//--比赛未开始
    processing = 1,	//-比赛进行中
    finish = 2,	//--比赛已经结束
}

@ccclass('matchItem_old')
export class matchItem_old extends Component {
    @property(RichText)
    lbl_name: RichText = null;

    @property(Label)
    lbl_time: Label = null;

    @property(Label)
    lbl_curPeple: Label = null;

    @property(Node)
    n_lyt_reward: Node = null;

    @property(Node)
    n_baoming: Node = null;

    @property(Sprite)
    sp_reward: Sprite = null;

    @property(Label)
    lbl_reward: Label = null;

    @property(Node)
    n_mask: Node = null;

    @property(Node)
    n_tagBg: Node = null;

    @property(Node)
    n_lyt_processing: Node = null;

    private m_data: IMatchItemInfo = null;

    private n_itemBg: Node = null;

    start() {

    }

    protected onLoad(): void {
        this.n_itemBg = this.node.getChildByName('itembg');
    }

    init(args: IMatchItemInfo) {
        //@ts-ignore
        args = args || {}
        this.m_data = args;
        this.initItem();
    }

    initItem() {
        this.lbl_time.string = Utils.formatMothDay(this.m_data.firstbegintime * 1000) + this.m_data.loopendtime;
        this.lbl_curPeple.string = this.m_data.allapplynum.toString();
        // this.lbl_totlePeple.string = "/"+this.m_data.requestnum;

        let matchState = this.getStatus();

        //不会变的数据   不需要刷新
        if (!this.m_data.isFresh) {
            this.fixTitleName();
            Utils.loadSpriteFromUrl(this.sp_reward, this.m_data.advicon);
            this.lbl_reward.string = '$' + Utils.formatNumber(this.m_data.PoolTotal) + '總'
            this.syncItemBg(matchState);
        }

        //是否报名 
        if (matchState == EMatchState.hasNotStarted) {
            if (!this.m_data.status) {
                if (this.m_data.fee) {
                    // this.n_baoming.getChildByName('lbl_baoming').getComponent(Label).string = '免費報名'
                    this.n_baoming.getChildByName('n_free').active = true;
                }
            }
        } else {
            if (matchState == EMatchState.processing) {
                this.n_lyt_processing.active = true;
            }
            if (matchState == EMatchState.finish) {
                this.n_lyt_reward.active = true;
                this.n_mask.active = true;
                this.n_tagBg.active = true;
                this.n_tagBg.getChildByName('lbl_status').getComponent(Label).string = '已完賽';
            }
        }

        //是否展示复活标签  现在还没有合适的字段
        // if (this.m_data.isRevive) {
        //     this.node.getChildByPath('lyt_startTime/fuhuoicon').active = true;
        // }

        //是否展示報名標簽
        let isSign = this.m_data.status == 1 || this.m_data.status == 2 || this.m_data.status == 4;
        this.n_itemBg.getChildByName('n_yibaoming').active = isSign;
        this.n_itemBg.getChildByName('n_btn_join').active = isSign;
    }

    fixTitleName() {
        let str = `<color=#ffffff>${this.m_data.mname}</color>`
        // if (this.m_data.matchproperty == 0) {
        //     str += `<color=#668BFF>日賽</color>`
        // } else if (this.m_data.matchproperty == 1) {
        //     str += `<color=#FFE594>週賽</color>`
        // } else if (this.m_data.matchproperty == 4) {
        //     str += `<color=#6BE774>時賽</color>`
        // }
        this.lbl_name.string = str;
    }

    syncItemBg(matchState: EMatchState) {
        if (this.m_data.isFresh)
            return;
        //福利赛标识：0?:日赛 1?:周赛 2?:月赛 3?:年赛 4?:时赛
        let str = "res/page/weekItemBg";
        if (this.m_data.matchproperty == 0) {
            str = "res/page/dayItemBg";
        } else if (this.m_data.matchproperty == 4) {
            str = "res/page/hourItemBg";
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
            case 'item':
                // EventDispatcher.dispatch(LogicEvent.ENTER_ROOM_TEMP, { gid: this.m_data.gid, isMatch: false })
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



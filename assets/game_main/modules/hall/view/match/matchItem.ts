import { Label } from 'cc';
import { _decorator, Component, Node } from 'cc';
import { PopupManager } from 'common/base/PopupManager';
import { PopupId } from 'common/data/config/PopupConfig';
import { Utils } from 'framework/utils/Utils';
import { IMatchItemInfo } from '../../../../match/script/data/matchConst';
import { Sprite } from 'cc';
import { SpriteFrame } from 'cc';
import { Color } from 'cc';
const { ccclass, property } = _decorator;


enum EMatchState {
    hasNotStarted = 0,	//--比赛未开始
    processing = 1,	//-比赛进行中
    finish = 2,	//--比赛已经结束
}


export enum EItemPanelType {
    HORIZONTAL = 'HORIZONTAL' ,//横
    VERTICAL = 'VERTICAL' //竖
}

@ccclass('matchItem')
export class matchItem extends Component {

    @property(SpriteFrame)
    spBgArr: SpriteFrame[] = [];

    @property(Label)
    lbl_name: Label = null;

    @property(Label)
    lbl_gameName: Label = null;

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

    @property(Sprite)
    sp_bottomBg: Sprite = null;

    @property
    e_itemPanelType: string;


    private m_data: IMatchItemInfo = null;

    @property(Node)
    private n_itemBg: Node = null;


    start() {

    }

    // protected onLoad(): void {
    //     this.node.on(Node.EventType.TOUCH_START, this.touchStart, this);
    //     this.node.on(Node.EventType.TOUCH_MOVE, this.touchMove, this);
    //     this.node.on(Node.EventType.TOUCH_END, this.touchEnd, this);
    //     this.node.on(Node.EventType.TOUCH_CANCEL, this.touchCancel, this);
    // }

    // protected onDestroy() {
    //     this.node.off(Node.EventType.TOUCH_START, this.touchStart, this);
    //     this.node.off(Node.EventType.TOUCH_MOVE, this.touchMove, this);
    //     this.node.off(Node.EventType.TOUCH_END, this.touchEnd, this);
    //     this.node.off(Node.EventType.TOUCH_CANCEL, this.touchCancel, this);
    // }

    // private m_startPos: Vec3 = v3(0, 0, 0);
    // private m_endPos: Vec3 = v3(0, 0, 0);

    // protected touchStart(event: any) {
    //     event.preventSwallow = true;
    //     // this.m_startPos = this.node.getWorldPosition();
    // }

    // protected touchMove(event: any) {
    //     event.preventSwallow = true;
    // }

    // protected touchEnd(event: any) {
    //     event.preventSwallow = true;
    //     // this.m_endPos = this.node.getWorldPosition();
    //     // let dis = Vec3.distance(this.m_startPos, this.m_endPos);
    //     // console.log('..............dis', dis);
    //     // if (dis < 1) {

    //     // }
    // }

    // protected touchCancel(event: any) {
    //     event.preventSwallow = true;
    // }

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

        let matchState = this.getStatus();

        if(this.e_itemPanelType == EItemPanelType.HORIZONTAL){
            this.lbl_curPeple.string = this.m_data.allapplynum + '人參與'
            this.syncItemBg(matchState);
        }else{
            this.lbl_curPeple.string = this.m_data.allapplynum.toString();
        }


        //不会变的数据   不需要刷新
        this.fixTitleName();
        
        if(this.sp_reward)
        Utils.loadSpriteFromUrl(this.sp_reward, this.m_data.advicon);

        this.lbl_reward.string = '$' + Utils.formatNumber(this.m_data.PoolTotal);
        this.syncSquareBg(matchState);
        this.setTypeName();

        let spIdx = this.m_data.status ? 1 : 0
        this.sp_bottomBg.spriteFrame = this.spBgArr[spIdx];

        //是否报名 
        if (matchState == EMatchState.hasNotStarted) {
            this.lbl_btnText.string = this.m_data.status ? '進入' :'報名';
        }else{
            this.lbl_btnText.string = '查看'
        }

        this.initStatusTxt(matchState);

        //是否展示复活标签  现在还没有合适的字段
        // if (this.m_data.isRevive) {
        //     this.node.getChildByPath('lyt_startTime/fuhuoicon').active = true;
        // }

        //是否展示報名標簽
        let isSign = this.m_data.status == 1 || this.m_data.status == 2 || this.m_data.status == 4;
        this.n_itemBg.getChildByName('n_yibaoming').active = isSign;
    }

    fixTitleName() {
        this.lbl_name.string = this.m_data.mname;
        this.lbl_gameName.string = this.m_data.gamename;
    }

    syncItemBg(matchState: EMatchState) {
        //福利赛标识：0?:日赛 1?:周赛 2?:月赛 3?:年赛 4?:时赛
        let str = "res/page/_weekItemBg";
        if (this.m_data.matchproperty == 0) {
            str = "res/page/_dayItemBg";
        } else if (this.m_data.matchproperty == 4) {
            str = "res/page/_hourItemBg";
        }

        str = 'resources@' + str;
        // if (matchState == EMatchState.processing)
        //     str += 'ing'

        let sp_bg = this.n_itemBg.getComponent(Sprite);
        Utils.loadSpriteFromBundle(sp_bg, str);
    }

    setTypeName(){
        let lbl_type = this.sp_bottomBg.node.getChildByName('lbl_type');
        if (!lbl_type) 
            return;
        let strArr = ['日賽', '週賽', '月賽', '年賽' ,'歡樂時賽'];
        lbl_type.getComponent(Label).string = strArr[this.m_data.matchproperty];
    }

    syncSquareBg(matchState: EMatchState) {
        let squrareBg = this.sp_bottomBg.node.getChildByName('squrareBg');
        if (!squrareBg) 
            return;

        //福利赛标识：0?:日赛 1?:周赛 2?:月赛 3?:年赛 4?:时赛
        let str = "res/page/orangeSquare";
        if (this.m_data.matchproperty == 0) {
            str = "res/page/blueSquare";
        } else if (this.m_data.matchproperty == 4) {
            str = "res/page/greenSquare";
        }

        str = 'resources@' + str;
        let sp_bg = squrareBg.getComponent(Sprite);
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



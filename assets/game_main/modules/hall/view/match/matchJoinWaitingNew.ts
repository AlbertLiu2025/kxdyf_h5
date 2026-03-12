import { Label } from 'cc';
import { Color } from 'cc';
import { _decorator, Component, Node } from 'cc';
import { BasePopup } from 'common/base/BasePopup';
import { kUserInfoData } from 'common/data/UserData/UserInfoData';
import { LogicEvent } from 'common/event/LogicEvent';
import { ToastManager } from 'common/manager/ToastManager';
import { EventDispatcher } from 'framework/event/EventDispatcher';
import { kSocketManager } from 'framework/net/socket/SocketManager';
import { kHallDataInterface } from 'modules/hall/data/HallDataInterface';
import { MatchSocketCmd } from '../../../../match/script/data/matchSocketCmd';
import { kMatchDataInterface } from '../../../../match/script/data/matchDataInterface';
import { EMatchStatus, ESignUpCode, IMatchItemInfo, IplayerChange, IUpdatePeopple } from '../../../../match/script/data/matchConst';
import { ScrollView } from 'cc';
import { Utils } from 'framework/utils/Utils';
import { RichText } from 'cc';
import { PhpSocketCmd } from 'framework/net/socket/PhpSocketCmd';
import { Sprite } from 'cc';
import { Widget } from 'cc';
import { instantiate } from 'cc';
import { PopupManager } from 'common/base/PopupManager';
import { PopupId } from 'common/data/config/PopupConfig';
import { matchData } from '../../../../match/script/data/matchData';
import { Layout } from 'cc';
import { UITransform } from 'cc';
import { Event } from 'cc';
import { Prefab } from 'cc';
const { ccclass, property } = _decorator;

enum ETOGGLE_TYPE {
    DETAIL,
    REWARD,
    DESCRIP
}

enum EMatchState {
    hasNotStarted = 0,	//--比赛未开始
    processing = 1,	//-比赛进行中
    finish = 2,	//--比赛已经结束
}


@ccclass('matchJoinWaitingNew')
export class matchJoinWaitingNew extends BasePopup {

    @property(Node)
    n_toggle_parent: Node = null;

    @property(Node)
    n_detail: Node = null;

    @property(Node)
    n_peple_title: Node = null;

    @property(Node)
    n_peple: Node = null;

    @property(Node)
    n_reward_top: Node = null;

    @property(Node)
    n_reward: Node = null;

    @property(Node)
    n_discrible: Node = null;

    @property(Node)
    n_btn_invite: Node = null;

    @property(ScrollView)
    scroll_view: ScrollView = null;

    @property(Prefab)
    n_reward_item: Prefab = null;

    @property(Prefab)
    n_people_item: Prefab = null;



    private n_midle: Node = null;
    private m_lbl_delayTime: Label = null;
    private m_data: IMatchItemInfo = null;

    private m_delayTime: number = 0;

    protected onLoad(): void {
        super.onLoad();
        kMatchDataInterface.setObserver(this);
        this.m_lbl_delayTime = this.n_detail.getChildByPath('n_item_dealy/lbl_dealy').getComponent(Label);

        this.n_midle = this.scroll_view.content.getChildByName('n_midle');

    }

    protected onDestroy(): void {
        super.onDestroy();
        kMatchDataInterface.clearObserver(this);
    }

    show(arg?: any): void {
        super.show();
        this.m_data = arg.data;

        this.chooseToggle(ETOGGLE_TYPE.DETAIL);
        this.initTopUI();
        this.initDetailUI();

        this.m_delayTime = 0;

        let param = {
            matchType: this.m_data.type,
            flag: 1,
            sponsorId: this.m_data.sponsorId,
        }
        kSocketManager.sendMsg(MatchSocketCmd.SERVER_CMD_NOTIFY_MATCH_PLAYER_CHANGE, { max: 20 })
        kMatchDataInterface.requestMatchDetail(this.m_data.id);
        kSocketManager.stopWaitMsg();
    }

    initTopUI() {
        //标题名字
        let lbl_name = this.node.getChildByPath('n_title/lbl_name').getComponent(Label);
        lbl_name.string = this.m_data.mname;

        //时间
        let n_midle = this.scroll_view.content.getChildByName('n_midle');
        let lbl_yikaisaiTime = n_midle.getChildByName('lbl_yikaisaiTime').getComponent(Label);
        lbl_yikaisaiTime.string = Utils.formatMothDay(this.m_data.firstbegintime * 1000) + this.m_data.loopendtime;

        let reawardicon = n_midle.getChildByName('reawardicon').getComponent(Sprite);
        // Utils.loadSpriteFromUrl(reawardicon, this.m_data.advicon);

        let lbl_reward = n_midle.getChildByName('lbl_reward').getComponent(Label);
        lbl_reward.string = '$' + Utils.formatNumber(this.m_data.PoolTotal) + '總';

    }


    initDetailUI() {
        //标题
        let lbl_name = this.n_detail.getChildByPath('n_item_name/lbl_name').getComponent(Label);
        lbl_name.string = this.m_data.mname;

        //状态
        let lbl_status = this.n_detail.getChildByPath('n_item_status/lbl_status').getComponent(Label);

        let str = '開賽倒數';
        let tmpFixedMatchStatus = this.m_data.fixedMatchStatus;
        if (tmpFixedMatchStatus) {
            const ASTATUS = ['進行中', '已結束'];
            str = ASTATUS[tmpFixedMatchStatus - 1];
            if (tmpFixedMatchStatus == 1 && this.m_data.delayEnter)
                str = '延遲進場'
        }

        lbl_status.string = str;
        if (str == '開賽倒數') {
            this.updataStartTime();
            this.unschedule(this.updataStartTime);
            this.schedule(this.updataStartTime, 1);
        }


        //类型
        let lbl_type = this.n_detail.getChildByPath('n_item_type/lbl_type').getComponent(Label);
        lbl_type.string = this.m_data.gamename;

        //时间
        let lbl_time = this.n_detail.getChildByPath('n_item_time/lbl_time').getComponent(Label);
        lbl_time.string = Utils.formatMothDay(this.m_data.firstbegintime * 1000) + this.m_data.loopendtime;

        let rich_peple = this.n_detail.getChildByPath('n_item_peple/rich_peple').getComponent(RichText);
        rich_peple.string = `<color=#ffffff>${this.m_data.allapplynum}</color>`

        //延迟进入
        if (this.m_data.delayEnter && this.m_data.delayEndTime) {
            this.updateDelayTime();
            this.unschedule(this.updateDelayTime);
            this.schedule(this.updateDelayTime, 1);
        } else {
            this.m_lbl_delayTime.string = '无';
        }
    }


    private updataStartTime() {
        let now = Math.floor(new Date().getTime() / 1000);
        let time = this.m_data.stime - now;
        let timeStr = Utils.formatHourMinute(time);
        let lbl_status = this.n_detail.getChildByPath('n_item_status/lbl_status').getComponent(Label);
        lbl_status.string = '開賽倒數 ' + timeStr;
        this.initTimer(timeStr);
        if (time <= 0) {
            this.unschedule(this.updataStartTime);
            lbl_status.string = '進行中';
        }
    }


    private initTimer(timeStr: string) {

        let n_start_time = this.n_midle.getChildByName('n_start_time');
        let _initItem = (index: number, str: string) => {
            let lbl_text = n_start_time.getChildByPath('timeBg' + index + '/lbl_text').getComponent(Label);
            lbl_text.string = str;
        }
        _initItem(0, timeStr[0]);
        _initItem(1, timeStr[1]);
        _initItem(2, timeStr[3]);
        _initItem(3, timeStr[4]);
        _initItem(4, timeStr[6]);
        _initItem(5, timeStr[7]);
    }


    private updateDelayTime() {
        let now = Math.floor(new Date().getTime() / 1000);
        let delay = this.m_data.delayEndTime - now;
        this.m_delayTime = delay;
        this.m_lbl_delayTime.string = Utils.formatHourMinute(delay);
        if (delay <= 0) {
            this.m_lbl_delayTime.string = '无';
            this.unschedule(this.updateDelayTime);
        }
    }

    showPage(type: ETOGGLE_TYPE) {
        this.n_detail.active = type == ETOGGLE_TYPE.DETAIL;
        this.n_btn_invite.active = type == ETOGGLE_TYPE.DETAIL;
        let isShowPeple = type == ETOGGLE_TYPE.DETAIL;
        this.n_peple.active = isShowPeple;
        this.n_peple_title.active = isShowPeple;
        this.n_reward_top.active = type == ETOGGLE_TYPE.REWARD;
        this.n_reward.active = type == ETOGGLE_TYPE.REWARD;
        this.n_discrible.active = type == ETOGGLE_TYPE.DESCRIP;
    }

    start() {

    }



    chooseToggle(type: ETOGGLE_TYPE) {

        for (let i = 0; i < 3; i++) {
            let n_toggle = this.n_toggle_parent.getChildByName("toggleBtn_" + i);
            let lbl_text = n_toggle.getChildByName('lbl_text').getComponent(Label);
            let n_choose = n_toggle.getChildByName('choose');

            n_choose.active = i == type;
            lbl_text.color = i == type ? new Color(126, 220, 255, 255) : new Color(128, 140, 184, 255);
        }

        this.showPage(type);
        this.updateLayout(type);

    }

    private updateLayout(type: ETOGGLE_TYPE) {
        // EventDispatcher.dispatch(LogicEvent.ENTER_ROOM_TEMP, { gameId: this.m_data.gameid, isMatch: false })
        if (type == ETOGGLE_TYPE.DESCRIP) {
            let rich_discrible = this.n_discrible.getChildByName('rich_discrible').getComponent(Label);
            rich_discrible.updateRenderData();
        } else if (type == ETOGGLE_TYPE.REWARD) {
            let parent = this.n_reward.getChildByName('Layout');
            parent.getComponent(Layout).updateLayout();
        } else if (type == ETOGGLE_TYPE.DETAIL) {
        }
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

    //更新人数
    public onResponseUpdatePeoleCount(data: IUpdatePeopple) {
        // console.log('----更新人数:---:',data)
        this.updatePeoples(data.num, data.totalNum);
    }

    private updatePeoples(num: number, totalNum: number) {
        let rich_peple = this.n_detail.getChildByPath('n_item_peple/rich_peple').getComponent(RichText);
        rich_peple.string = `<color=#ffffff>${num}</color>`
        // let lbl_peple = this.n_peple_title.getChildByName('lbl_peple').getComponent(Label);
        // lbl_peple.string = `選手(${num})`
    }

    onNotifyMatchPlayerChange(data: IplayerChange) {

        let createPeopleItem = (index: number, user: { uid: number, sex: number, avatar_m: string }) => {
            let item = instantiate(this.n_people_item);
            item.active = true;
            item.parent = this.n_peple;
            item.name = user.uid.toString();

            let lbl_name = item.getChildByName('lbl_name').getComponent(Label);
            lbl_name.string = user.uid.toString();

            let img_head = item.getChildByPath('Mask/head').getComponent(Sprite);
            if (user.avatar_m) {
                Utils.loadSpriteFromUrl(img_head, user.avatar_m);
            }
        }

        if (data.changeType == 0){
            this.n_peple.destroyAllChildren();
            this.addInterval(6, this.n_peple);
            if(!data.list)
                return;
            data.list.forEach((item, index) => {
                createPeopleItem(index, item);
            })
        }else if(data.changeType == 1){
            if(!data.list)
                return;
            data.list.forEach((item, index) => {
                createPeopleItem(index, item);
            })
        }else if(data.changeType == 2){
            if(!data.list)
                return;
            data.list.forEach((data, index) => {
                this.n_peple.children.find((itemNode) => {
                    if (itemNode.name == data.uid.toString()) {
                        itemNode.destroy();
                    }
                });
            })
        }

        let num = this.n_peple.children.length - 1;

        let lbl_peple = this.n_peple_title.getChildByName('lbl_peple').getComponent(Label);
        lbl_peple.string = `選手(${num})`
    }


    //获取比赛详情
    public onResponseMatchDetail(data: any) {

        let rich_discrible = this.n_discrible.getChildByName('rich_discrible').getComponent(Label);
        rich_discrible.string = data.info.desc;
        rich_discrible.updateRenderData();

        let rich_quan = this.n_reward_top.getChildByName('rich_quan').getComponent(RichText);
        rich_quan.string = `<color=#808cb8>獎圈:</color><color=#ffffff>${data.info.awardcount}</color>`;

        let jiangquan = this.n_reward_top.getChildByPath('lyt_reward/jiangquan').getComponent(Sprite);
        let lbl_num = this.n_reward_top.getChildByPath('lyt_reward/lbl_num').getComponent(Label);
        Utils.loadSpriteFromUrl(jiangquan, data.info.poolAwardImg);
        lbl_num.string = '$' + Utils.formatNumber(data.info.poolTotal);


        //奖池
        let jiangquan0 = this.n_detail.getChildByPath('n_item_title/lyt_reward/jiangquan').getComponent(Sprite)
        let lbl_num0 = this.n_detail.getChildByPath('n_item_title/lyt_reward/lbl_num').getComponent(Label)
        Utils.loadSpriteFromUrl(jiangquan0, data.info.poolAwardImg);
        lbl_num0.string = '$' + Utils.formatNumber(data.info.poolTotal);
        lbl_num0.updateRenderData();


        let parent = this.n_reward.getChildByName('Layout');
        parent.destroyAllChildren();
        let award: Array<{ min: number, max: number, rankcfg: string, rankcfg2: string, desc: string  ,awardsList:Array<any>}> = data.info.award;
        award.forEach((item, index) => {
            let itemNode = instantiate(this.n_reward_item);
            itemNode.parent = parent;
            itemNode.active = true;

            let lbl_rank = itemNode.getChildByName('lbl_rank').getComponent(Label);
            lbl_rank.string = item.rankcfg;

            let lbl_num = itemNode.getChildByPath('lyt_reward/lbl_num').getComponent(Label);
            lbl_num.string = item.desc;

            let jiangquan = itemNode.getChildByPath('lyt_reward/jiangquan').getComponent(Sprite);
            Utils.loadSpriteFromUrl(jiangquan, item.awardsList[0].icon);
        });
        parent.getComponent(Layout).updateLayout();


        //展示聊天
        PopupManager.showLayer(PopupId.MATCH_ROOM_CHAT,{
            prefabId:PopupId.MATCH_ROOM_CHAT,
            bundleName:'resources',
            prefabPath:"prefab/chat/roomChat",
            parent:this.node,
            data: data.info
         });
    }

    //比赛开始
    public onResponseMatchDingJuMatchStart(data: any) {
       // ToastManager.showToast("比赛开始");
        EventDispatcher.dispatch(LogicEvent.ENTER_ROOM_TEMP, { gameId: this.m_data.gameid, isMatch: true })
    }


    public onResponseWithDraw(data: any) {
        console.log('----onResponseWithDraw---:', data)
        // ToastManager.showToast("退赛成功");
        EventDispatcher.dispatch(LogicEvent.REFRESH_MATCH_LIST);
        this.hidden();
    }

    public onResponseWithDrawError(data: any) {
        console.log('----onResponseWithDrawError---:', data)
        ToastManager.showToast("退赛失败");
    }


    async hidden() {
        super.hidden(true);
        // kMatchDataInterface.requestPhpGetSponsorList();
    }

    private addInterval(height: number, parent: Node) {
        let newNode = new Node();
        let trans = newNode.addComponent(UITransform);
        trans.height = height;
        trans.width = 676;
        trans.anchorX = 0.5;
        trans.anchorY = 0.5;
        newNode.parent = parent;
    }

    onBtn_click(event: any, data: string) {
        let name = event.target.name;

        switch (name) {
            case 'btn_back':
                kMatchDataInterface.requestExitWaiting(this.m_data.id);
                break;
            case 'btn_join':
                // this.joinGame();
                kMatchDataInterface.enrollMatch(this.m_data.id);
                break;
            case 'btn_enroll_no_money':
                kMatchDataInterface.enrollMatch(this.m_data.id);
                break;
            case 'btn_cencel_enroll':
                kSocketManager.sendMsg(MatchSocketCmd.MATCH_DINGJU_MATCH_WITHDRAW_REQUEST, { matchId: this.m_data.id, mid: kUserInfoData.getUserId() });
                break;
            case 'toggleBtn_0':
            case 'toggleBtn_1':
            case 'toggleBtn_2':
                name = name.replace('toggleBtn_', "");
                let index = Number(name);
                this.chooseToggle(index);
                break;
            default:
                break;
        }
    }
}



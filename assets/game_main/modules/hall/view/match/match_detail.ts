import { Label } from 'cc';
import { Color } from 'cc';
import { _decorator, Component , Node} from 'cc';
import { BasePopup } from 'common/base/BasePopup';
import { kUserInfoData } from 'common/data/UserData/UserInfoData';
import { LogicEvent } from 'common/event/LogicEvent';
import { ToastManager } from 'common/manager/ToastManager';
import { EventDispatcher } from 'framework/event/EventDispatcher';
import { kSocketManager } from 'framework/net/socket/SocketManager';
import { kHallDataInterface } from 'modules/hall/data/HallDataInterface';
import { MatchSocketCmd } from '../../../../match/script/data/matchSocketCmd';
import { kMatchDataInterface } from '../../../../match/script/data/matchDataInterface';
import { EMatchStatus, ESignUpCode, IMatchItemInfo } from '../../../../match/script/data/matchConst';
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
import { Prefab } from 'cc';
import { Input } from 'cc';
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


@ccclass('match_detail')
export class match_detail extends BasePopup {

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

    @property(ScrollView)
    scroll_view: ScrollView = null;

    @property(Prefab)
    n_reward_item: Prefab = null;

    @property(Prefab)
    n_rank_title: Prefab = null;

    @property(Prefab)
    n_people_item: Prefab = null;

    @property(Prefab)
    n_load_more: Prefab = null;

    @property(Node)
    n_bottom_btn: Node = null;


    private m_lbl_delayTime: Label = null;
    private m_data: IMatchItemInfo = null;

    private m_delayTime: number = 0;

    protected onLoad(): void {
        super.onLoad();
        this.m_lbl_delayTime = this.n_detail.getChildByPath('n_item_dealy/lbl_dealy').getComponent(Label);

    }

    protected onDestroy(): void {
        super.onDestroy();
    }

    show(arg?: any): void {
        super.show();
        kMatchDataInterface.setObserver(this);
        this.m_data = arg.data;
        this.chooseToggle(ETOGGLE_TYPE.DETAIL);
        this.initTopUI();
        this.initDetailUI();
        this.initBtnStatus();

        this.m_delayTime = 0;

        let param = {
            matchType: this.m_data.type,
            flag: 1,
            sponsorId: this.m_data.sponsorId,
        }
        kSocketManager.sendMsg(PhpSocketCmd.PHP_MATCH_NEWEST_GET_ONLINE_PEOPLE, param);

        kMatchDataInterface.requestMatchDetail(this.m_data.id)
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
        if(tmpFixedMatchStatus){
            const ASTATUS = ['進行中', '已結束'];
            str = ASTATUS[tmpFixedMatchStatus - 1];
            if(tmpFixedMatchStatus == 1 && this.m_data.delayEnter)
                str = '延遲進場'
        }

        lbl_status.string = str;
        if(str == '開賽倒數'){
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


    private updataStartTime(){
        let now = Math.floor(new Date().getTime() / 1000);
        let time = this.m_data.stime - now;
        let timeStr = Utils.formatHourMinute(time);
        let lbl_status = this.n_detail.getChildByPath('n_item_status/lbl_status').getComponent(Label);
        lbl_status.string = '開賽倒數 ' + timeStr;
        if(time <= 0){
            this.unschedule(this.updataStartTime);
            lbl_status.string = '進行中';
        }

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
o
    initBtnStatus() {
        let n_bottom_btn = this.n_bottom_btn;

        let status = this.getStatus();
        n_bottom_btn.active = (status == EMatchState.processing && this.m_delayTime > 0 || status == EMatchState.hasNotStarted);

        let isCanJoin = this.m_data.status == 1 || this.m_data.status == 2 || this.m_data.status == 4;

        n_bottom_btn.getChildByName('btn_join').active = isCanJoin;
        n_bottom_btn.getChildByName('btn_cencel_enroll').active = isCanJoin;
        n_bottom_btn.getChildByName('btn_enroll_no_money').active = !isCanJoin && this.m_data.status == 0;

        // if (n_bottom_btn.active) {
        //     this.scroll_view.node.getComponent(Widget).bottom = 80;
        // } else {
        //     this.scroll_view.node.getComponent(Widget).bottom = 0;
        // }

        // this.scroll_view.node.getComponent(Widget).updateAlignment();
    }


    showPage(type: ETOGGLE_TYPE) {
        this.n_detail.active = type == ETOGGLE_TYPE.DETAIL;
        let isShowPeple = (type == ETOGGLE_TYPE.DETAIL || type == ETOGGLE_TYPE.REWARD);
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

    private updateLayout (type: ETOGGLE_TYPE) {
        // EventDispatcher.dispatch(LogicEvent.ENTER_ROOM_TEMP, { gameId: this.m_data.gameid, isMatch: false })
        if (type == ETOGGLE_TYPE.DESCRIP) {
            let rich_discrible = this.n_discrible.getChildByName('rich_discrible').getComponent(Label);
            rich_discrible.updateRenderData();
        } else if (type == ETOGGLE_TYPE.REWARD) {
            let parent = this.n_reward.getChildByName('Layout');
            parent.getComponent(Layout).updateLayout();
        }else if (type == ETOGGLE_TYPE.DETAIL) {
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
        if(tmpFixedMatchStatus){
            if(tmpFixedMatchStatus==2)
                matchState = EMatchState.finish;
            // if tmpFixedMatchStatus == 1 and tmpDelayEnter == 1 then
            // timeStr = "延遲進場"
        }
        return matchState;
    }


    //获取在线选手
    public onGetOnlinePeople(data: any) {
        // console.log('----onGetOnlinePeople---:',data)

        this.n_peple.destroyAllChildren();
        this.addInterval(6,this.n_peple);
        let n_title = instantiate(this.n_rank_title);
        n_title.active = true;
        n_title.parent = this.n_peple;

        let lbl_peple = this.n_peple_title.getChildByName('lbl_peple').getComponent(Label);
        lbl_peple.string = `選手(${data.info.count})`

        type Tuser = { url: string, sex: number, mid: number }
        let users: Array<Tuser> = data.info.users;


        let createPeopleItem = (index:number,user:Tuser)=>{
            let item = instantiate(this.n_people_item);
            item.active = true;
            item.parent = this.n_peple;

            let lbl_title = item.getChildByName('lbl_title').getComponent(Label);
            lbl_title.string = (index + 1).toString();

            let lbl_name = item.getChildByPath('lyt_peple/lbl_name').getComponent(Label);
            lbl_name.string = user.mid.toString();

            let img_head = item.getChildByPath('lyt_peple/Mask/head').getComponent(Sprite);
            if (user.url) {
                Utils.loadSpriteFromUrl(img_head, user.url);
            }
        }

        for (let i = 0; i < 10; i++) {
            createPeopleItem(i,users[i])
        }


        this.addLoadMore(this.n_peple,()=>{
            let loadMore = this.n_peple.getChildByName('load_more');
            loadMore.destroy();
            for (let i = 10; i < 20; i++) {
                createPeopleItem(i,users[i])
            }
        });
    }

    private addLoadMore(parent: Node , callback?: Function) {
        let node = instantiate(this.n_load_more);
        node.active = true;
        node.parent = parent;
        node.name = 'load_more'
        node.on(Input.EventType.TOUCH_END,( event:any )=>{
            callback && callback(event);
        })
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
        let award: Array<{ min: number, max: number, rankcfg: string, rankcfg2: string, desc: string ,awardsList:Array<any> }> = data.info.award;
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
    }





    //报名成功,进入赛前等待界面
    public onResponseJionDingjusai(data: any) {
        // console.log('----报名成功  进入等待--:',data)
        this.m_data.status = 1;
        this.initBtnStatus();
       // ToastManager.showToast("报名成功，进入等待");

        //这里需要处理关闭 （0x0B02 退出等待开赛界面  0x0B62 玩家退赛  后端都会回0x0B08 退赛成功。 不关闭不好区分处理）
        this.hidden();
        PopupManager.show(PopupId.MATCH_JOIN_WAITING, { data: this.m_data})
    }

    //报名失败
    public onResponseJionDingjusaiFail(data: any) {
        console.log('----onResponseJionDingjusaiFail---:', data)
        let str = "報名失敗";
        if (data.code == ESignUpCode.ALREADY_SIGN_UP) {
            str = '您已經報名了';
        } else if (data.code == ESignUpCode.MATCH_STAGE_ALREADY_SIGN_UP) {
            str = '已處於晉級後報名狀態';
        } else if (data.code == ESignUpCode.MATCH_IS_ON_MATCHING) {
            str = '正賽沒有報名資格';
        } else if (data.code == ESignUpCode.MATCH_LOGIN_NOACCESS) {
            str = '抱歉！您未通過海選篩選資格，無法參賽！';
        } else if (data.code == ESignUpCode.NOT_ENTER_MATCH) {
            str = '無法進入比賽';
        } else {
            if (data.msg) {
                str = data.msg;
            }
        }
        ToastManager.showToast(str);
    }


    //比赛重连
    public onResponseMatchDjReconnect(data: any) {
        console.log('----比赛重连重连---:', data)
        EventDispatcher.dispatch(LogicEvent.ENTER_ROOM_TEMP, { gameId: data.gameId, isMatch: true })
    }

    //报名成功,未到等待进入时间,不进入赛前等待界面
    public onResponseDingshiSignUpState(data: any) {
        // console.log('----onResponseDingshiSignUpState---:',data)
        this.m_data.status = 1;
        this.initBtnStatus();
        // ToastManager.showToast("报名成功,未到等待进入时间");
    }

    public onResponseWithDraw(data: any) {
        console.log('----onResponseWithDraw---:', data)
        this.m_data.status = 0;
        // ToastManager.showToast("退赛成功");
        this.initBtnStatus();
    }

    public onResponseWithDrawError(data: any) {
        console.log('----onResponseWithDrawError---:', data)
        ToastManager.showToast("退赛失败");
    }

    async hidden() {
        super.hidden();
        EventDispatcher.dispatch(LogicEvent.REFRESH_MATCH_LIST);
        kMatchDataInterface.clearObserver(this);
    }

    private addInterval( height:number , parent:Node) {
        let newNode  = new Node();
        let trans =newNode.addComponent(UITransform);
        trans.height = height;
        trans.width = 100;
        trans.anchorX = 0.5;
        trans.anchorY = 0.5;
        newNode.parent = parent;
    }

    onBtn_click(event: any, data: string) {
        let name = event.target.name;

        switch (name) {
            case 'btn_back':

                this.hidden();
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



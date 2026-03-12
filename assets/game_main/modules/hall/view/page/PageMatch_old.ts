import { _decorator, Component, Node } from 'cc';
import { PageBase } from './PageBase';
import { instantiate } from 'cc';
import { EMATCH_TYPE, matchTopTitle } from '../match/matchTopTitle';
import { matchItem } from '../match/matchItem';
import { UITransform } from 'cc';
import { Layout } from 'cc';
import { __private } from 'cc';
import { log } from 'console';
import { LogicEvent } from 'common/event/LogicEvent';
import { HallUpdateCtrl } from '../../../../hotupdate/scripts/HallUpdateCtrl';
import { kSocketManager } from 'framework/net/socket/SocketManager';
import { PhpSocketCmd } from 'framework/net/socket/PhpSocketCmd';
import { kHallDataInterface } from 'modules/hall/data/HallDataInterface';
import { kMatchDataInterface } from '../../../../match/script/data/matchDataInterface';
import { matchData } from '../../../../match/script/data/matchData';
import { G_GameInfo } from 'common/config/AppConst';
import { kGameData } from 'common/data/UserData/GameData';
import { SceneManager } from 'common/base/SceneManager';
import { IMatchItemInfo } from '../../../../match/script/data/matchConst';
import { EventDispatcher } from 'framework/event/EventDispatcher';
import { kUserInfoData } from 'common/data/UserData/UserInfoData';
import { sys } from 'cc';
import { Utils } from 'framework/utils/Utils';
import { E_TOGBTN_TYPE, matchTogBtn } from '../match/matchTogBtn';
import { Prefab } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('PageMatch_old')
export class PageMatch_old extends PageBase {
    
    @property(Prefab)
    pre_topTogBtn: Prefab = null;

    @property(Prefab)
    n_topTile: Prefab = null;

    @property(Prefab)
    n_item: Prefab = null;

    @property(Prefab)
    n_tips_No_data: Prefab = null;

    @property(Node)
    n_cotent: Node = null;

    @property(HallUpdateCtrl)
    tsHallUpdateCtrl: HallUpdateCtrl = null;


    private m_togBtnType: E_TOGBTN_TYPE = E_TOGBTN_TYPE.ALL;
    private _curPageIndex: number = 0;
    private m_listObj = null;
    private m_loadTimes: number = 0;
    private  m_lastData:any = null;
    private n_content_list: Node = null;
    private m_forceFresh: boolean = false;

    initEvents() {
        this._eventFuncMap = Object.create(null);
        this._eventFuncMap[LogicEvent.ENTER_ROOM_TEMP] = [this.onBtn_joinGame, this]
        this._eventFuncMap[LogicEvent.REFRESH_MATCH_LIST] = [this.scheduleRequestList, this]
    }

    protected onLoad() {
        super.onLoad();
        kMatchDataInterface.setObserver(this);
        this.n_content_list = this.n_cotent.getChildByName('n_content_list');
    }                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 

    protected onDestroy() {
        super.onDestroy();
        kMatchDataInterface.clearObserver(this);
    }

    start(): void {
        super.start();
    }


    init(args: any): void {
        super.init(args);
        this._curPageIndex = args.index;
        this.m_loadTimes = 0;

        this.scheduleRequestList(true);
        this.checkShowTop();
        this.showToggleBtn();


        console.log('PageMatch init');
    }

    async checkShowTop(){
        if(this._curPageIndex != 0)
            return;

        if(true){
            let prefab = await Utils.loadPrefabAsync('resources','prefab/hall/page/n_advert');
            let node = instantiate(prefab);
            node.active = true;
            node.parent = this.n_cotent;
            node.setSiblingIndex(0);
        }

        let isNeedNotMttTips = sys.localStorage.getItem('isNeedNotMttTips');
        if(!isNeedNotMttTips){
            let prefab = await Utils.loadPrefabAsync('resources','prefab/hall/page/n_what_mtt');
            let node = instantiate(prefab);
            node.active = true;
            node.parent = this.n_cotent;
            node.setSiblingIndex(0);
        }
    }

    private showToggleBtn(){
        if(this._curPageIndex != 1)
            return;

        let togBtnNode = instantiate(this.pre_topTogBtn);
        togBtnNode.active = true;
        togBtnNode.parent = this.n_cotent;
        togBtnNode.setSiblingIndex(0);

        let togBtnTs = togBtnNode.getComponent(matchTogBtn);

        togBtnTs.setOnBtnCallBack(( type:E_TOGBTN_TYPE)=>{
            this.m_togBtnType = type;
            this.scheduleRequestList(true);
        })
    }

    scheduleRequestList(forceFresh:boolean = false) {
        if(typeof forceFresh !== 'boolean')
            forceFresh = false;
        this.requestList({forceFresh:forceFresh});
        this.unschedule(this.requestList);
        this.schedule(this.requestList, 8);
    }
    
    requestList( data: any){
        this.m_forceFresh = !!data.forceFresh;
        kMatchDataInterface.requestPhpGetSponsorList();
    }

    onGetSponsorMatch(data: any) {

        this.m_loadTimes++;
        matchData.getInstance().setMatchList(data.info.sponsorlist);

        let isReCreate = true; //是否重新创建UI
        if (this.m_lastData && this.m_lastData.length > 0) {
            isReCreate = !this.checkDataIDIsSame(this.m_lastData, data.info.sponsorlist);
        }

        //判断到需要重新创建  或者是强制刷新
        if (isReCreate || this.m_forceFresh) {
            this.m_listObj = this.createTitle();
            this.createContent(this.m_listObj,data);
        }else{
            if(!this.m_listObj)
                return;
            this.updateContentItem(data);
        }

        this.m_forceFresh = false;

        this.m_lastData = data.info.sponsorlist;

        //改成如果和原数据比赛id一样 就刷新 否则重新创建
        // console.warn([data])

        if(this.m_loadTimes == 1)
        SceneManager.checkAutoLoginGame();
    }


    //创建item内容
    createContent(listObj: any , data: any){
        let dayCount: number = 0;
        let weekCount: number = 0;
        let hourCount: number = 0;

        data.info.sponsorlist.forEach((element: IMatchItemInfo) => {
            if (listObj.listTotal) {
                this.createItem(listObj.listTotal, element);
            }

            if (listObj.listDay && element.matchproperty == 0) {
                dayCount++;
                this.createItem(listObj.listDay, element);
            } else if (listObj.listWeek && element.matchproperty == 1) {
                weekCount++;
                this.createItem(listObj.listWeek, element);
            } else if (listObj.listHour && element.matchproperty == 4) {
                hourCount++;
                this.createItem(listObj.listHour, element);
            }
        });

        if (data.info.sponsorlist.length == 0 && listObj.listTotal) {
            this.createNoDataTips(listObj.listTotal);
        }

        if (listObj.listDay && dayCount == 0)
            this.createNoDataTips(listObj.listDay);

        if (listObj.listWeek && weekCount == 0)
            this.createNoDataTips(listObj.listWeek);

        if (listObj.listHour && hourCount == 0)
            this.createNoDataTips(listObj.listHour);
    }


    //更新item内容
    updateContentItem(data: any) {
        let initItem = (parent: Node, element: IMatchItemInfo) => {
            parent.children.forEach((item: Node) => {
                if(item.name != 'item')
                    return;
                let itemComp = item.getComponent(matchItem);
                if (itemComp.getItemId() == element.id) {
                    //相同的数据就不做更新了
                    let isSame = itemComp.getDataIsSame(element);
                    if (!isSame) {
                        element.isFresh = true;
                        itemComp.init(element);
                    }
                }
            })
        }

        let listObj = this.m_listObj;
        data.info.sponsorlist.forEach((element: IMatchItemInfo) => {
            listObj.listTotal && initItem(listObj.listTotal, element);
            listObj.listDay && initItem(listObj.listDay, element);
            listObj.listWeek && initItem(listObj.listWeek, element);
            listObj.listHour && initItem(listObj.listHour, element);
        });
    }


    //创建标题
    createTitle(): any {
        let listTotal = null;
        let listDay = null;
        let listWeek = null;
        let listHour = null;

        this.n_content_list.removeAllChildren();
        if (this._curPageIndex == 0) {
            this.createTop('賽事', EMATCH_TYPE.HOME);
            let list = this.createListLayout();
            listTotal = list;
        } else {
            if(this.m_togBtnType == E_TOGBTN_TYPE.ALL){
                this.createTop('日賽', EMATCH_TYPE.MATCH_DAR);
                let list = this.createListLayout();
                listDay = list;
    
                this.createTop('週賽', EMATCH_TYPE.MATCH_WEEK);
                let list1 = this.createListLayout();
                listWeek = list1;
    
                this.createTop('時賽', EMATCH_TYPE.MATCH_HOUR);
                let list2 = this.createListLayout();
                listHour = list2;
            }else if(this.m_togBtnType == E_TOGBTN_TYPE.DAY){
                this.createTop('日賽', EMATCH_TYPE.MATCH_DAR);
                let list = this.createListLayout();
                listDay = list;
            }else if(this.m_togBtnType == E_TOGBTN_TYPE.WEEK){
                this.createTop('週賽', EMATCH_TYPE.MATCH_WEEK);
                let list = this.createListLayout();
                listWeek = list;
            }else if(this.m_togBtnType == E_TOGBTN_TYPE.HOUR){
                this.createTop('時賽', EMATCH_TYPE.MATCH_HOUR);
                let list = this.createListLayout();
                listHour = list;
            }
        }

        return {
            listTotal: listTotal,
            listDay: listDay,
            listWeek: listWeek,
            listHour: listHour
        };
    }

    private createTop(str: string, type: EMATCH_TYPE) {
        let top = instantiate(this.n_topTile);
        top.active = true;
        top.name = 'top';
        top.parent = this.n_content_list;
        top.getComponent(matchTopTitle).init(str, type);
    }


    private createListLayout(): Node {
        let node = new Node;
        let trans = node.addComponent(UITransform);
        trans.width = 720;
        let layout = node.addComponent(Layout);
        layout.type = 2;//__private._cocos_ui_layout__Type.VERTICAL;
        layout.resizeMode = 1;//__private._cocos_ui_layout__ResizeMode.CONTAINER;
        layout.spacingY = 30;
        layout.verticalDirection = 1;//__private._cocos_ui_layout__VerticalDirection.TOP_TO_BOTTOM;
        layout.paddingBottom = 30;
        node.parent = this.n_content_list;
        return node;
    }

    private createItem(parent: Node, data: IMatchItemInfo) {
        let top = instantiate(this.n_item);
        top.active = true;
        top.name = 'item';
        top.parent = parent;
        top.getComponent(matchItem).init(data);
    }

    private createNoDataTips(parent: Node) {
        let node = instantiate(this.n_tips_No_data);
        node.active = true;
        top.name = 'noDataTips';
        node.parent = parent;
    }


    onBtn_click(event) {
        let name = event.target.name;

        switch (name) {
            case 'advertTemp'://测试直接进入游戏
                EventDispatcher.dispatch(LogicEvent.ENTER_ROOM_TEMP, { gameId: 6600, isMatch: false })
                break;
            default:
                break;
        }
    }


    onBtn_joinGame(args: any) {
        let data = args[0];
        let info = G_GameInfo[data.gameId];
        if (!info) {
            console.error(' not find game id :', data.gameid)
            return
        }

        this.tsHallUpdateCtrl.checkGame(info.sceneName, data);
    }

    checkDataIDIsSame(lastData: any, newData: any): boolean {
        let isSame = true;
        if(lastData.length != newData.length)
            return false;

        for (let i = 0; i < lastData.length; i++) {
            if (lastData[i].id != newData[i].id) {
                isSame = false;
                break;
            }
        }
        return isSame;
    }

}



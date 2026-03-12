import { _decorator, Component, Node } from 'cc';
import { PageBase } from './PageBase';
import { instantiate } from 'cc';
import { EMATCH_TYPE, matchTopTitle } from '../match/matchTopTitle';
import { matchItem } from '../match/matchItem';
import { UITransform } from 'cc';
import { Layout } from 'cc';
import { __private } from 'cc';
import { LogicEvent } from 'common/event/LogicEvent';
import { HallUpdateCtrl } from '../../../../hotupdate/scripts/HallUpdateCtrl';
import { kMatchDataInterface } from '../../../../match/script/data/matchDataInterface';
import { matchData } from '../../../../match/script/data/matchData';
import { G_GameInfo } from 'common/config/AppConst';
import { SceneManager } from 'common/base/SceneManager';
import { EMatchState, IMatchItemInfo } from '../../../../match/script/data/matchConst';
import { EventDispatcher } from 'framework/event/EventDispatcher';
import { sys } from 'cc';
import { Utils } from 'framework/utils/Utils';
import { E_TOGBTN_TYPE, matchTogBtn } from '../match/matchTogBtn';
import { Prefab } from 'cc';
import { matchTypePanel } from '../../../../match/script/page/matchTypePanel';
import { itemHistroy } from '../match/itemHistroy';
const { ccclass, property } = _decorator;


interface IFixData {
    dayArray: IMatchItemInfo[];
    weekArray: IMatchItemInfo[];
    hourArray: IMatchItemInfo[];
    endArray: IMatchItemInfo[];
}

@ccclass('PageMatch')
export class PageMatch extends PageBase {

    @property(Prefab)
    pre_matchTypePanel: Prefab = null;

    @property(Prefab)
    pre_matchTypePanelHour: Prefab = null;

    @property(Node)
    n_list_cotent: Node = null;

    @property(Node)
    histroyContent: Node = null;

    @property(Prefab)
    pre_histroyItem: Prefab = null;


    private m_lastData: IFixData = null;
    private m_forceFresh: boolean = false;

    initEvents() {
        this._eventFuncMap = Object.create(null);
        this._eventFuncMap[LogicEvent.REFRESH_MATCH_LIST] = [this.scheduleRequestList, this]
    }

    protected onLoad() {
        super.onLoad();
        kMatchDataInterface.setObserver(this);
        // this.n_content_list = this.n_cotent.getChildByName('n_content_list');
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

        this.scheduleRequestList(true);


        console.log('PageMatch init');
    }


    scheduleRequestList(forceFresh: boolean = false) {
        if (typeof forceFresh !== 'boolean')
            forceFresh = false;
        this.requestList({ forceFresh: forceFresh });
        this.unschedule(this.requestList);
        this.schedule(this.requestList, 800);
    }

    requestList(data: any) {
        this.m_forceFresh = !!data.forceFresh;
        kMatchDataInterface.requestPhpGetSponsorList();
    }

    onGetSponsorMatch(data: any) {
        let isReCreate = true; //是否重新创建UI
        let fixdata = this.fixData(data);

        if (this.m_lastData) {
            isReCreate = !this.checkDataIDIsSame(this.m_lastData, fixdata);
        }

        this.m_lastData = fixdata;


        //判断到需要重新创建  或者是强制刷新
        if (isReCreate || this.m_forceFresh) {
            this.createContent(fixdata);
        } else {
            this.updateContentItem(fixdata);
        }

        this.createHistory(fixdata.endArray);
        

        this.m_forceFresh = false;
    }


    fixData(data: any): IFixData {
        let dayArray: IMatchItemInfo[] = [];
        let weekArray: IMatchItemInfo[] = [];
        let hourArray: IMatchItemInfo[] = [];
        let endArray: IMatchItemInfo[] = [];

        data.info.sponsorlist.forEach((element: IMatchItemInfo) => {

            if (Utils.getMatchStatus(element) == EMatchState.finish) {
                endArray.push(element);
            } else if (element.matchproperty == 0) {
                dayArray.push(element);
            } else if (element.matchproperty == 1) {
                weekArray.push(element);
            } else if (element.matchproperty == 4) {
                hourArray.push(element);
            }
        });

        return {
            dayArray: dayArray,
            weekArray: weekArray,
            hourArray: hourArray,
            endArray: endArray
        }
    }

    createHistory = (lists: IMatchItemInfo[]) => {
        this.histroyContent.active = !!lists.length;
        if(lists.length == 0)
            return;

        this.histroyContent.children.forEach((node: Node) => {
            if (node.name !== 'n_top') {
                node.destroy();
            }
        })

        lists.forEach((info: IMatchItemInfo) => {
            //创建已经结束的比赛
            let itemHistrory = instantiate(this.pre_histroyItem);
            itemHistrory.parent = this.histroyContent;
            itemHistrory.active = true;
            itemHistrory.getComponent(itemHistroy).init(info);
        })

        this.histroyContent.getComponent(Layout).updateLayout();
    }


    //创建item内容
    createContent(fixData: IFixData) {
        let creatPanel = (lists: IMatchItemInfo[], type: number) => {
            if (!lists.length)
                return;
            let frefab = type == 4 ? this.pre_matchTypePanelHour : this.pre_matchTypePanel;
            let typeMatchPanel = instantiate(frefab);
            typeMatchPanel.parent = this.n_list_cotent;
            typeMatchPanel.active = true;
            typeMatchPanel.getComponent(matchTypePanel).show({ data: lists });
        }

        this.n_list_cotent.destroyAllChildren();
        creatPanel(fixData.hourArray, 4);
        creatPanel(fixData.dayArray, 0);
        creatPanel(fixData.weekArray, 1);

        this.n_list_cotent.getComponent(Layout).updateLayout();
    }


    //更新item内容
    updateContentItem(fixData: IFixData) {
        this.n_list_cotent.children.forEach((element: Node) => {
            let typeMatchPanelTs = element.getComponent(matchTypePanel);
            let type = typeMatchPanelTs.getPanelType();
            let data = [];
            if (type == 0) {
                data = fixData.dayArray;
            } else if (type == 1) {
                data = fixData.weekArray;
            } else if (type == 4) {
                data = fixData.hourArray;
            }
            typeMatchPanelTs?.updateData({ data: data });
        });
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

    checkDataIDIsSame(lastData: IFixData, newData: IFixData): boolean {

        let check = (last: IMatchItemInfo[] ,now: IMatchItemInfo[]) => {
            let isSame = true;
            if (last.length != now.length)
                return false;
            for (let i = 0; i < last.length; i++) {
                if (last[i].id != now[i].id) {
                    isSame = false;
                    break;
                }
            }
            return isSame;
        }
        return check(lastData.dayArray, newData.dayArray) &&
            check(lastData.weekArray, newData.weekArray) &&
            check(lastData.hourArray, newData.hourArray) &&
            check(lastData.endArray, newData.endArray)
    }

}



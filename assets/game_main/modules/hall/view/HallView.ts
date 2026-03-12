import { Toggle } from 'cc';
import { instantiate } from 'cc';
import { Prefab } from 'cc';
import { _decorator, Component, Node } from 'cc';
import { BaseScene } from 'common/base/BaseScene';
import { PageBase } from './page/PageBase';
import { EPAGETYPE, G_GameInfo } from 'common/config/AppConst';
import { LogicEvent } from 'common/event/LogicEvent';
import { ToggleContainer } from 'cc';
import { tween } from 'cc';
import { Vec3 } from 'cc';
import { LocalStorage } from 'framework/localStorage/LocalStorage';
import { kHallDataInterface } from '../data/HallDataInterface';
import { kUserInfoData } from 'common/data/UserData/UserInfoData';
import { PopupManager } from 'common/base/PopupManager';
import { PopupId } from 'common/data/config/PopupConfig';
import { Sprite } from 'cc';
import { Label } from 'cc';
import { kMatchDataInterface } from '../../../match/script/data/matchDataInterface';
import { HallUpdateCtrl } from '../../../hotupdate/scripts/HallUpdateCtrl';
const { ccclass, property } = _decorator;




@ccclass('HallView')
export class HallView extends BaseScene {

    @property(Prefab)
    PrePageList: Prefab[] = [];

    @property(Node)
    nContent: Node = null;

    @property(ToggleContainer)
    tgContainer: ToggleContainer = null;

    @property(HallUpdateCtrl)
    tsHallUpdateCtrl: HallUpdateCtrl = null;


    initEvents(): void {
        this._eventFuncMap = Object.create(null);
        this._eventFuncMap[LogicEvent.ENTER_ROOM_TEMP] = [this.onBtn_joinGame, this]
        this._eventFuncMap[LogicEvent.HALL_GO_PAG] = [this.onEvent_goPage, this]
    }


    start() {
        this.showPage(EPAGETYPE.HOME);
        kUserInfoData.requestPropsCoreInfo();
        kMatchDataInterface.requestPhpGetSponsorList();
        

        // this.scheduleOnce(() => {
        //     let data = {
        //         index:1,
        //         max_count:10,
        //         rank:52,
        //         score:10,
        //         time:150,
        //         prop_list:[{need_count:1,prop_type:10005},{need_count:5,prop_type:1}]
        //     }
        //     PopupManager.show(PopupId.MATCH_REVIVE,{data:data,callback:( isRevive:boolean )=>{
        //         PopupManager.show(PopupId.MATCH_OVER_RANK)
        //     }})
        // }, 2)
        // kUserInfoData.requestGoodsDetailInfoById(10005,this.node.getChildByName('Sprite').getComponent(Sprite),( propItem )=>{
        // });
        // kUserInfoData.requestGoodsDetailInfoById(1,this.node.getChildByName('Sprite1').getComponent(Sprite));
        // kUserInfoData.requestUserMoney();

        // let data = {
        //     myRankPos:10,
        //     unitMatch:0,
        //     rewardInfo:[{new_type:3,new_value:1}]
        // }

        // PopupManager.show(PopupId.MATCH_OVER_RANK,data)
    }


    showPage(page: EPAGETYPE) {
        console.log("showPage:", page);
        this.nContent.destroyAllChildren();
        let prefab = this.PrePageList[page];
        let node = instantiate(prefab);
        node.parent = this.nContent;
        node.getComponent(PageBase).init({ index: page });
    }


    onToggle_check(event: Toggle, data: string) {
        let name = event.target.name;
        name = name.replace("Toggle_", "");
        this.showPage(Number(name));
    }

    onEvent_goPage(args: any) {
        let pageType: EPAGETYPE = args[0];
        let toggleArr: Toggle[] = this.tgContainer.toggleItems;
        toggleArr[pageType].isChecked = true;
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



}



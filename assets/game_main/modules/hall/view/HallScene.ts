import { _decorator, ToggleContainer, Node,log,UITransform, ScrollView, Size} from 'cc';
import { LogicEvent } from 'common/event/LogicEvent';
import { BaseScene } from 'common/base/BaseScene';
import { PopupId } from 'common/data/config/PopupConfig';
import { PopupManager } from 'common/base/PopupManager';
import { ToastManager } from 'common/manager/ToastManager';
import { Localization } from 'common/localization/Localization';
import { LocalStorageKey } from 'framework/localStorage/LocalStorageKey';
import { LocalStorage } from 'framework/localStorage/LocalStorage';
import { ScrollViewEX } from 'common/component/ScrollViewEX';
import { EventDispatcher } from 'framework/event/EventDispatcher';
import { LoadingManager } from 'common/manager/LoadingManager';
import { kSocketManager } from 'framework/net/socket/SocketManager';
import { Widget } from 'cc';
import { PhpSocketCmd } from 'framework/net/socket/PhpSocketCmd';
import { kHallDataInterface } from '../data/HallDataInterface';
import { HallUpdateCtrl } from '../../../hotupdate/scripts/HallUpdateCtrl';
import { SocketCmd } from 'framework/net/socket/SocketCmd';
const { ccclass, property } = _decorator;

export enum VIEW_TYPE {
    NONE            = -1,
    QUICK_VIEW      = 0,
    TEXAS_VIEW      = 1,
    CLUB_VIEW       = 2
}

@ccclass('HallScene')
export class HallScene extends BaseScene {
    
    // @property({type:QuickEntryView})
    // private quickView:QuickEntryView = null;

    // @property({type:NormalListView})
    // private texasView:NormalListView = null;

    // @property({type:Node})
    // private clubView = null;

    // @property({type:Node})
    // private topView: Node = null;

    // @property({type:ToggleContainer})
    // private ToggleGroup:ToggleContainer = null;

    // // @property({type: CustomProgress})
    // // private pullProgress: CustomProgress = null;

    // @property({type: Node})
    // private loadingBg: Node = null;
    // private _progDelayEnd = false;
    // private _viewInitEnd = false

    // m_selectType = VIEW_TYPE.NONE;
    // m_scrollView: ScrollViewEX = null;
    // m_originalSize = null;

    // @property(HallUpdateCtrl)
    // tsHallUpdateCtrl:HallUpdateCtrl = null;

    // initEvents(){
    //     this._eventFuncMap =  Object.create(null);
    //     this._eventFuncMap[LogicEvent.TOP_HEAD_CLICK] = [this.onHeadClick,this]
    //     this._eventFuncMap[LogicEvent.HALL_HIDE_PROGRESS] = [this.onHideProgress,this]
    //     this._eventFuncMap[LogicEvent.HALL_SHOW_PROGRESS] = [this.showProgress,this]
    //     this._eventFuncMap[LogicEvent.HALL_GAMESCONFIG_CALLBACK] = [this.onGamesConfigBack,this]
    //     this._eventFuncMap[LogicEvent.ENTER_ROOM_TEMP] = [this.onBtn_joinGame,this]
        
    // }

    // onLoad(): void {
    //     this.ToggleGroup.toggleItems[VIEW_TYPE.CLUB_VIEW].node.active = false;
    //     this.m_scrollView = this.node.getComponent(ScrollViewEX)
    //     this.m_originalSize = this.m_scrollView.node.getContentSize()
    //     // this.pullProgress.progress = 0
    //     this.topView.setSiblingIndex(10);
    //     this.loadingBg.active = false
    //     //桌面图标启动无地址栏,需要屏蔽下拉
    //     if (screen.availHeight - window.innerHeight <= 100) {
    //         this.m_scrollView.elastic = false
    //     }




    // }

    // start() {
    //     // g_TrumpetServerManager.openSocket()
    //     kHallDataInterface.enterHall();
    //     this.initScene()
    //     this.node.on(ScrollView.EventType.SCROLLING, this.onScrolling, this);

    //     // this.dealTexasAllProfit()

    //     this.setUpdateEvent();
    // }

    // protected onDestroy(): void {
    //     this.node.off(ScrollView.EventType.SCROLLING, this.onScrolling, this);
    //     super.onDestroy()
    // }

    // initScene() {
    //     //默认显示快速
    //     let lastType = LocalStorage.get(LocalStorageKey.HALL_LAST_SELECTED_TYPE, VIEW_TYPE.QUICK_VIEW)
    //     this.ToggleGroup.toggleItems[lastType].isChecked = true
    //     this.onToggleGroupCallback(null, "")
    // }

    // //只切换UI
    // changeView(type) {
    //     if (this.m_selectType == type) {
	// 		return;
	// 	}
    //     this.m_selectType = type

    //     this.quickView.node.active = type == VIEW_TYPE.QUICK_VIEW
    //     this.texasView.node.active = type == VIEW_TYPE.TEXAS_VIEW
    //     this.clubView.active = type == VIEW_TYPE.CLUB_VIEW

    //     let size = new Size(this.m_originalSize.width,this.m_originalSize.height)
    //     this.loadingBg.getComponent(Widget).top = 225
    //     if (type == VIEW_TYPE.QUICK_VIEW) {
    //         size.height = this.quickView.node.getContentSize().height + this.topView.getContentSize().height
    //     }else if(type == VIEW_TYPE.TEXAS_VIEW) {
    //         this.loadingBg.getComponent(Widget).top = 320
    //     }
    //     this.m_scrollView.content.setContentSize(size)
    //     this.m_scrollView.scrollToTop(0.01)
    // }

    // onToggleGroupCallback(event: Event, customEventData: string) {
    //     let toggles = this.ToggleGroup.toggleItems
    //     let idx = 0
    //     let viewType = this.m_selectType
    //     toggles.forEach(toggle => {
    //         if (toggle.isChecked)
    //         {
    //             idx = toggles.indexOf(toggle)
    //             viewType = idx
    //         }
    //     });
    //     this.changeView(viewType)
    //     LocalStorage.set(LocalStorageKey.HALL_LAST_SELECTED_TYPE, viewType)
    // }

    // //-----数据接口回调
    // async onGamesConfigBack(data:object) {
    //     console.log("onGamesConfigBack data:", data)
    //     if (data[0] && data[0]['isSuccess']){
    //         console.log("onGamesConfigBack data:", data[0]['data'])
    //     }
    // }

    // //-----事件回调
    // async onHeadClick() {
    //     if (g_ProfileService.isUserDone()) {
    //         PopupManager.show(PopupId.PROFILE_IN_HALL);
    //     } else {
    //         LoadingManager.showLoading();
    //         await g_ProfileService.doGetUserInfo();
    //         LoadingManager.hideLoading();
    //         PopupManager.show(PopupId.PROFILE_IN_HALL);
    //     }
    // }

    // onClubClick() {
    //     ToastManager.showToast(Localization.getString("hall_club_wait_open"))
    // }

    // reloadWebPage() {
    //     // location.reload()
    //     EventDispatcher.dispatch(LogicEvent.HALL_PULL_REFRESH)
    // }

    // //监听滚动
    // onScrolling(scrollView: ScrollView) {
    //     // if (scrollView != this.m_scrollView) return;
    //     // const offset = this.m_scrollView.getScrollOffset()
    //     // if (offset.y > 0 ) {
    //     //     this.pullProgress.progress = 0
    //     // }else {
    //     //     if (this.m_scrollView.headerOutOffset + offset.y >= 0) {
    //     //         this.pullProgress.progress = Math.abs(offset.y/this.m_scrollView.headerOutOffset)
    //     //     }else{
    //     //         this.pullProgress.progress = 1
    //     //     }
    //     // }
    // }

    // update(deltaTime: number): void {
    //     if (this._viewInitEnd && this._progDelayEnd) {
    //         this.loadingBg.active = false
    //     }
    // }

    // //显示进度
    // showProgress() {
    //     this.loadingBg.active = true
    //     this._progDelayEnd = false
    //     this._viewInitEnd = false
    //     this.scheduleOnce(() => {
    //         this._progDelayEnd = true
    //     }, 0.5)
    // }

    // onBtn_joinGame( args:any ){
    //     // let data = args[0];
    //     // let isMatch = data.isMatch;
    //     // if(data.gid == 6601){
    //     //     this.tsHallUpdateCtrl.checkGame("xgpghmj",data);
    //     // }else if(data.gid == 6600){
    //     //     this.tsHallUpdateCtrl.checkGame("xgsszmj",data);
    //     // }
    // }

    // onBtn_joinMatch(){
    //     // this.tsHallUpdateCtrl.checkGame("xgpghmj",{data:"onBtn_joinGame"});
    //     // PopupManager.show(PopupId.MATCH_MAIN);
    // }


    // setUpdateEvent(){
    //     this.tsHallUpdateCtrl.setEventCallback(
    //         (subGameName,rate)=>{
    //             //进度
    //         },
    //         (subGameName,success)=>{
    //             //完成
    //         },
    //         (subGameName,newVersionFoud)=>{
    //             //版本检测结果
    //         }
    //     );
    // }

    // onHideProgress() {
    //     this._viewInitEnd = true
    // }

    // onBackKey() {
    //     log("点击了返回返回键！");
    // }


}



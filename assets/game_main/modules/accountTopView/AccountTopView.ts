
import { Label } from 'cc';
import { _decorator, Component, Node, assetManager,SpriteFrame, Texture2D } from 'cc';
import { BaseView } from 'common/base/BaseView';
import { kUserInfoData } from 'common/data/UserData/UserInfoData';
import { LogicEvent } from 'common/event/LogicEvent';
import { EventDispatcher } from 'framework/event/EventDispatcher';
import { HeadIcon } from './HeadIcon';
import { PopupManager } from 'common/base/PopupManager';
import { PopupId } from 'common/data/config/PopupConfig';
import { LoadingManager } from 'common/manager/LoadingManager';
import { Utils } from 'framework/utils/Utils';
import { sys } from 'cc';
import { director } from 'cc';
import { game } from 'cc';
const { ccclass, property } = _decorator;

// Life: onLoad-->onEnable->start->update->lateUpdate->onDisable->onDestroy
@ccclass('AccountTopView')
export class AccountTopView extends BaseView {

    @property({ type: Node })
    private accountView = null;

    @property({ type: Node })
    private loginView = null;
    
    @property({ type: Label })
    private labMoney = null;

    @property({ type: Label })
    private labGold = null;

    @property({ type: HeadIcon })
    private headIcon = null;

    @property({ type: Label })
    private lbl_name = null;


    onLoad() {
    }

    initEvents(){
        this._eventFuncMap =  Object.create(null);
        this._eventFuncMap[LogicEvent.LOGIN_SUCCESS] = [this.onLoginSuccess,this]
        this._eventFuncMap[LogicEvent.CHANGE_NAME_SUCCESS] = [this.onChangeNameSuccess,this]
        this._eventFuncMap[LogicEvent.UPDATE_USER_MONEY] = [this.onUpdateUserMoney,this]
        this._eventFuncMap[LogicEvent.UPDATE_USER_INFO] = [this.updateUserInfo,this]
    }

    start() {
        this.updateUserInfo()
    }

    update(deltaTime: number) {
        
    }

    onDestroy() {
    }

    //按钮回调
    
    onRegisterClick() {
        // PopupManager.show(PopupId.LOGIN,{type:1})
    }

    onLoginClick(args) {
        // PopupManager.show(PopupId.LOGIN,{type:2})

        //game.restart()
        //location.reload()
        //PopupManager.show(PopupId.REGISTER_SUCCESS)
    }

    onBtnBagClick() {
        LoadingManager.showLoading();
        // PopupManager.show(PopupId.SHOP_POP)
        //PopupManager.show(PopupId.REGISTER_SUCCESS)
    }

    onMoneyClick() {
        LoadingManager.showLoading();
        // PopupManager.show(PopupId.SHOP_POP)
    }

    onHeadClick() {
        // EventDispatcher.dispatch(LogicEvent.TOP_HEAD_CLICK)
    }



    onLoginSuccess() {
        this.updateUserInfo()
        // PopupManager.destroyLayer(PopupId.LOGIN)
        // TrumpetServerManager.getInstance().reconnectSocket()
    }
    
    onChangeNameSuccess() {
        this.updateUserInfo()
        // PopupManager.show(PopupId.ADD_APP_TO_DESK)        
    }

    onUpdateUserMoney(money) {
        // let showMoney = money.length > 0?money[0]:kUserInfoData.getMoney()
        // this.labMoney.setMoney(showMoney)
    }
    
    onUpdateUserGold(gold) {
        // let showGold = gold.length > 0?gold[0]:kUserInfoData.getMoney()
        // this.labMoney.setMoney(showGold)
    }
    
    updateUserInfo() {
        let head = kUserInfoData.getHeadBySex(kUserInfoData.getSex(), false);
        console.log("updateUserInfo head:", head);
        // this.headIcon.updateHead(head);
        let money = Utils.skipMoney( kUserInfoData.getMoney() || 0 , false , false , ["萬","億"] )  
        this.labMoney.string = money;
        let gold =  Utils.skipMoney( kUserInfoData.getCrystal() || 0 , false , false , ["萬","億"] ) 
        this.labGold.string = gold; 

        this.lbl_name.string = "Welcome，" +kUserInfoData.getNickname()

        // if (! kUserInfoData.is ) {
            this.accountView.active = true
            this.loginView.active = false
        // } else {
        //     this.accountView.active = false
        //     this.loginView.active = true
        // }
    }
    
}



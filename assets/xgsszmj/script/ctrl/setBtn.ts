import { _decorator, Component, Node } from 'cc';
import { BaseView } from 'common/base/BaseView';
import { kUserInfoData } from 'common/data/UserData/UserInfoData';
import { xgsszmjEvent } from '../config/xgsszmjEvent';
const { ccclass, property } = _decorator;

@ccclass('setBtn')
export class setBtn extends BaseView {

    @property(Node)
    n_changgeTable:Node = null;

    @property(Node)
    n_setDown:Node = null;

    start() {
        // this.reset();
    }

    reset(){
        this.node.active = false;
    }

    showBtn(){
        this.node.active = true;
        this.n_changgeTable.active = true;
        this.n_setDown.active = true;
    }

    initEvents(){
        this._eventFuncMap =  Object.create(null);
        this._eventFuncMap[xgsszmjEvent.USER_READY] = [this.onPlayerReady,this];
        this._eventFuncMap[xgsszmjEvent.LOGIN_ROOM_SUS] = [this.onRoomLoginSuccess,this];
    }

    onRoomLoginSuccess(){
        // this.showBtn();
    }

    onPlayerReady( data ){
        for(let i = 0 ; i<data.length; i++){
            if(data[i].userId == kUserInfoData.getUserId()){
               this.n_setDown.active = false;
               return 
            }
        }
    }


}



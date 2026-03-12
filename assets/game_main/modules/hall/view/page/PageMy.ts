import { _decorator, Component, Node } from 'cc';
import { PageBase } from './PageBase';
import { EventTouch } from 'cc';
import { PopupManager } from 'common/base/PopupManager';
import { PopupId } from 'common/data/config/PopupConfig';
import { Label } from 'cc';
import { kUserInfoData } from 'common/data/UserData/UserInfoData';
import { Utils } from 'framework/utils/Utils';
import { Sprite } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('PageMy')
export class PageMy extends PageBase {

    @property(Label)
    lbl_name: Label = null;

    @property(Label)
    lbl_uid: Label = null;

    @property(Label)
    lbl_money: Label = null;

    @property(Label)
    lbl_gold: Label = null;

    @property(Sprite)
    sp_head: Sprite = null;


    start() {

    }


    init(args: any): void {
        super.init(args);

        console.log('PageMy init');

        this.lbl_name.string = kUserInfoData.getNickname();
        this.lbl_uid.string = kUserInfoData.getUserId();

        let money = Utils.skipMoney( kUserInfoData.getMoney() || 0 , false , false , ["萬","億"] )  
        this.lbl_money.string = money;
        let gold =  Utils.skipMoney( kUserInfoData.getCrystal() || 0 , false , false , ["萬","億"] ) 
        this.lbl_gold.string = gold; 

        let url = kUserInfoData.getAvatar_s();
        
        if(url){
            Utils.loadHeadUrl(this.sp_head,url);
        }
        
    }

    onBtn_click(event:any){
        let name = event.target.name;

        switch (name) {
            case 'n_user':
                PopupManager.show(PopupId.MY_USER_WIN);
                break;
            case 'n_match':
                PopupManager.show(PopupId.MY_MATCH_WIN);
                break;
            default:
                break;
        }
    }
}



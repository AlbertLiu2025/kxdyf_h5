import { Label } from 'cc';
import { Sprite } from 'cc';
import { _decorator, Component, Node } from 'cc';
import { BasePopup } from 'common/base/BasePopup';
import { SceneManager } from 'common/base/SceneManager';
import { AccountDataManager } from 'common/data/AccountData/AccountDataManager';
import { kUserInfoData } from 'common/data/UserData/UserInfoData';
import { DialogManager, DialogStyle } from 'common/manager/DialogManager';
import { Utils } from 'framework/utils/Utils';
const { ccclass, property } = _decorator;

@ccclass('userWin')
export class userWin extends BasePopup {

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



    logout(){
        DialogManager.reset().setStyle(DialogStyle.TWO_BUTTON).setCloseBtnShow(true).setOKCallBack(()=>{
            AccountDataManager.logout();
            SceneManager.toMain();
        }).setMessage('您確定要退出嗎？').showAlert()
        return
    }

    onBtn_click(event: any, data: string) {
        let name = event.target.name;

        switch (name) {
            case 'btn_back':
                this.hidden();
                break;
            case 'n_exit':
                this.logout();
                break;
                
            default:
                break;
        }
    }
}



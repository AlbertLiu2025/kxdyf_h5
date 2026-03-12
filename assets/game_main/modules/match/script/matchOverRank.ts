import { Label } from 'cc';
import { RichText } from 'cc';
import { _decorator, Component, Node } from 'cc';
import { BasePopup } from 'common/base/BasePopup';
import { SceneManager } from 'common/base/SceneManager';
import { kUserInfoData } from 'common/data/UserData/UserInfoData';
import { IMatchDingJuMatchOverReward } from '../../../match/script/data/matchConst';
import { matchData } from '../../../match/script/data/matchData';
import { instantiate } from 'cc';
import { Sprite } from 'cc';
import { IPropItem } from 'common/data/config/PropConfig';
import { Utils } from 'framework/utils/Utils';
import { g_PropList } from 'modules/hall/prop/src/PropList';
import { UITransform } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('matchOverRank')
export class matchOverRank extends BasePopup {

    @property(Label)
    lbl_matchName:Label = null;

    @property(Node)
    n_tipsView:Node = null;

    @property(Node)
    n_playerInfo:Node = null;

    @property(Node)
    lbl_rank:Node = null;

    @property(RichText)
    rich_rank:RichText = null;

    @property(Node)
    lbl_Tips:Node = null;

    @property(Node)
    n_item_prop:Node = null;

    @property(Node)
    n_reward:Node = null;

    @property(Node)
    n_rewardView:Node = null;

    @property(Node)
    n_rewardContent:Node = null;

    @property(Node)
    bthShare:Node = null;

    start() {



    }

    show(arg?: IMatchDingJuMatchOverReward): void {
        super.show(arg);
        console.log("IMatchDingJuMatchOverRewardarg:",arg)

        let name = kUserInfoData.getNickname();
        let headIcon = kUserInfoData.getAvatar_m();
        let matchName = '';

        let head = this.n_playerInfo.getChildByPath('Mask/head').getComponent(Sprite);
        Utils.loadHeadUrl(head, headIcon || "");
        this.n_playerInfo.getChildByName('lbl_name').getComponent(Label).string = name;
      
        let matchId = matchData.getInstance().getMatchId();
        let djData :any = matchData.getInstance().getMathInfoById(matchId);
        matchName = djData.sname || djData.name || '此次比賽'

        this.lbl_matchName.string = matchName;
        
        if(arg.rewardInfo && arg.rewardInfo.length > 0){
            //大于10000的道具为php私信发奖，加个领取提示
            let has = arg.rewardInfo.find(item => item.new_type && item.new_type >= 10000);
            let isShowMailTips = !!has;
            if(isShowMailTips){
                this.lbl_Tips.getComponent(Label).string = djData.awardJudgeDesc || "比賽結束後，獎勵將通過私信發放，請及時領取";
            }

            this.rich_rank.string = `<color=#B3EAFF>恭喜您,在<color=#FFF444>${matchName}</c>中獲得第以下獎勵</color>`;
            this.lbl_rank.active = true;
            this.lbl_rank.getComponent(Label).string = arg.myRankPos.toString() + '名';
        }else{
            this.rich_rank.string = `<color=#B3EAFF>您的排名第<color=#FFF444>${arg.myRankPos}</c>名</color>`;
            this.n_tipsView.active = true
        }

        if(arg.unitMatch == 1 && arg.promotion == 1){
            this.lbl_Tips.getComponent(Label).string =  "海選賽已結束，恭喜您獲得正賽參與資格，請及時參與正賽哦！"
            this.lbl_rank.active = true;
            this.lbl_rank.getComponent(Label).string = arg.myRankPos.toString() + '名';
        }

        this._handleOfflineTicket(arg.rewardInfo);

        matchData.releaseInstance();
    }

    //主逻辑奖励
    _handleOfflineTicket(rewardInfo:any){
        if (!rewardInfo) {
            return
        }
        
        this.n_rewardContent.destroyAllChildren();
        let tmpH = Math.floor((rewardInfo.length - 1) / 3)
        let tmpIndex = 0
        for(let i = 0; i <= tmpH; i++){ 
            let tmpParent = instantiate(this.n_reward) 
            tmpParent.destroyAllChildren();
            tmpParent.active = true;
            tmpParent.parent = this.n_rewardContent

            for(let j = 0; j < 3; j++){
                let tmpItem = rewardInfo[tmpIndex]
                if (tmpItem) {
                    let itemNode = instantiate(this.n_item_prop);
                    itemNode.active = true;
                    itemNode.parent = tmpParent;
                    let sp_icon = itemNode.getChildByName('sp_icon').getComponent(Sprite);
                    let lbl_num = itemNode.getChildByName('lbl_num').getComponent(Label);
        
                    kUserInfoData.requestGoodsDetailInfoById(tmpItem.new_type,sp_icon,( propItem:IPropItem )=>{
                        lbl_num.string = propItem.item_name + "*" + tmpItem.new_value;
                    });
                    tmpIndex = tmpIndex + 1
                }
            }
        }
        if (rewardInfo.length > 3) {
            this.n_rewardView.getComponent(UITransform).setContentSize(640, 450)
            this.n_rewardView.getChildByName("view").getComponent(UITransform).setContentSize(640, 450)
            this.bthShare.setPosition(0, -490, 0)
            this.lbl_Tips.setPosition(0, -420, 0)
        }
    }


    onBtn_click(event) {
        let name = event.target.name;

        console.log("onBtn_click__name:", name)

        switch (name) {
            case 'btn_back':
                SceneManager.toHall();
                break;
        
            default:
                break;
        }
    }
}



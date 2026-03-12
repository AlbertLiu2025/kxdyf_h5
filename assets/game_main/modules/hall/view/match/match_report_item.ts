import { Sprite } from 'cc';
import { Label } from 'cc';
import { instantiate } from 'cc';
import { Layout } from 'cc';
import { SpriteFrame } from 'cc';
import { _decorator, Component, Node } from 'cc';
import { IPropItem } from 'common/data/config/PropConfig';
import { kUserInfoData } from 'common/data/UserData/UserInfoData';
import { Utils } from 'framework/utils/Utils';
const { ccclass, property } = _decorator;

@ccclass('match_report_item')
export class match_report_item extends Component {

    @property(SpriteFrame)
    sp_rank: SpriteFrame[] = [];

    @property(Label)
    lbl_rank: Label = null;

    @property(Node)
    n_rank: Node = null;

    @property(Node)
    n_heads: Node[] = [];

    @property(Label)
    lbl_peple_num: Label = null;

    @property(Node)
    lyt_reward: Node = null;

    @property(Node)
    item_lyt_reward: Node = null;

    @property(Label)
    lbl_score: Label = null;

    start() {

    }

    init(index: number, data: any) {
        data = data || {};

        console.log('match_reward_item init', index, data);

        if (index < this.sp_rank.length) {
            this.n_rank.getComponent(Sprite).spriteFrame = this.sp_rank[index];
            this.n_rank.active = true;
            this.lbl_rank.node.active = false;
        } else {
            this.lbl_rank.string = "" + index;
            this.n_rank.active = false;
            this.lbl_rank.node.active = true;
        }

        if (data.rankStart && data.rankEnd && data.rankStart !== data.rankEnd) {
            this.lbl_rank.string = data.rankStart + '-' + data.rankEnd;
        }

        if (data.users.length > 1){//如果是多個排名,展示三個頭像
            for(let i = 0 ; i<3; i++){
                this.n_heads[i].active = true;
                Utils.loadHeadUrl(this.n_heads[i].getComponent(Sprite), data.users[i].head);
            }
        }

        // if (data.awards && data.awards[1]){
        //     Utils.loadHeadUrl(this.item_lyt_reward.getChildByName("sp_icon").getComponent(Sprite), data.awards[1].head);
        // }
        data.awards = data.awards || [];
        data.awards.forEach((award: any, index: number) => {
            if (index == 0){
                let item = instantiate(this.item_lyt_reward);
                item.parent = this.lyt_reward;
                item.active = true;
    
                kUserInfoData.requestGoodsDetailInfoById(award.type,item.getChildByName('sp_icon').getComponent(Sprite),( propItem:IPropItem )=>{
                    item.getChildByName('lbl_num').getComponent(Label).string = "×" + award.value;
                });
            }
        })

        this.lyt_reward.getComponent(Layout).updateLayout();

        let count = data.rankEnd - data.rankStart + 1;
        this.lbl_peple_num.string = '共' + count + '位';
    }
}



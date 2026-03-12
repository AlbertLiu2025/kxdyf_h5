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

@ccclass('match_reward_item')
export class match_reward_item extends Component {

    @property(SpriteFrame)
    sp_rank: SpriteFrame[] = [];

    @property(Label)
    lbl_rank: Label = null;

    @property(Node)
    n_rank: Node = null;

    @property(Node)
    n_head: Node = null;

    @property(Label)
    lbl_peple_num: Label = null;

    @property(Node)
    lyt_reward: Node = null;

    @property(Node)
    item_lyt_reward: Node = null;


    start() {

    }

    init(index: number, data: any) {
        data = data || {};

        console.log('match_reward_item init', index, data);

        if (index < this.sp_rank.length) {
            this.n_rank.getComponent(Sprite).spriteFrame = this.sp_rank[index];
        } else {
            this.lbl_rank.string = "" + index;
        }

        if (data.rankStart && data.rankEnd && data.rankStart !== data.rankEnd) {
            this.lbl_rank.string = data.rankStart + '-' + data.rankEnd;
        }

        this.n_head.active = true;
        Utils.loadHeadUrl(this.n_head.getComponent(Sprite), data.head);


        data.awards = data.awards || [];
        data.awards.forEach((award: any, index: number) => {
            let item = instantiate(this.item_lyt_reward);
            item.parent = this.lyt_reward;
            item.active = true;

            kUserInfoData.requestGoodsDetailInfoById(award.type,item.getChildByName('sp_icon').getComponent(Sprite),( propItem:IPropItem )=>{
                item.getChildByName('lbl_num').getComponent(Label).string = propItem.item_name + "*" + award.value;
            });
        })

        this.lyt_reward.getComponent(Layout).updateLayout();




        // this.lbl_peple_num.string = '共' + data.users.length + '位';
    }
}



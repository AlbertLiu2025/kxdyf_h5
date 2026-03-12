import { instantiate } from 'cc';
import { Label } from 'cc';
import { Prefab } from 'cc';
import { Sprite } from 'cc';
import { SpriteFrame } from 'cc';
import { _decorator, Component, Node } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('homeRank')
export class homeRank extends Component {

    @property(SpriteFrame)
    sp_rank: SpriteFrame[] = [];

    @property(Node)
    n_title: Node = null;

    @property(Node)
    n_list: Node = null;

    @property(Prefab)
    n_home_rank_item: Prefab = null;

    start() {

        // this.n_list.destroyAllChildren();
        // for(let i = 0 ; i<10; i++){
        //     let item = instantiate(this.n_home_rank_item);
        //     item.parent = this.n_list;
        //     item.active = true;
        //     this.initItem(i,item ,null);
        // }

    }

    initTitle(data:any){

    }


    initItem(index:number, item:Node, data:any){
        data = data || {};

        let n_rank = item.getChildByName("n_rank");
        let lbl_rank = item.getChildByName("lbl_rank").getComponent(Label);
        if (index < this.sp_rank.length) {
            n_rank.getComponent(Sprite).spriteFrame = this.sp_rank[index];
        } else {
            lbl_rank.string = "" + (index+1);
        }
    }


    onBtn_click(){

    }
}



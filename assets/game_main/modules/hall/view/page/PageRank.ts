import { _decorator, Component, Node } from 'cc';
import { PageBase } from './PageBase';
import { UITransform } from 'cc';
import { instantiate } from 'cc';
import { match_reward_item } from '../match/match_reward_item';
import { ToggleContainer } from 'cc';
import { Toggle } from 'cc';
import { Label } from 'cc';
import { Color } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('PageRank')
export class PageRank extends PageBase {

    @property(Node)
    n_item:Node = null;

    @property(Node)
    n_rank_content:Node = null;

    @property(ToggleContainer)
    tog_container:ToggleContainer = null;

    start() {

    }


    init(args: any): void {
        super.init(args);

        console.log('PageRank init');


        this.scheduleOnce(()=>{
            let uitrans = this.node.getComponent(UITransform)
            console.log('PageRank init00:',uitrans);
        },0.1)


        this.n_rank_content.destroyAllChildren();
        for(let i = 0 ; i<10; i++){

            let item = instantiate(this.n_item);
            item.parent = this.n_rank_content;
            item.active = true;
            item.getComponent(match_reward_item).init(i);

        }
        
    }


    onToggle( event:any ){
        // console.log(event)
        this.tog_container.toggleItems.forEach(( tog:Toggle )=>{
            let lbl = tog.node.getChildByName('Label').getComponent(Label);
            if(event.target._name == tog.target.name){
                lbl.color = new Color(126,220,255,255);
            }else{
                lbl.color = new Color(128,140,184,255);
            }
        })

    }
}



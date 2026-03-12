import { instantiate } from 'cc';
import { _decorator, Component, Node } from 'cc';
import { match_reward_item } from './match_reward_item';
import { SpriteFrame } from 'cc';
import { PopupManager } from 'common/base/PopupManager';
import { BasePopup } from 'common/base/BasePopup';
import { IMatchItemInfo } from '../../../../match/script/data/matchConst';
import { kMatchDataInterface } from '../../../../match/script/data/matchDataInterface';
import { Label } from 'cc';
import { Utils } from 'framework/utils/Utils';
import { log } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('match_reward_rank')
export class match_reward_rank extends BasePopup {
    @property(Node)
    n_item:Node = null;

    @property(Node)
    n_rank_content:Node = null;

    @property(Label)
    lbl_name:Label = null;

    @property(Label)
    lbl_time:Label = null;


    private m_data:IMatchItemInfo = null;

    protected onLoad(): void {
        super.onLoad();
        kMatchDataInterface.setObserver(this);
    }

    protected onDestroy(): void {
        kMatchDataInterface.clearObserver(this);
        super.onDestroy();
    }


    start() {
        // for(let i = 0 ; i<10; i++){
        //     let item = instantiate(this.n_item);
        //     item.parent = this.n_rank_content;
        //     item.active = true;
        //     item.getComponent(match_reward_item).init(i,undefined);
        // }
    }

    show(arg?: any): void {
        super.show();
        this.m_data = arg.data;
        // kMatchDataInterface.requestMatchAwardDetail(this.m_data.id,this.m_data.stime)

        this.lbl_name.string = this.m_data.mname;
        this.lbl_time.string = Utils.formatMothDay(this.m_data.firstbegintime * 1000) + this.m_data.loopendtime;;
    }


    
    //获取比赛详情
    public onGetMatchSponsorAwardRecord(data:any){
        // log('...............onGetMatchSponsorAwardRecord',data);
        let info = data.info;

        let list:Array<any> = info.list;

        this.n_rank_content.destroyAllChildren();
        let len = list.length>10?10:list.length;
        for(let i = 0 ; i<len; i++){
            let item = instantiate(this.n_item);
            item.parent = this.n_rank_content;
            item.active = true;
            item.getComponent(match_reward_item).init(i,list[i]);
        }

    }


    onBtn_click(){
        this.hidden();
    }


    
}



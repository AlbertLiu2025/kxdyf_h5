import { instantiate } from 'cc';
import { _decorator, Component, Node } from 'cc';
import { match_report_item } from './match_report_item';
import { Sprite } from 'cc';
import { Layout } from 'cc';
import { SpriteFrame } from 'cc';
import { PopupManager } from 'common/base/PopupManager';
import { BasePopup } from 'common/base/BasePopup';
import { IMatchItemInfo } from '../../../../match/script/data/matchConst';
import { kMatchDataInterface } from '../../../../match/script/data/matchDataInterface';
import { Label } from 'cc';
import { Utils } from 'framework/utils/Utils';
import { IPropItem } from 'common/data/config/PropConfig';
import { log } from 'cc';
import { kUserInfoData } from 'common/data/UserData/UserInfoData';
import { UITransform } from 'cc';
import { Size } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('match_report')
export class match_report extends BasePopup {
    @property(Node)
    n_item:Node = null;

    @property(Node)
    n_rank_content:Node = null;

    @property(Node)
    n_content:Node = null;

    @property(Node)
    n_scrollView:Node = null;

    @property(Label)
    lbl_title:Label = null;//标题,也是比赛名称

    @property(Label)
    lbl_date:Label = null;//比赛日期

    @property(Label)
    lbl_time:Label = null;//比赛时间

    @property(Label)
    lbl_name:Label = null;//在广告页上显示的比赛名称

    @property(Label)
    lbl_time2:Label = null;//在广告页上显示的比赛时间

    @property(Node)
    n_reward_node: Node = null;//广告页上的奖励图

    @property(Node)
    n_ad_img:Node = null;//廣告圖
    
    @property(Label)
    lbl_strat:Label = null;//比赛开始时间

    @property(Label)
    lbl_num:Label = null;//比赛人数

    @property(Label)
    lbl_time3:Label = null;//比赛用时时间

    @property(Label)
    lbl_frist_name:Label = null;//第一名名字

    @property(Label)
    lbl_second_name:Label = null;//第二名名字
    
    @property(Label)
    lbl_third_name:Label = null;//第三名名字

    @property(Label)
    lbl_fourth_name:Label = null;//第四名名字

    @property(Node)
    n_first_head: Node = null;//第一名头像
    @property(Node)
    n_second_head: Node = null;//第二名头像
    @property(Node)
    n_third_head: Node = null;//第三名头像
    @property(Node)
    n_fourth_head: Node = null; //第四名头像

    @property(Node)
    n_first_reward: Node = null;//第一名奖励
    @property(Node)
    n_second_reward: Node = null;//第二名奖励
    @property(Node)
    n_third_reward: Node = null;//第三名奖励
    @property(Node)
    n_fourth_reward: Node = null; //第四名奖励

    @property(Node)
    lyt_first_reward: Node = null;//第一名奖励
    @property(Node)
    lyt_other_reward: Node = null;//其他奖励

    @property(Label)
    n_math_playernum: Label = null; //选手(xx)
    
    @property(Node)
    n_layer_my: Node = null; //排行榜自己的面板

    @property(Node)
    n_btn_more: Node = null; //点击更多

    // @property(Node)
    // n_layer_title3: Node = null; //我的战绩面板1
    // @property(Node)
    // n_layer_title4: Node = null; //我的战绩面板2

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
        log('...............match_report.show',this.m_data);
        kMatchDataInterface.requestMatchAwardDetail(this.m_data.id,this.m_data.stime)

        let name = this.m_data.mname || this.m_data.sname;
        this.lbl_title.string = name;
        this.lbl_name.string = name;
        this.lbl_time.string = Utils.formatMothDay(this.m_data.firstbegintime * 1000) + " " + this.m_data.loopendtime;
        this.lbl_date.string = Utils.formatYearMonthDayByChinese(this.m_data.firstbegintime);
        this.lbl_name.updateRenderData(true);
        let w = this.lbl_name.getComponent(UITransform).width;
        // log('...............match_report.show w',w);
        this.lbl_date.node.setPosition(w+10, -3);
        this.lbl_time2.string = Utils.formatMothDay(this.m_data.firstbegintime * 1000) + " " + this.m_data.loopendtime;
        
        this.lbl_strat.string = Utils.formatMothDay(this.m_data.stime * 1000);
        this.lbl_num.string = ""+this.m_data.applynum;
        this.lbl_time3.string = Utils.formatHourMinute(this.m_data.fixedMatchEndTime - this.m_data.stime);
        this.n_math_playernum.string = "選手("+this.m_data.applynum + ")";
        
        Utils.loadSpriteFromUrl(this.n_reward_node.getComponent(Sprite), this.m_data.rewardUrl);
        Utils.loadSpriteFromUrl(this.n_ad_img.getComponent(Sprite), this.m_data.advicon);
        
        // this.n_layer_title3.active = false;
        // this.n_layer_title4.active = false;
        this.n_btn_more.active = false;
    }
    
    //获取比赛详情
    public onGetMatchSponsorAwardRecord(data:any){
        log('...............match_report.onGetMatchSponsorAwardRecord',data);
        let info = data.info;

        let list:Array<any> = info.list;
        let myMid = kUserInfoData.getUserId();
        // log('...............match_report.onGetMatchSponsorAwardRecord myMid:',myMid);
        let myData = null;
        let firstData = null;
        let secondData = null;
        let thirdData = null;
        let fourthData = null;

        this.n_rank_content.destroyAllChildren();
        let len = list.length>10?10:list.length;
        for(let i = 0 ; i<len; i++){
            let itemData = list[i];
            // log('...............match_report.onGetMatchSponsorAwardRecord users',itemData.users);
            if (itemData && itemData.users && itemData.users[0].uid == myMid) { //如果是自己
                myData = itemData;
            }
            if (itemData.rankStart && itemData.rankStart == 1){
                firstData = itemData;
            }
            else if (itemData.rankStart && itemData.rankStart == 2){
                secondData = itemData;
            }
            else if (itemData.rankStart && itemData.rankStart == 3){
                thirdData = itemData;
            }
            else if (itemData.rankStart && itemData.rankStart == 4){
                fourthData = itemData;
            }else{
                let item = instantiate(this.n_item);
                item.parent = this.n_rank_content;
                item.active = true;
                item.getComponent(match_report_item).init(i,itemData);
            }
        }

        if (myData != null){//有自己的数据才显示自己
            this.n_layer_my.active = true;

        }else{
            this.n_layer_my.active = false;
        }
        if (firstData != null){
            this.n_first_reward.destroyAllChildren();
            this.lbl_frist_name.string = firstData.users[0].nick;
            Utils.loadHeadUrl(this.n_first_head.getComponent(Sprite), firstData.users[0].head);
            
            firstData.awards = firstData.awards || [];
            firstData.awards.forEach((award: any, index: number) => {
                if (index == 0){
                    let item = instantiate(this.lyt_first_reward);
                    item.parent = this.n_first_reward;
                    item.active = true;
    
                    kUserInfoData.requestGoodsDetailInfoById(award.type,item.getChildByName('sp_icon').getComponent(Sprite),( propItem:IPropItem )=>{
                        item.getChildByName('lbl_num').getComponent(Label).string = "×" + award.value;
                    });
                }
            })
            this.n_first_reward.getComponent(Layout).updateLayout();
        }
        if (secondData != null){
            this.n_second_reward.destroyAllChildren();
            this.lbl_second_name.string = secondData.users[0].nick;
            Utils.loadHeadUrl(this.n_second_head.getComponent(Sprite), secondData.users[0].head);
            
            secondData.awards = secondData.awards || [];
            secondData.awards.forEach((award: any, index: number) => {
                if (index == 0){
                    let item = instantiate(this.lyt_other_reward);
                    item.parent = this.n_second_reward;
                    item.active = true;
    
                    kUserInfoData.requestGoodsDetailInfoById(award.type,item.getChildByName('sp_icon').getComponent(Sprite),( propItem:IPropItem )=>{
                        item.getChildByName('lbl_num').getComponent(Label).string = "×" + award.value;
                    });
                }
            })
            this.n_second_reward.getComponent(Layout).updateLayout();
        }
        if (thirdData != null){
            this.n_third_reward.destroyAllChildren();
            this.lbl_third_name.string = thirdData.users[0].nick;
            Utils.loadHeadUrl(this.n_third_head.getComponent(Sprite), thirdData.users[0].head);
            
            thirdData.awards = thirdData.awards || [];
            thirdData.awards.forEach((award: any, index: number) => {
                if (index == 0){
                    let item = instantiate(this.lyt_other_reward);
                    item.parent = this.n_third_reward;
                    item.active = true;
    
                    kUserInfoData.requestGoodsDetailInfoById(award.type,item.getChildByName('sp_icon').getComponent(Sprite),( propItem:IPropItem )=>{
                        item.getChildByName('lbl_num').getComponent(Label).string = "×" + award.value;
                    });
                }
            })
            this.n_third_reward.getComponent(Layout).updateLayout();
        }
        if (fourthData != null){
            this.n_fourth_reward.destroyAllChildren();
            this.lbl_fourth_name.string = fourthData.users[0].nick;
            Utils.loadHeadUrl(this.n_fourth_head.getComponent(Sprite), fourthData.users[0].head);
            
            fourthData.awards = fourthData.awards || [];
            fourthData.awards.forEach((award: any, index: number) => {
                if (index == 0){
                    let item = instantiate(this.lyt_other_reward);
                    item.parent = this.n_fourth_reward;
                    item.active = true;
    
                    kUserInfoData.requestGoodsDetailInfoById(award.type,item.getChildByName('sp_icon').getComponent(Sprite),( propItem:IPropItem )=>{
                        item.getChildByName('lbl_num').getComponent(Label).string = "×" + award.value;
                    });
                }
            })
            this.n_fourth_reward.getComponent(Layout).updateLayout();
        }
    }

    //点击返回
    onBtn_click(){
        this.hidden();
    }

    //点击分享
    onBtn_share(){
        // this.hidden();
    }
    
    //点击更多
    onBtn_more(){
        // this.hidden();
    }
}



/**
 * 
 * @FileName: matchInfoPannel.ts
 * @ClassName: MatchInfoPannel
 * @Author: xuye180
 * @CreateDate: Wed Aug 07 2024 09:48:37 GMT+0800 (中国标准时间)
 * @FilePath: <%URL%>
 * @Description: 
 * 
 */

import { Label } from 'cc';
import { Color } from 'cc';
import { _decorator, Component, Node } from 'cc';
import { BasePopup } from 'common/base/BasePopup';
import { kUserInfoData } from 'common/data/UserData/UserInfoData';
import { matchData } from '../../../match/script/data/matchData';
import { kSocketManager } from 'framework/net/socket/SocketManager';
import { MatchSocketCmd } from '../../../match/script/data/matchSocketCmd';
import { kMatchDataInterface } from '../../../match/script/data/matchDataInterface';
import { IHeadList, IMatchDetail, IRankDetail, IRankDetailItem, IRoundListInfo } from '../../../match/script/data/matchConst';
import { instantiate } from 'cc';
import { Sprite } from 'cc';
import { Utils } from 'framework/utils/Utils';
import { RichText } from 'cc';
const { ccclass, property } = _decorator;

enum ETOGGLE_TYPE {
    RANK,
    STEP,
    RULE
}

@ccclass('matchInfoPannel')
export class matchInfoPannel extends BasePopup {

    @property(Node)
    n_rank: Node = null;

    @property(Node)
    n_step: Node = null;

    @property(Node)
    n_rule: Node = null;

    @property(Node)
    n_sc_content: Node = null;

    @property(Node)
    n_rank_item: Node = null;

    @property(Node)
    n_step_item: Node = null;

    @property(Node)
    n_step_content: Node = null;

    @property(Node)
    n_toggle_parent: Node = null;

    protected onLoad(): void {
        super.onLoad();
        kMatchDataInterface.setObserver(this);
    }

    protected onDestroy(): void {
        super.onDestroy();
        kMatchDataInterface.clearObserver(this);
    }


    show(arg?: any): void {
        super.show(arg);
        this.chooseToggle(ETOGGLE_TYPE.RANK);
        let match_detail = matchData.getInstance().getMatchDetailData();
        if(!match_detail){
            let matchId = matchData.getInstance().getMatchId();
            kMatchDataInterface.requestMatchDetail(matchId);
            return;
        }else{
            this.initDetail();
        }
    }

    showPlayerRankLists(){
        this.chooseToggle(ETOGGLE_TYPE.RANK);
    }

    chooseToggle(type: ETOGGLE_TYPE) {

        for (let i = 0; i < 3; i++) {
            let n_toggle = this.n_toggle_parent.getChildByName("toggleBtn_" + i);
            let lbl_text = n_toggle.getChildByName('lbl_text').getComponent(Label);
            let n_choose = n_toggle.getChildByName('choose');

            n_choose.active = i == type;
            lbl_text.color = i == type ? new Color(126, 220, 255, 255) : new Color(128, 140, 184, 255);
        }

        this.showPage(type);
    }

    showPage(type: ETOGGLE_TYPE) {
        this.n_rank.active = type == ETOGGLE_TYPE.RANK;
        this.n_step.active = type == ETOGGLE_TYPE.STEP;
        this.n_rule.active = type == ETOGGLE_TYPE.RULE;


        if(type == ETOGGLE_TYPE.RANK){
            this.requesMatchRankInfo();
        }
        
    }

    private requesMatchRankInfo() {
        let userId = kUserInfoData.getUserId();
        let matchId = matchData.getInstance().getMatchId();
        kSocketManager.sendMsg(MatchSocketCmd.MATCH_RANK_DETAIL_REQUEST,{userId:userId,matchId:matchId,curPage:1})
    }

    public initDetail() {
        let match_detail:IMatchDetail = matchData.getInstance().getMatchDetailData();

        let n_reward_top = this.n_rank.getChildByName('n_reward_top');
        let jiangquan = n_reward_top.getChildByPath('lyt_reward/jiangquan').getComponent(Sprite);
        let lbl_num = n_reward_top.getChildByPath('lyt_reward/lbl_num').getComponent(Label);
        Utils.loadSpriteFromUrl(jiangquan,match_detail.poolAwardImg);
        lbl_num.string = '$' + Utils.formatNumber(match_detail.poolTotal);

        let rich_quan = n_reward_top.getChildByName('rich_quan').getComponent(RichText);
        rich_quan.string = `<color=#808cb8>獎圈:</color><color=#ffffff>${match_detail.awardcount}</color>`;

        this.initReward();

        //赛制
        let lbl_rule = this.n_rule.getChildByName('lbl_rule').getComponent(Label);
        lbl_rule.string = match_detail.desc;


        this.n_step_content.destroyAllChildren();

        let cfg = matchData.getInstance().getProcessConfig();
        let roundList: IRoundListInfo[] = cfg.stageList[0].roundList;

        let dingjuInfo = matchData.getInstance().getDingJuInfo();
        let rNum = dingjuInfo.roundNum;

        roundList.forEach((data: IRoundListInfo, index: number) => {
            let item = instantiate(this.n_step_item);
            item.parent = this.n_step_content;
            item.active = true;
            item.name = 'item' + index;

            let lbl_desc = item.getChildByName('lbl_desc').getComponent(Label);
            let lbl_status = item.getChildByName('lbl_status').getComponent(Label);

            lbl_desc.string = data.roundName + ' ' + data.roundDesc; 

            let str_status = '';
            if(data.roundCount < rNum) str_status = '已結束';
            else if(data.roundCount == rNum) str_status = '進行中';
            else if(data.roundCount == rNum+1) str_status = '下一階段';
            else str_status = '未開啓';

            lbl_status.string = str_status;
        });


        //奖圈人数
        let lbl_num1 = this.n_step.getChildByPath('n_reward_top/lyt_reward/lbl_num').getComponent(Label);
        let rich_quan1 = this.n_step.getChildByPath('n_reward_top/rich_quan').getComponent(RichText);
        rich_quan1.string = `<color=#808cb8>獎圈:</color><color=#ffffff>${match_detail.awardcount}</color>`;
        lbl_num1.string = '' + dingjuInfo.totalPersonNum;


    }

    //主要奖励
    initReward(){
        let match_detail:IMatchDetail = matchData.getInstance().getMatchDetailData();
        if(!match_detail)
            return;

        let item = this.n_sc_content.getChildByName('item2');
        if(!item)
            return

        let icon =  match_detail.icon;

        for(let i =0; i<3;i++){
            let item = this.n_sc_content.getChildByName('item'+i);
            let sp_reward = item.getChildByName('sp_reward').getComponent(Sprite);
            Utils.loadSpriteFromUrl(sp_reward,icon[i+1]);
        }
    }

    // kMatchDataInterface
    public onResponseMatchDetail(data:any){
        this.initDetail();
    }

    // kMatchDataInterface
    onResponseRankDetail(data: IRankDetail) {
        this.n_sc_content.destroyAllChildren();

        data.rankDetail.sort((a:IRankDetailItem,b:IRankDetailItem) => {
            return a.rank - b.rank;
        })

        //请求头像信息
        let idList:number[] = [];
        data.rankDetail.forEach((data:IRankDetailItem,index:number) => {
            idList.push(data.userId)

            let item = instantiate(this.n_rank_item);
            item.parent = this.n_sc_content;
            item.active = true;
            item.name = 'item'+index;

            let lbl_status = item.getChildByName('lbl_status').getComponent(Label);
            let lbl_rank = item.getChildByName('lbl_rank').getComponent(Label);
            let lbl_score = item.getChildByName('lbl_score').getComponent(Label);
            let lbl_ju    = item.getChildByName('lbl_ju').getComponent(Label);
            let sp_reward = item.getChildByName('sp_reward').getComponent(Sprite);
            let lbl_name  = item.getChildByPath('lyt_player/lbl_name').getComponent(Label);

            lbl_rank.string = data.rank.toString();
            lbl_score.string = `${data.win}分\n(${data.score})`
            lbl_name.string = data.name;

            if(data.isPromotion){
                lbl_status.string = '晉級'       
            }else if(data.userStatus == 0){
                lbl_status.string = '等待中'
            }

            if(data.playcount)
            lbl_ju.string = data.playcount.toString() + '局';
        })

        let lbl_peple = this.n_rank.getChildByPath('n_item_title/lbl_peple').getComponent(Label);
        lbl_peple.string = `選手（${data.rankCount}）`

        this.initReward();

        let count = idList.length;
        if(count>0)
        kSocketManager.sendMsg(MatchSocketCmd.SERVER_CMD_REQUEST_MATCH_PLAYER_INFO,{count:count,idList:idList})
    }

    onNotifytMatchPlayerInfo(data: any) {
        let headList:Array<IHeadList> = data.headList;
        headList.forEach(( data:IHeadList , index:number ) => {
            let item =this.n_sc_content.getChildByName('item'+index);
            if(item){
                let sp_head = item.getChildByPath('lyt_player/Mask/sp_head').getComponent(Sprite);
                Utils.loadHeadUrl(sp_head,data.avatar_m);
            }
        })
    }


    onBtn_click(event: any, data: string) {
        let name = event.target.name;

        switch (name) {
            case 'btn_back':
                this.hidden();
                break;
            case 'toggleBtn_0':
            case 'toggleBtn_1':
            case 'toggleBtn_2':
                name = name.replace('toggleBtn_', "");
                let index = Number(name);
                this.chooseToggle(index);
                break;
            default:
                break;
        }
    }


}

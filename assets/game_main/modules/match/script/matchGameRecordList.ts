/**
 * 
 * @FileName: matchGameRecordList.ts
 * @ClassName: MatchGameRecordList
 * @Author: xuye180
 * @CreateDate: Mon Aug 05 2024 15:37:20 GMT+0800 (中国标准时间)
 * @FilePath: <%URL%>
 * @Description: 
 * 
 */

import { RichText } from 'cc';
import { Label, Color } from 'cc';
import { _decorator, Component, Node } from 'cc';
import { BasePopup } from 'common/base/BasePopup';
import { kMatchDataInterface } from '../../../match/script/data/matchDataInterface';
import { matchData } from '../../../match/script/data/matchData';
import { Sprite } from 'cc';
import { Utils } from 'framework/utils/Utils';
import { instantiate } from 'cc';
import { IMatchDingJuInfo } from '../../../match/script/data/matchConst';
import { kUserInfoData, UserInfoData } from 'common/data/UserData/UserInfoData';
const { ccclass, property } = _decorator;

@ccclass('matchGameRecordList')
export class matchGameRecordList extends BasePopup {

    @property(Node)
    n_content: Node = null;

    @property(Node)
    n_item: Node = null;

    @property(Node)
    n_no_tips: Node = null;

    @property(Node)
    n_top: Node = null;

    @property(RichText)
    lbl_title: RichText = null;

    @property(Node)
    n_gameInfo: Node = null;


    onLoad() {
        super.onLoad();
        kMatchDataInterface.setObserver(this);

    }

    start() {

    }

    show(arg?: any): void {
        super.show(arg);
        let matchId = matchData.getInstance().getMatchId();
        kMatchDataInterface.requestGameRecrodList(matchId);
    }


    onRequestGameRecrodList(data: any) {
        console.log("---sssonRequestGameRecrodList:", data);

        let matchInfo = matchData.getInstance().getMathInfoById(data.matchId)
        let matchName = '福利赛'
        if (matchInfo) {
            matchName = matchInfo.sname || matchInfo.name
        }
        this.lbl_title.string = matchName

        let dingjuInfo :IMatchDingJuInfo = matchData.getInstance().getDingJuInfo();
        let info = data.recordInfo.matchData;
        this.n_gameInfo.getComponent(RichText).string = `<color=#96AEE4>第<color=#FFF444>${dingjuInfo.roundNum}</c>/${dingjuInfo.roundCount}輪 | 第<color=#FFF444>${info.quan}</c>/${info.quanTotal}圈 | 共<color=#FFF444>${info.quanInning}</c>局</color>`;

        let userInfo = data.recordInfo.userInfo;
        for(let i = 0; i < userInfo.length; i++){
            let player = this.n_top.getChildByName('player' + i);
            let head = player.getChildByPath('Mask/head').getComponent(Sprite);
            Utils.loadHeadUrl(head,userInfo[i].avatar_m || "");

            player.getChildByName('lbl_name').getComponent(Label).string = userInfo[i].nickName;
            let tmpScore = userInfo[i].matchScore || 0
            player.getChildByName('img_score_lose').active = tmpScore <= 0;
            player.getChildByName('img_score_win').active = tmpScore > 0;
            player.getChildByPath('img_score_lose/lbl_score').getComponent(Label).string = tmpScore > 0 ? '+' + tmpScore : tmpScore;
            player.getChildByPath('img_score_win/lbl_score').getComponent(Label).string = tmpScore > 0 ? '+' + tmpScore : tmpScore;

            player.getChildByName('img_self').active = userInfo[i].userId == kUserInfoData.getUserId()
        }

        let recordList = data.recordInfo.recordList;

        let n_parent = this.n_content.getChildByName('n_parent');
        n_parent.removeAllChildren();

        let len = 0
        if(recordList){
            len = recordList.length || 0
            recordList.forEach((item, index) => {
                let n_item = instantiate(this.n_item);
                n_item.active = true;
                n_item.parent = n_parent;
                let lbl_ju = n_item.getChildByPath('n_ju/img_count_bg/lbl_ju').getComponent(Label);
                lbl_ju.string = '第' + (index + 1) +'局';

                let totalScore = [0,0,0,0];

                item.record.forEach((record, index1) => {
                    let tmpColor = new Color(165,246,255,255)
                    if (record.matchScore > 0){
                        tmpColor = new Color(255,255,139,255)
                    }
                    let player = n_item.getChildByName('player' + index1);
                    let lbl_score = player.getChildByName('lbl_score').getComponent(Label);
                    lbl_score.string = record.matchScore.toString();
                    lbl_score.color = tmpColor
                    totalScore[index1] += record.matchScore;
                })
            });
        }

        let allCount = data.recordInfo.matchData.quanInning || 0
        let n_noTips = instantiate(this.n_no_tips);
        n_noTips.parent = n_parent;
        n_noTips.active = len < allCount;
    }

    onDestroy() {
        super.onDestroy();
        kMatchDataInterface.clearObserver(this);
        
    }

    onBtn_click(event) {
        let name = event.target.name;

        console.log("onBtn_click__name:", name)

        switch (name) {
            case 'btn_back':
                this.hidden();
                break;
        
            default:
                break;
        }
    }
}

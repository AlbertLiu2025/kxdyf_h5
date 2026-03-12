import { _decorator, Component, Node } from 'cc';
import { BasePopup } from 'common/base/BasePopup';
import { kUserInfoData } from 'common/data/UserData/UserInfoData';
import { PhpSocketCmd } from 'framework/net/socket/PhpSocketCmd';
import { kSocketManager } from 'framework/net/socket/SocketManager';
import { kMatchDataInterface } from '../../../../match/script/data/matchDataInterface';
import { Label } from 'cc';
import { G_GameInfo } from 'common/config/AppConst';
import { Utils } from 'framework/utils/Utils';
const { ccclass, property } = _decorator;


interface AwardsCateData {
    /** 奖项名称 */
    cate_name: string;
    /** 奖项数量 */
    cate_num: number;
    /** 奖项类型 */
    cate_type: number;
    /** 奖项列表，如果cate_type为3，则包含具体奖项信息 */
    cate_list?: Array<{
      type: number;  // 奖项类型ID
      num: number;   // 该类型奖项的数量
    }>;
  }

interface GameData {
    /** 游戏ID */
    gameid: number;
    /** 游戏总次数 */
    play_total: number;
    /** 获胜次数 */
    beat_total: number;
    /** 获得奖项总数 */
    awards_total: number;
  }


interface Info {
      /** 用户ID */
      mid: number;
      /** 总获奖次数 */
      awards_total: number;
      /** 进入决赛次数，这里使用string是因为原始数据中为"0"字符串 */
      finals_total: string;
      /** 获得冠军次数，同上 */
      champion_total: string;
      /** 获得亚军次数，同上 */
      second_place_total: string;
      /** 获得季军次数，同上 */
      third_place_total: string;
      /** 总游戏次数 */
      games_total: number;
      /** 各游戏获得奖项次数 */
      games_awards: {
        [key: number]: number;
      };
      /** 各奖项获得的总数量 */
      awards_data: {
        [key: number]: number;
      };
      /** 排名数据 */
      rank_data: string;
      /** 奖项类别数据 */
      awards_cate_data: Array<AwardsCateData>;
      /** 各游戏的详细信息 */
      games_data: Array<GameData>;
      /** 用户最喜欢的比赛 */
      favorite_match: string;
      /** 大师分 */
      masterpoints: number;
      /** 大师等级 */
      masterlevel: number;
      /** 下一级所需大师分 */
      nextlevelpoints: number;

  }
  

@ccclass('recordDetail')
export class recordDetail extends BasePopup {

    @property(Label)
    lbl_firstTimes:Label = null;

    @property(Label)
    lbl_secondTimes:Label = null;

    @property(Label)
    lbl_thirdTimes:Label = null;

    @property(Label)
    lbl_totle_times:Label = null;

    @property(Label)
    lbl_totle_win_times:Label = null;

    @property(Label)
    lbl_totle_win_rate:Label = null;

    @property(Label)
    lbl_reward_gold:Label = null;

    //银币
    @property(Label)
    lbl_reward_money:Label = null;

    //话费
    @property(Label)
    lbl_reward_phone:Label = null;

    @property(Label)
    lbl_reward_gift:Label = null;

    @property(Label)
    lbl_pghmj_total_times:Label = null;

    @property(Label)
    lbl_pghmj_win_times:Label = null;

    @property(Label)
    lbl_pghmj_beat_count:Label = null;

    @property(Label)
    lbl_pghmj_win_rate:Label = null;

    @property(Label)
    lbl_sszmj_total_times:Label = null;

    @property(Label)
    lbl_sszmj_win_times:Label = null;

    @property(Label)
    lbl_sszmj_beat_count:Label = null;

    @property(Label)
    lbl_sszmj_win_rate:Label = null;


    protected onLoad(): void {
        super.onLoad();
        kMatchDataInterface.setObserver(this);
    }

    protected onDestroy(): void {
        super.onDestroy();
        kMatchDataInterface.clearObserver(this);
    }

    onResponseStatisticsData(data: any) {
        let info: Info = data.info;
        this.lbl_firstTimes.string = info.champion_total + "次";
        this.lbl_secondTimes.string = info.second_place_total + "次";
        this.lbl_thirdTimes.string = info.third_place_total + "次";

        this.lbl_totle_times.string = info.games_total.toString();
        this.lbl_totle_win_times.string = info.awards_total.toString();
        this.lbl_totle_win_rate.string = (info.awards_total / info.games_total * 100).toFixed(2) + "%";

        let goldInfo = info.awards_cate_data.find((item:AwardsCateData) => item.cate_type == 1);
        this.lbl_reward_gold.string =  Utils.formatNumber(goldInfo.cate_num);

        let moneyInfo = info.awards_cate_data.find((item:AwardsCateData) => item.cate_type == 0);
        this.lbl_reward_money.string = Utils.formatNumber(moneyInfo.cate_num);

        let giftInfo = info.awards_cate_data.find((item:AwardsCateData) => item.cate_type == 3);
        this.lbl_reward_gift.string = Utils.formatNumber(giftInfo.cate_num);


        let game_data_xgpgh = info.games_data.find(item => item.gameid == G_GameInfo['6601'].gameid);

        if(game_data_xgpgh){
            this.lbl_pghmj_total_times.string = game_data_xgpgh.play_total.toString();
            this.lbl_pghmj_win_times.string = game_data_xgpgh.awards_total.toString();
            this.lbl_pghmj_beat_count.string = game_data_xgpgh.beat_total.toString();
            this.lbl_pghmj_win_rate.string = Math.floor(game_data_xgpgh.awards_total / game_data_xgpgh.play_total*100).toString() + "%";
        }


        let game_data_xgssz = info.games_data.find(item => item.gameid == G_GameInfo['6600'].gameid);
        if(game_data_xgssz){
            this.lbl_sszmj_total_times.string = game_data_xgssz.play_total.toString();
            this.lbl_sszmj_win_times.string = game_data_xgssz.awards_total.toString();
            this.lbl_sszmj_beat_count.string = game_data_xgssz.beat_total.toString();
            this.lbl_sszmj_win_rate.string = Math.floor(game_data_xgpgh.awards_total / game_data_xgpgh.play_total*100).toString() + "%";
        }

    }


    start() {
        kSocketManager.sendMsg(PhpSocketCmd.PHP_MATCH_RECORD_STATISTICS,{mid:kUserInfoData.getUserId()})
    }

    onBtn_click(event: any, data: string) {
        let name = event.target.name;

        switch (name) {
            case 'btn_back':
                this.hidden();
                break;
            case 'toggleBtn_0':
                break
            default:
                break;
        }
    }
}



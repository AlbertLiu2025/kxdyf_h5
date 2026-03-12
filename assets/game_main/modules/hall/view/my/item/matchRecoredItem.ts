import { _decorator, Component, Node } from 'cc';
import { IMatchItemInfo } from '../../../../../match/script/data/matchConst';
import { Label } from 'cc';
import { Utils } from 'framework/utils/Utils';
const { ccclass, property } = _decorator;

interface IChampionAward {
    awardname: string;
    awardicon: string;
    matchid: number;
    matchtype: number;
}

export interface IMatchInfo {
    beattotal: string;
    championawards: IChampionAward;
    eliminate: number;
    entyfee: string;
    extdata: string;
    gameid: string;
    id: string;
    inmatchcount: string;
    matchid: string;
    matchname: string;
    matchtype: number;
    mid: string;
    outtime: number;
    playtime: number;
    rank: string;
    rewards: string;
    sponsorId: number;
}


@ccclass('matchRecoredItem')
export class matchRecoredItem extends Component {
    @property(Label)
    lbl_time: Label = null;

    @property(Label)
    lbl_type: Label = null;

    @property(Label)
    lbl_name: Label = null;

    start() {

    }

    updateData(data: IMatchInfo) {
        this.lbl_time.string = Utils.formatYearMonthDay(data.playtime);
        this.lbl_type.string = data.matchtype == 0 ? "日赛" : data.matchtype == 1 ? "周赛" : "月赛";
        this.lbl_name.string = data.matchname;
    }
}



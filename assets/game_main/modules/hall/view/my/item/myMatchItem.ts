import { _decorator, Component, Node } from 'cc';
import { IMatchItemInfo } from '../../../../../match/script/data/matchConst';
import { Label } from 'cc';
import { Utils } from 'framework/utils/Utils';
const { ccclass, property } = _decorator;

@ccclass('myMatchItem')
export class myMatchItem extends Component {

    @property(Label)
    lbl_name: Label = null;

    @property(Label)
    lbl_time: Label = null;

    @property(Label)
    lbl_player: Label = null;

    @property(Label)
    lbl_startTime: Label = null;

    start() {

    }

    updateData( data:IMatchItemInfo) {
        this.lbl_name.string = data.mname;
        this.lbl_time.string = Utils.formatMothDay(data.firstbegintime * 1000) + data.loopendtime;
        this.lbl_player.string = data.allapplynum + '/' + data.requestnum;

        let now = new Date().getTime() / 1000;
        let juli = Math.floor(data.stime - now);
        if(juli < 0) juli = 0;

        let hour = Math.floor(juli / 3600);
        let minute = Math.floor((juli - hour * 3600) / 60);
        this.lbl_startTime.string = Utils.formatTwoDigits(hour) + ":" + Utils.formatTwoDigits(minute);
    }


    updateTime(){

    }

    
}



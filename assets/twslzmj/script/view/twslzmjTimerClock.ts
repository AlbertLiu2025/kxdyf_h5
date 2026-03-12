import { _decorator, Button, Label, Node,Component,Animation } from 'cc';
import { ETIMEOUT_TYPE } from '../config/twslzmjConst';
import { twslzmjGameData } from '../data/twslzmjGameData';
import { EventDispatcher } from 'framework/event/EventDispatcher';
import { twslzmjEvent } from '../config/twslzmjEvent';
import { UIOpacity } from 'cc';
import { sign } from 'crypto';
const { ccclass, property } = _decorator;

@ccclass('twslzmjTimerClock')
export class twslzmjTimerClock extends Component {

    @property(Label)
    lbl_timer:Label = null;

    @property(Node)
    arr_node_direct:Node[] = [];

    @property(Node)
    n_bg:Node = null;

    @property(Node)
    n_block:Node = null;

    private m_bankSeat:number =  0;

    private time = 0;

    reset(){
        this.arr_node_direct.forEach((target)=>{
            target.getComponent(UIOpacity).opacity = 0;
            target.getComponent(Animation).stop()
        })
        this.lbl_timer.string = "0";
        this.n_block.active = true;
    }

    initTimerClock(seatId:number){
        this.m_bankSeat = seatId;
        let cid = twslzmjGameData.getInstance().getClientSeatId(seatId);
        let angle = cid*90;
        this.n_bg.angle = angle
    }

    showTimer(seatId:number,type:ETIMEOUT_TYPE){
        let _time = twslzmjGameData.getInstance().findTimeByType(type);
        let cid = twslzmjGameData.getInstance().getClientSeatId(seatId);

        twslzmjGameData.getInstance().setCurOperator(cid);

        if(_time){
            let index = this.getPlayerDirection(this.m_bankSeat,seatId);
            this.showNodeBlink(this.arr_node_direct[index]);
            this.startSchedule(_time);
        }
        this.n_block.active = false;
    }

    getPlayerDirection(dongSeat: number, playerSeat: number): number {
        const relativeSeat = (playerSeat - dongSeat + 4) % 4;
        // console.log("relativeSeat:", relativeSeat, "playerSeat:", playerSeat, "dongSeat:", dongSeat);
        return relativeSeat;
    }


    protected startSchedule( time:number ){
        this.time = time;
        this.unschedule(this.schdeleTime)

        this.schdeleTime();
        this.schedule(this.schdeleTime,1,time)
    }

    protected schdeleTime(){
        this.lbl_timer.string = ""+this.time;
        this.time -= 1;
        if(this.time<0)
            this.unschedule(this.schdeleTime)
    }

    private showNodeBlink( node: Node ){
        if(!node)
        {
            console.log("node is null");
            return
        }
        //先停止所有动画
        this.reset();
        let ani = node.getComponent(Animation);
        ani.play();
    }







}



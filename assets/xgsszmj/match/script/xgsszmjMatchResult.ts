import { _decorator, Component, Node } from 'cc';
import { instantiate } from 'cc';
import { Label } from 'cc';
import { IGameOver, IPlayerInfo } from '../../script/config/xgsszmjProtoInterface';
import { fanTypeConfig } from '../../script/config/xgsszmjConst';
import { BaseLayer } from 'common/base/BaseLayer';
import { xgsszmjGameData } from '../../script/data/xgsszmjGameData';
import { kMatchDataInterface } from '../../../game_main/match/script/data/matchDataInterface';
import { INotifyMatchTime } from '../../../game_main/match/script/data/matchConst';
import xgsszmjComFunc from '../../script/ctrl/xgsszmjComFunc';
import { Widget } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('xgsszmjMatchResult')
export class xgsszmjMatchResult extends BaseLayer {

    @property(Node)
    private n_lytItem: Node = null;

    @property(Label)
    private lbl_total_fan: Label = null;

    private m_data:IGameOver = null;
    private m_bigWin_Info:IPlayerInfo;


    protected onLoad(): void {
        super.onLoad();
        kMatchDataInterface.setObserver(this);
    }

    protected onDestroy(): void {
        super.onDestroy();
        kMatchDataInterface.clearObserver(this);
    }

    private scheduleHide( timeOut:number){
        console.log('倒计时11:',timeOut)
        this.scheduleOnce(()=>{
            this.hidden();
            console.log('倒计时22:')
        },timeOut)
    }

    onNotifyMatchTime(data:INotifyMatchTime){
        this.scheduleHide(data.timeOut);
    }

    onNotifyMatchTime2(data:INotifyMatchTime){
        this.scheduleHide(data.timeOut);
    }

    onResponseDingshiWaitTable(){

        console.log('onResponseDingshiWaitTable---0:')

        this.hidden();
    }


    //找到赢家信息
    findBigWin(){
        this.m_bigWin_Info = null;
        for(let i = 0; i<this.m_data.players.length;i++){
            //找到最大的赢家
            if(this.m_data.players[i].settle.bWin == 1){
                this.m_bigWin_Info = this.m_data.players[i];
                return
            }
        }
    }


    show(arg?: any): void {
        super.show(arg)
        let data:IGameOver = arg.data;
        this.m_data = data;
        this.findBigWin();

        if(!this.m_bigWin_Info){
            console.error('can not find big win player');
            this.hidden();
            return
        }
        
        this.initItem(this.m_bigWin_Info)
    }

    initItem(data:IPlayerInfo){

        let parent = this.node.getChildByPath('content/parent');
        parent.destroyAllChildren();
        this.lbl_total_fan.string = data.settle.fan + "番";
        data.settle.fanInfo.forEach( info => {
            let item = instantiate(this.n_lytItem);
            item.active = true;
            item.getChildByName('lbl_type').getComponent(Label).string = fanTypeConfig[info.type].name;
            item.getChildByName('lbl_fan').getComponent(Label).string = `${info.fan} 番`;
            item.parent = parent;
        })

        let cid = xgsszmjGameData.getInstance().getClientSeatId(data.seatId);
        console.log("cid:",cid);
        let parentNode:Node = this.node.parent.getChildByName("player"+cid);
        this.node.getChildByName('content').position = parentNode.position;
    }


    onBtn_click(event){
        let name = event.target.name;
        console.log("onBtn_click__name:",name)
        switch (name) {
            default:
                break;
        }
        this.hidden();
    }
}



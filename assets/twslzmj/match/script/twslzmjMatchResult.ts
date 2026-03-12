import { _decorator, Component, Node } from 'cc';
import { instantiate } from 'cc';
import { Label } from 'cc';
import { IPlayerInfo, ISettleItem, ISettleMoneyItem, ITotalInfo } from '../../script/config/twslzmjProtoInterface';
import { fanTypeConfig } from '../../script/config/twslzmjConst';
import { BaseLayer } from 'common/base/BaseLayer';
import { twslzmjGameData } from '../../script/data/twslzmjGameData';
import { kMatchDataInterface } from '../../../game_main/match/script/data/matchDataInterface';
import { INotifyMatchTime } from '../../../game_main/match/script/data/matchConst';
import twslzmjComFunc from '../../script/ctrl/twslzmjComFunc';
import { Widget } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('twslzmjMatchResult')
export class twslzmjMatchResult extends BaseLayer {

    @property(Node)
    private n_lytItem: Node = null;

    private m_data:ISettleItem = null;
    private m_bigWin_Info:ITotalInfo;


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
        for(let i = 0; i<this.m_data.settleModel.totalInfo.length;i++){
            //找到最大的赢家
            let info = this.m_data.settleModel.totalInfo[i];
            if(info.bWin == 1){
                this.m_bigWin_Info = info;
                return
            }
        }
    }


    show(arg?: any): void {
        super.show(arg)
        let data:ISettleItem = arg.data;
        this.m_data = data;
        this.findBigWin();

        if(!data.settleModel.moneyItemList.length){
        // if(!this.m_bigWin_Info){
            console.error('没有找到大赢家~~~');
            this.hidden();
            return
        }
        
        this.initItem()
    }

    initItem(){

        let content = this.node.getChildByName('content');
        content.destroyAllChildren();

        let moneyItemList = this.m_data.settleModel.moneyItemList;

        for(let i = 0; i<moneyItemList.length;i++){
            this.createPanel(moneyItemList[i]);
        }
    }

    private createPanel(moneyItemList:ISettleMoneyItem){
        let bigwinSeat = moneyItemList.winSeatId;
        let bigWinInfo = moneyItemList.fanExtendInfo[bigwinSeat-1];

        let _p = this.node.getChildByName('pannel');
        let pannel = instantiate(_p);
        pannel.active = true;
        pannel.parent = this.node;

        let lbl_total_fan = pannel.getChildByPath('BG2/lbl_total_fan').getComponent(Label);
        lbl_total_fan.string = bigWinInfo.totalFan + "番";
        bigWinInfo.fanInfo.forEach( info => {
            let item = instantiate(this.n_lytItem);
            item.active = true;
            item.getChildByName('lbl_type').getComponent(Label).string = info.fanName;
            item.getChildByName('lbl_fan').getComponent(Label).string = `${info.fan} 番`;
            item.parent = pannel;
        })

        let cid = twslzmjGameData.getInstance().getClientSeatId(bigwinSeat);
        let parentNode:Node = this.node.parent.getChildByName("player"+cid);
        console.log("___________cid:",bigwinSeat,cid,parentNode.position.x,parentNode.position.y);
        pannel.position = parentNode.position;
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



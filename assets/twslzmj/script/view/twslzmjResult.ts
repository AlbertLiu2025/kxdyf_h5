import { _decorator, Component, Node } from 'cc';
import { BasePopup } from 'common/base/BasePopup';
import { IHandCard, IHandCards, IHandOpGroup, IPlayerInfo, ISettleFanExtendInfo, ISettleItem, ISettleMoneyItem, ITotalInfo } from '../config/twslzmjProtoInterface';
import { Layout } from 'cc';
import { Prefab } from 'cc';
import { group } from 'console';
import { instantiate } from 'cc';
import { v3 } from 'cc';
import { MyHandCard } from '../card/MyHandCard';
import { Ocard } from '../card/Ocard';
import { kUserInfoData } from 'common/data/UserData/UserInfoData';
import { Label } from 'cc';
import { color } from 'cc';
import { Color } from 'cc';
import { Utils } from 'framework/utils/Utils';
import { Sprite } from 'cc';
import { EtwslzmjOPCODE } from '../config/twslzmjOpcode';
import { UITransform } from 'cc';
import { twslzmjGameData } from '../data/twslzmjGameData';
import twslzmjComFunc from '../ctrl/twslzmjComFunc';
import { fanTypeConfig } from '../config/twslzmjConst';
const { ccclass, property } = _decorator;

@ccclass('twslzmjResult')
export class twslzmjResult extends BasePopup {

    @property(Node)
    private n_lytItem: Node = null;

    @property(Prefab)
    private pre_hand_card: Prefab = null;

    @property(Node)
    private pre_op_card: Node = null;

    @property(Node)
    private pre_hua_card: Node = null;



    private m_data: ISettleItem = null;

    private m_cardsData: IHandCards = null;

    private m_callbackGoOn: Function;
    private m_callbackChange: Function;

    start() {

    }

    reset() {

    }

    show(arg?: any): void {
        super.show(arg)
        this.reset();
        let data: ISettleItem = arg.data;
        this.m_data = data;
        this.m_cardsData = arg.handData;
        this.m_callbackGoOn = arg.callbackGoOn;
        this.m_callbackChange = arg.callbackChange;

        for (let i = 0; i < 4; i++) {
            this.initItem(i, data.settleModel.totalInfo[i], data.settleModel.moneyItemList[0])
        }
    }

    initItem(index: number, data: ITotalInfo, moneyItemList: ISettleMoneyItem) {
        let item = this.n_lytItem.getChildByName('n_Item' + index);
        let itembg = item.getChildByName("itembg");
        let itembgself = item.getChildByName("itembgself");
        let lblName = item.getChildByName("lblName");
        let imgmy = item.getChildByName("imgmy");
        let itemzm = item.getChildByName("itemzm");
        let fangpao = item.getChildByName("fangpao");
        let shihu = item.getChildByName("shihu");
        let qiangganghu = item.getChildByName("qiangganghu");
        let pochan = item.getChildByName("pochan");
        let lbl_num = item.getChildByName("lbl_num");
        let spHeadFrame = item.getChildByName("headIcon").getChildByName("spHeadFrame");

        let lbl_totalFan = item.getChildByName("lbl_totalFan");
        let lbl_detailFan = item.getChildByName("lbl_detailFan");

        let extfanInfo: ISettleFanExtendInfo =  null;

        //流局的时候可能没有扩展信息
        if(moneyItemList && moneyItemList.fanExtendInfo){
            extfanInfo = moneyItemList.fanExtendInfo[index];
        }

        if(extfanInfo){
            if (data.bWin && data.bWin > 0) {
                lbl_totalFan.getComponent(Label).string = '共' + (extfanInfo.totalFan || 0) + "台";
                let strFan = '';
                extfanInfo.fanInfo.forEach(info => {
                    strFan += `${info.fanName} ${info.fan} 番     `
                })
                lbl_detailFan.getComponent(Label).string = strFan;
    
            } else {
                lbl_totalFan.getComponent(Label).string = '输' + (extfanInfo.totalFan || 0) + "台";
            }
        }

        let myUserid = kUserInfoData.getUserId();
        itembg.active = data.userId != myUserid;
        itembgself.active = data.userId == myUserid;
        imgmy.active = data.userId == myUserid;

        // shihu.active = data.settle.bWin == 1 && this.m_data.endType == 1;//结束类型(黄:0,放炮:1,自摸:2,抢杠:3)
        // itemzm.active = data.settle.bWin == 1 && this.m_data.endType == 2;
        // qiangganghu.active = data.settle.bWin == 1 && this.m_data.endType == 3;
        // fangpao.active = this.m_data.paoSeatId == data.seatId && this.m_data.endType == 1;

        let isWin = data.winMoney > 0
        lbl_num.getComponent(Label).string = isWin ? "+" + data.winMoney : data.winMoney.toString();
        lbl_num.getComponent(Label).color = isWin ? new Color(255, 238, 53) : new Color(130, 130, 110)

        this.initPai(index, item, data);

        //名字和头像
        let userInfo: any = twslzmjGameData.getInstance().getUserInfo(data.userId) || {}
        lblName.getComponent(Label).string = userInfo.nickName || "";
        let defaultIcon = Utils.getDefaultHeadUrl(userInfo.sex);
        Utils.loadHeadUrl(spHeadFrame.getComponent(Sprite), userInfo.avatar_s, defaultIcon)


        let money = twslzmjGameData.getInstance().addUserMoney(data.userId, data.winMoney);
        // pochan.active = money<3000;

    }

    initPai(index: number, item: Node, data: ITotalInfo) {

        let lyt_pai: Node = item.getChildByName("lyt_pai");
        let lyt_hand = lyt_pai.getChildByName("lyt_hand");
        let lyt_opt = lyt_pai.getChildByName("lyt_opt");
        lyt_hand.destroyAllChildren();
        lyt_opt.destroyAllChildren();


        let showCard = (bWin: boolean) => {

            if (!bWin)
                return
            let cards: IHandCard = this.m_cardsData.handCards[index];

            cards.opGroups.forEach((group: IHandOpGroup) => {
                if (group.opCode == EtwslzmjOPCODE.OPE_HUA_GANG)
                    return;

                let paiItem: Node = instantiate(this.pre_op_card);
                paiItem.active = true;

                for (let i = 0; i < group.opCards.length; ++i) {
                    let itemNode = paiItem.getChildByName("my_out_card" + i)
                    let value = group.opCards[i];
                    itemNode.getComponent(Ocard).setCardSprite(value);
                    if (i < 3) {
                        itemNode.getChildByName('sp_down').active = group.opCode == EtwslzmjOPCODE.OPE_AN_GANG;
                        itemNode.getChildByName('sp_up').active = group.opCode != EtwslzmjOPCODE.OPE_AN_GANG;
                        itemNode.getChildByName('value').active = group.opCode != EtwslzmjOPCODE.OPE_AN_GANG;
                    }
                }

                //显示上面的牌
                let midNode = paiItem.getChildByName("my_out_card3")
                midNode.active = group.opCards.length > 3
                paiItem.parent = lyt_opt;
            })


            let isHasHua = cards.opGroups.find(group => group.opCode == EtwslzmjOPCODE.OPE_HUA_GANG);
            let huapaiItem: Node = null;
            if (isHasHua) {
                huapaiItem = instantiate(this.pre_hua_card);
                huapaiItem.active = true;
                //花牌
                cards.opGroups.forEach((group: IHandOpGroup, index: number) => {
                    //展示花牌
                    if (group.opCode !== EtwslzmjOPCODE.OPE_HUA_GANG)
                        return;

                    let itemNode = huapaiItem.getChildByName("my_out_card")
                    let node = instantiate(itemNode)
                    node.active = true;
                    let value = group.opCards[0];
                    node.getComponent(Ocard).setCardSprite(value);
                    node.parent = huapaiItem;
                })


                huapaiItem.parent = lyt_opt;
            }





            //展示手牌
            let handCount = cards.handCards.length;
            let isGrap = twslzmjComFunc.checkIsOperator(handCount, cards.opGroups);

            this.scheduleOnce(() => {
                let parentWidth = lyt_pai.getComponent(UITransform).width;
                let lyt_optWidth = lyt_opt.getComponent(UITransform).width;
                lyt_hand.getComponent(UITransform).width = parentWidth - lyt_optWidth;
                cards.handCards.forEach((card: number, index: number) => {
                    //胡牌玩家加一个间隔
                    if (isGrap && index == handCount - 1) {
                        let node = new Node();
                        node.addComponent(UITransform).width = 10;
                        node.parent = lyt_hand;
                    }
                    let paiItem = instantiate(this.pre_hand_card);
                    paiItem.setWidth(36);
                    paiItem.setHeight(58);
                    paiItem.children.forEach(child => child.scale = v3(0.5, 0.5, 1))
                    let value = card;
                    // console.log("------cccccccccc:0x",(value>>8).toString(16))
                    paiItem.getComponent(MyHandCard).setCardSprite(value);
                    paiItem.parent = lyt_hand;
                })
            })
        }

        //有人胡牌
        showCard(data.bWin && data.bWin > 0);


    }

    onBtn_click(event) {
        let name = event.target.name;

        console.log("onBtn_click__name:", name)

        switch (name) {
            case 'btn_changeTable':
                this.m_callbackChange && this.m_callbackChange();
                break;
            case 'btn_share':
                break;
            case 'btn_goOn':
                this.m_callbackGoOn && this.m_callbackGoOn();
                break;
            case 'btnClose':
                break;
            default:
                break;
        }
        this.hidden();
    }
}



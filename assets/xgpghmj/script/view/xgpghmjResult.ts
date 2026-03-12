import { _decorator, Component, Node } from 'cc';
import { BasePopup } from 'common/base/BasePopup';
import { IChiPengGangGroup, IGameOver, IPlayerInfo } from '../config/xgpghmjProtoInterface';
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
import { EXGPGHMJOPCODE } from '../config/xgpghmjOpcode';
import { UITransform } from 'cc';
import { xgpghmjGameData } from '../data/xgpghmjGameData';
import xgpghmjComFunc from '../ctrl/xgpghmjComFunc';
import { LogicEvent } from 'common/event/LogicEvent';
import { Widget } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('xgpghmjResult')
export class xgpghmjResult extends BasePopup {

    @property(Node)
    private n_lytItem: Node = null;

    @property(Prefab)
    private pre_hand_card:Prefab = null;

    @property(Node)
    private pre_op_card:Node = null;


    private m_data:IGameOver = null;

    private m_callbackGoOn:Function;
    private m_callbackChange:Function;

    initEvents(): void {

        this._eventFuncMap = {}
        this._eventFuncMap[LogicEvent.SIZE_REFRSH_GAME] = [this.refeshSize,this]

    }


    start() {

    }

    reset(){

    }

    refeshSize( args:any ){
        this.initUI(args[0]);
    }


    show(arg?: any): void {
        super.show(arg)
        this.reset();
        let data:IGameOver = arg.data;
        this.m_data = data;
        this.m_callbackGoOn = arg.callbackGoOn;
        this.m_callbackChange = arg.callbackChange;
        let isHorizontal = xgpghmjComFunc.getIsHorizontal();

        this.initUI(isHorizontal);
    }

    initUI(isHorizontal:boolean){

        this.node.getChildByName('content').getComponent(UITransform).width = isHorizontal ? 1020 : 720;
        let cp_path = isHorizontal ? 'n_Item_h' : 'n_Item_v'
        let cp_node = this.node.getChildByName(cp_path)

        this.n_lytItem.children.forEach((child)=>{
            if(child.name.indexOf('n_Item') != -1){
                child.destroy();
            }
        })
        
        for(let i=0;i<4;i++){
            let node = instantiate(cp_node);
            node.active = true;
            node.name = 'n_Item' + i;
            node.parent = this.n_lytItem;
            // this.n_lytItem.insertChild(node,-(i+1));
            node.setSiblingIndex(i);
            console.log("nodenodenode:",i,node.getSiblingIndex());
            this.initItem(node,this.m_data.players[i])
        }

        this.n_lytItem.getChildByName('n_btn').setSiblingIndex(4);
        this.n_lytItem.getChildByName('n_btn').getComponent(Layout).spacingX = isHorizontal ? 150 : 40;
    }

    initItem(item:Node,data:IPlayerInfo){
        // let item = this.n_lytItem.getChildByName('n_Item'+index);
        let itembg = item.getChildByName("itembg");
        let itembgself = item.getChildByName("itembgself");
        let lbl_gangNum = item.getChildByName("lbl_gangNum");
        let lbl_gang = item.getChildByName("lbl_gang");
        let lblName = item.getChildByName("lblName");
        let imgmy = item.getChildByName("imgmy");
        let itemzm = item.getChildByName("itemzm");
        let fangpao = item.getChildByName("fangpao");
        let shihu = item.getChildByName("shihu");
        let qiangganghu = item.getChildByName("qiangganghu");
        let pochan = item.getChildByName("pochan");
        let lbl_num = item.getChildByName("lbl_num");
        let lytjjiangma = item.getChildByName("lytjjiangma");
        let spHeadFrame = item.getChildByName("headIcon").getChildByName("spHeadFrame");

        let myUserid = kUserInfoData.getUserId();
        itembg.active = data.userId != myUserid;
        itembgself.active = data.userId == myUserid;
        imgmy.active = data.userId == myUserid;
        shihu.active = data.settle.bWin == 1 && this.m_data.endType == 1;//结束类型(黄:0,放炮:1,自摸:2,抢杠:3)
        itemzm.active = data.settle.bWin == 1 && this.m_data.endType == 2;
        qiangganghu.active = data.settle.bWin == 1 && this.m_data.endType == 3;
        fangpao.active = this.m_data.paoSeatId == data.seatId && this.m_data.endType == 1;

        let isWin = data.settle.winMoney > 0
        lbl_num.getComponent(Label).string = isWin ? "+"+data.settle.winMoney : data.settle.winMoney.toString();
        lbl_num.getComponent(Label).color =  isWin ?  new Color(255,238,53) : new Color(130,130,110)

        //奖马
        if(data.settle.fanInfo.length){
            let lbl_jiangmaNum = lytjjiangma.getChildByName("lbl_jiangmaNum");
            let lbl_beiNum = lytjjiangma.getChildByName("lbl_beiNum");
            let totalbei = 0;
            let jiangma = 0;
            data.settle.fanInfo.forEach((faninfo)=>{
                totalbei += faninfo.bei;
                if(faninfo.type == 16)
                    jiangma = faninfo.bei;
            })

            lbl_jiangmaNum.getComponent(Label).string = ""+jiangma;
            lbl_beiNum.getComponent(Label).string = ""+totalbei;
            lytjjiangma.active = jiangma > 0;
        }

        


        //显示杠钱
        let gangNum = 0;
        data.settle.moneyItemList.forEach(( settleMoney )=>{
            if(settleMoney.name == 'gangMoney' && settleMoney.totalMoney){
                gangNum += settleMoney.totalMoney;
            }
        })
        lbl_gang.active = !!gangNum;
        lbl_gangNum.active = !!gangNum;
        lbl_gangNum.getComponent(Label).string = ""+gangNum;
        this.initPai(item,data.groups,data.handCards);

        //名字和头像
        let userInfo:any = xgpghmjGameData.getInstance().getPlayerInfo(data.userId) || {}
        lblName.getComponent(Label).string = userInfo.nickName ||"";
        let defaultIcon = Utils.getDefaultHeadUrl(userInfo.sex);
        Utils.loadHeadUrl(spHeadFrame.getComponent(Sprite),userInfo.avatar_s,defaultIcon)

        
        let money = xgpghmjGameData.getInstance().addUserMoney(data.userId,data.settle.winMoney);
        pochan.active = money<3000;
    

        // //查叫
        // if(data.settle && data.outLaizi){
        //     console.error("打出红中:",data.outLaizi,Math.pow(2,data.outLaizi),data.settle.bei)
        // }
    }

    initPai(item:Node,chipenggang:IChiPengGangGroup[],handCards:number[]){

        let lyt_pai:Node = item.getChildByName("lyt_pai");
        let lyt_hand = lyt_pai.getChildByName("lyt_hand");
        let lyt_opt = lyt_pai.getChildByName("lyt_opt");
        lyt_hand.destroyAllChildren();
        lyt_opt.destroyAllChildren();

        chipenggang.forEach(( group:IChiPengGangGroup )=>{
            let paiItem:Node = instantiate(this.pre_op_card);
            paiItem.active = true;

            for(let i = 0; i<group.cards.length; ++i){
                let itemNode = paiItem.getChildByName("my_out_card"+i)
                itemNode.getComponent(Ocard).setCardSprite(group.cards[i]);
                if(i<3){
                    itemNode.getChildByName('sp_down').active = group.opCode == EXGPGHMJOPCODE.OPE_AN_GANG;
                    itemNode.getChildByName('sp_up').active = group.opCode != EXGPGHMJOPCODE.OPE_AN_GANG;
                    itemNode.getChildByName('value').active = group.opCode != EXGPGHMJOPCODE.OPE_AN_GANG;
                }
            }

            //显示上面的牌
            let midNode = paiItem.getChildByName("my_out_card3")
            midNode.active = group.cards.length>3
            paiItem.parent = lyt_opt;
        })

        lyt_opt.getComponent(Layout).updateLayout();

        let handCount = handCards.length;
        let isGrap = xgpghmjComFunc.checkIsOperator(handCount,chipenggang);

        let parentWidth = lyt_pai.getComponent(UITransform).width;
        let lyt_optWidth = lyt_opt.getComponent(UITransform).width;

        lyt_hand.getComponent(UITransform).width = parentWidth - lyt_optWidth ;
        handCards.forEach(( card:number , index:number )=>{
            //胡牌玩家加一个间隔
            if(isGrap && index == handCount - 1){
                let node = new Node();
                node.addComponent(UITransform).width = 10;
                node.parent = lyt_hand;
            }
            let paiItem = instantiate(this.pre_hand_card);
            paiItem.setWidth(36);
            paiItem.setHeight(58);
            paiItem.children.forEach(child => child.scale = v3(0.5,0.5,1))
            paiItem.getComponent(MyHandCard).setCardSprite(card);
            paiItem.parent = lyt_hand;
        })

    }

    onBtn_click(event){
        let name = event.target.name;

        console.log("onBtn_click__name:",name)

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



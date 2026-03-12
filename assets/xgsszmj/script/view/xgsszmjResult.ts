import { _decorator, Component, Node } from 'cc';
import { BasePopup } from 'common/base/BasePopup';
import { IChiPengGangGroup, IGameOver, IPlayerInfo } from '../config/xgsszmjProtoInterface';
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
import { ExgsszmjOPCODE } from '../config/xgsszmjOpcode';
import { UITransform } from 'cc';
import { xgsszmjGameData } from '../data/xgsszmjGameData';
import xgsszmjComFunc from '../ctrl/xgsszmjComFunc';
import { fanTypeConfig } from '../config/xgsszmjConst';
const { ccclass, property } = _decorator;

@ccclass('xgsszmjResult')
export class xgsszmjResult extends BasePopup {

    @property(Node)
    private n_lytItem: Node = null;

    @property(Prefab)
    private pre_hand_card:Prefab = null;

    @property(Node)
    private pre_op_card:Node = null;

    @property(Node)
    private pre_hua_card:Node = null;



    private m_data:IGameOver = null;

    private m_callbackGoOn:Function;
    private m_callbackChange:Function;

    private m_bigWin_Info:IPlayerInfo;


    start() {

    }

    reset(){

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
        this.reset();
        let data:IGameOver = arg.data;
        this.m_data = data;
        this.m_callbackGoOn = arg.callbackGoOn;
        this.m_callbackChange = arg.callbackChange;

        this.findBigWin();
        xgsszmjComFunc.tagLastHua(this.m_data.players);
        
        for(let i=0;i<4;i++){
            this.initItem(i,data.players[i])
        }
    }

    initItem(index:number,data:IPlayerInfo){
        let item = this.n_lytItem.getChildByName('n_Item'+index);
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

        if(this.m_bigWin_Info){
            let lbl_totalFan = item.getChildByName("lbl_totalFan");
            let lbl_detailFan = item.getChildByName("lbl_detailFan");

            if(data.userId == this.m_bigWin_Info.userId){
                lbl_totalFan.getComponent(Label).string = '共' + this.m_bigWin_Info.settle.fan + "番";
                let strFan = '';
                data.settle.fanInfo.forEach( info => {
                    strFan += `${fanTypeConfig[info.type].name}  ${info.fan} 番   `
                })
                lbl_detailFan.getComponent(Label).string = strFan;
            }else{
                lbl_totalFan.getComponent(Label).string = '输' + this.m_bigWin_Info.settle.fan + "番";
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

        let isWin = data.settle.winMoney > 0
        lbl_num.getComponent(Label).string = isWin ? "+"+data.settle.winMoney : data.settle.winMoney.toString();
        lbl_num.getComponent(Label).color =  isWin ?  new Color(255,238,53) : new Color(130,130,110)


        this.initPai(item,data.groups,data.handCards,data);

        //名字和头像
        let userInfo:any = xgsszmjGameData.getInstance().getPlayerInfo(data.userId) || {}
        lblName.getComponent(Label).string = userInfo.nickName ||"";
        let defaultIcon = Utils.getDefaultHeadUrl(userInfo.sex);
        Utils.loadHeadUrl(spHeadFrame.getComponent(Sprite),userInfo.avatar_s,defaultIcon)

        
        let money = xgsszmjGameData.getInstance().addUserMoney(data.userId,data.settle.winMoney);
        // pochan.active = money<3000;
    
    }

    initPai(item:Node,chipenggang:IChiPengGangGroup[],handCards:number[],data:IPlayerInfo){

        let lyt_pai:Node = item.getChildByName("lyt_pai");
        let lyt_hand = lyt_pai.getChildByName("lyt_hand");
        let lyt_opt = lyt_pai.getChildByName("lyt_opt");
        lyt_hand.destroyAllChildren();
        lyt_opt.destroyAllChildren();


        let showCard = ( isShowHua:boolean )=>{
            //吃碰杠
            chipenggang.forEach(( group:IChiPengGangGroup )=>{

                //不展示花牌直接跳过
                if(!isShowHua  && group.opCode == ExgsszmjOPCODE.OPE_SHA_BAO)
                    return

                //展示花牌
                if(group.opCode == ExgsszmjOPCODE.OPE_SHA_BAO){
                    if(group.extern == 'last'){
                        let paiItem:Node = instantiate(this.pre_hua_card);
                        paiItem.active = true;
    
                        for(let i = 0; i<group.cards.length; ++i){
                            let itemNode = paiItem.getChildByName("my_out_card")
                            let node = instantiate(itemNode)
                            node.active = true;
                            node.getComponent(Ocard).setCardSprite(group.cards[i]);
                            node.parent = paiItem;
                        }
                        paiItem.parent = lyt_opt;
                    }
                }else{
                    let paiItem:Node = instantiate(this.pre_op_card);
                    paiItem.active = true;
    
                    for(let i = 0; i<group.cards.length; ++i){
                        let itemNode = paiItem.getChildByName("my_out_card"+i)
                        itemNode.getComponent(Ocard).setCardSprite(group.cards[i]);
                        if(i<3){
                            itemNode.getChildByName('sp_down').active = group.opCode == ExgsszmjOPCODE.OPE_AN_GANG;
                            itemNode.getChildByName('sp_up').active = group.opCode != ExgsszmjOPCODE.OPE_AN_GANG;
                            itemNode.getChildByName('value').active = group.opCode != ExgsszmjOPCODE.OPE_AN_GANG;
                        }
                    }
    
                    //显示上面的牌
                    let midNode = paiItem.getChildByName("my_out_card3")
                    midNode.active = group.cards.length>3
                    paiItem.parent = lyt_opt;
                }
            })


            //展示手牌
            let handCount = handCards.length;
            let isGrap = xgsszmjComFunc.checkIsOperator(handCount,chipenggang);

            this.scheduleOnce(()=>{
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
            })
        }

        //有人胡牌
        if(this.m_data.endType){
            if(data.settle.bWin == 1){
                showCard( true );
            }
        }else{
            showCard( false );
        }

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



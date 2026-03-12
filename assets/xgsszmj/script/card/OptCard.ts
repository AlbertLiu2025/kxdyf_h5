import { Prefab } from 'cc';
import { _decorator, Component, Node } from 'cc';
import { ECARD_DIRECT, EDESK_DIRECT } from '../config/xgsszmjConst';
import { UITransform } from 'cc';
import { instantiate } from 'cc';
import { Ocard } from './Ocard';
import { ExgsszmjOPCODE } from '../config/xgsszmjOpcode';
import xgsszmjComFunc from '../ctrl/xgsszmjComFunc';
import { E_CARD_TYPE } from 'common/base/mahjong/CardBase';
const { ccclass, property } = _decorator;

interface IOptGrou {
    code:number,
    card:number,
    cards:number[],
    node:Node[],
} 

@ccclass('OptCard')
export class OptCard extends Component {

    private cardPrefabUp:Prefab;
    private cardPrefabDown:Prefab;
    private deskDirection:EDESK_DIRECT;

    private intervalX:number = 0;
    private intervalY:number = 0;

    private itemsIntervalX:number = 0;
    private itemsIntervalY:number = 0;

    private nowPosX:number = 0;
    private nowPosY:number = 0;

    private optDataArr:Array<IOptGrou> = [];


    protected onLoad(): void {
        let name = this.node.name;
        name = name.replace("opt","");
        this.deskDirection = Number(name);

        if(this.deskDirection == EDESK_DIRECT.SELF){
            this.itemsIntervalX = 53;
            this.intervalX = 80;
        }else if(this.deskDirection == EDESK_DIRECT.RIGHT){
            this.itemsIntervalY = 25;
            this.intervalY = 50;
        }else if(this.deskDirection == EDESK_DIRECT.TOP){
            this.itemsIntervalX = -33;
            this.intervalX = -50;
        }else if(this.deskDirection == EDESK_DIRECT.LEFT){
            this.itemsIntervalY = -25;
            this.intervalY = -50;
        }

        this.reset();
    }

    reset(){
        this.nowPosX = 0;
        this.nowPosY = 0;
        this.node.destroyAllChildren();
        this.optDataArr = [];
    }

    setCardPrefabUp( prefab:Prefab ){
        this.cardPrefabUp = prefab;
    }

    setCardPrefabDown( prefab:Prefab ){
        this.cardPrefabDown = prefab;
    }

    //用户操作
    onOperation( data:any ){

        let cards:number = data.opCards || data.cards;
        if(!data.opCard)
            data.opCard = cards[0];
        

        if(data.opCode == ExgsszmjOPCODE.OPE_PENG || data.opCode == ExgsszmjOPCODE.OPE_LEFT_CHI || data.opCode == ExgsszmjOPCODE.OPE_RIGHT_CHI || data.opCode == ExgsszmjOPCODE.OPE_MIDDLE_CHI ){
            this.createBottomCard(data,ECARD_DIRECT.UP);
        }else if(data.opCode == ExgsszmjOPCODE.OPE_GANG){
            this.createBottomCard(data,ECARD_DIRECT.UP);
            this.creatTopCard( data.opCard ,ECARD_DIRECT.UP);
        }else if(data.opCode == ExgsszmjOPCODE.OPE_AN_GANG){
            this.createBottomCard(data,ECARD_DIRECT.DWON);
            this.creatTopCard( data.opCard ,ECARD_DIRECT.UP);
        }else if(data.opCode == ExgsszmjOPCODE.OPE_BU_GANG){
            // this.createBottomCard(data,ECARD_DIRECT.UP);
            this.creatTopCard( data.opCard ,ECARD_DIRECT.UP);
        }else{
            console.error("opt_card___data.opCode:",data.opCode)
        }

    }

    //创建opt的牌
    createBottomCard(data:any, typeDirct:ECARD_DIRECT){
        let prefab = typeDirct == ECARD_DIRECT.UP ? this.cardPrefabUp : this.cardPrefabDown;
        let opCards:number[] = data.opCards || data.cards;
        console.log("createBottomCarddata:" , opCards)
        let x = 0;
        let y = 0;
        let tempCardArr:IOptGrou = {
            code:data.opCode,
            card: data.opCard,
            cards: opCards,
            node: []
        };


        let count = 0;
        let createCard = ( value:number )=>{
            let card  = instantiate(prefab);
            card.parent = this.node;
            card.getComponent(Ocard).setCardSprite(value);
            card.getComponent(Ocard).setCardType(E_CARD_TYPE.OPT_CARD);
            this.setCardScale(card);
            x = this.nowPosX + (count*this.itemsIntervalX)
            y = this.nowPosY + (count*this.itemsIntervalY)
            card.setPosition(x,y);
            tempCardArr.node.push(card);
            if(this.deskDirection == EDESK_DIRECT.RIGHT)
                card.setSiblingIndex(-(count+1))
            count++;
        }

        //自家和对家要从后面开始遍历  吃牌的时候就不会反了
        if(this.deskDirection == EDESK_DIRECT.TOP){
            for(let i = 2; i>=0 ; i--){
                createCard(opCards[i])
            }
        }else{
            for(let i = 0; i<3 ; i++){
                createCard(opCards[i])
            }
        }

        this.optDataArr.push(tempCardArr);

        if(this.deskDirection == EDESK_DIRECT.SELF && this.optDataArr.length == 2){
            this.nowPosX = 0;
            this.nowPosY  = -100;
        }else{
            this.nowPosX  = x + this.intervalX;
            this.nowPosY  = y + this.intervalY;
        }






    }

    setCardScale(card:Node){
        const _scale = [1,0.87,0.95,0.87];
        let scale = _scale[this.deskDirection];
        xgsszmjComFunc.setNodeScale(scale,card);
    }

    creatTopCard( value:number,typeDirct:ECARD_DIRECT ){
        let prefab = typeDirct == ECARD_DIRECT.UP ? this.cardPrefabUp : this.cardPrefabDown;
        let optgroup:IOptGrou = this.findOptGroup(value);
        if(!optgroup)
            return
        let node = optgroup.node[1];

        optgroup.node.forEach(( nnn ,idx  )=>{
            // console.log("optgroup.node:",value , idx , nnn.getX() , nnn.getY()  )
        })


        let card  = instantiate(prefab);
        card.parent = this.node;
        card.getComponent(Ocard).setCardSprite(value);
        card.getComponent(Ocard).setCardType(E_CARD_TYPE.OPT_CARD);
        let x = node.position.x;

        const addY = {
            [ECARD_DIRECT.UP] : [15,12,6,12],
            [ECARD_DIRECT.DWON] : [15,12,6,12],
        }

        let  y = node.position.y + addY[typeDirct][this.deskDirection];
        card.setPosition(x,y);
    }

    //找到操作组
    findOptGroup(value:number):IOptGrou{
        for(let i = 0 ; i<this.optDataArr.length;++i){
            if(value == this.optDataArr[i].card && (this.optDataArr[i].code == ExgsszmjOPCODE.OPE_GANG
                || this.optDataArr[i].code == ExgsszmjOPCODE.OPE_AN_GANG || this.optDataArr[i].code == ExgsszmjOPCODE.OPE_PENG))
                return this.optDataArr[i];
        }
        console.error("findOptGrouperror:",value)
        return;
    }

}



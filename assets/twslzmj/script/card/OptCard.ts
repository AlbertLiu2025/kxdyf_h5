import { Prefab } from 'cc';
import { _decorator, Component, Node } from 'cc';
import { ECARD_DIRECT, EDESK_DIRECT } from '../config/twslzmjConst';
import { UITransform } from 'cc';
import { instantiate } from 'cc';
import { Ocard } from './Ocard';
import { EtwslzmjOPCODE } from '../config/twslzmjOpcode';
import { IOperation, IOperationResult } from '../config/twslzmjProtoInterface';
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
            this.itemsIntervalX = -38;
            this.intervalX = -60;
        }else if(this.deskDirection == EDESK_DIRECT.RIGHT){
            this.itemsIntervalY = 34;
            this.intervalY = 60;
        }else if(this.deskDirection == EDESK_DIRECT.TOP){
            this.itemsIntervalX = -38;
            this.intervalX = -60;
        }else if(this.deskDirection == EDESK_DIRECT.LEFT){
            this.itemsIntervalY = -34;
            this.intervalY = -60;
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
    onOperation( data:IOperationResult ){

        let cards:number[] = data.opCards
        if(!data.opCard)
            data.opCard = cards[0];
        

        if(data.opCode == EtwslzmjOPCODE.OPE_PENG || data.opCode == EtwslzmjOPCODE.OPE_LEFT_CHI || data.opCode == EtwslzmjOPCODE.OPE_RIGHT_CHI || data.opCode == EtwslzmjOPCODE.OPE_MIDDLE_CHI ){
            this.createBottomCard(data,ECARD_DIRECT.UP);
        }else if(data.opCode == EtwslzmjOPCODE.OPE_GANG){
            this.createBottomCard(data,ECARD_DIRECT.UP);
            this.creatTopCard( data.opCard ,ECARD_DIRECT.UP);
        }else if(data.opCode == EtwslzmjOPCODE.OPE_AN_GANG){
            this.createBottomCard(data,ECARD_DIRECT.DWON);
            this.creatTopCard( data.opCard ,ECARD_DIRECT.UP);
        }else if(data.opCode == EtwslzmjOPCODE.OPE_BU_GANG){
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
            card.getComponent(Ocard).setCardSprite(value,value);
            x = this.nowPosX + (count*this.itemsIntervalX)
            y = this.nowPosY + (count*this.itemsIntervalY)
            card.setPosition(x,y);
            tempCardArr.node.push(card);
            if(this.deskDirection == EDESK_DIRECT.RIGHT)
                card.setSiblingIndex(-(count+1))
            count++;
        }

        //根据牌值排序
        let newOpCard :number[] = [];
        opCards.forEach((value:number)=>{
            newOpCard.push(value >> 8);
        })
        newOpCard.sort();

        //自家和对家要从后面开始遍历  吃牌的时候就不会反了
        if(this.deskDirection == EDESK_DIRECT.SELF || this.deskDirection == EDESK_DIRECT.TOP){
            for(let i = 2; i>=0 ; i--){
                createCard(newOpCard[i])
            }
        }else{
            for(let i = 0; i<3 ; i++){
                createCard(newOpCard[i])
            }
        }


        this.optDataArr.push(tempCardArr);
        this.nowPosX  = x + this.intervalX;
        this.nowPosY  = y + this.intervalY;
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
        let x = node.position.x;

        const addY = {
            [ECARD_DIRECT.UP] : [6,14,6,14],
            [ECARD_DIRECT.DWON] : [14,14,14,14],
        }

        let  y = node.position.y + addY[typeDirct][this.deskDirection];
        card.setPosition(x,y);
    }

    //找到操作组
    findOptGroup(value:number):IOptGrou{
        for(let i = 0 ; i<this.optDataArr.length;++i){
            if(value == this.optDataArr[i].card && (this.optDataArr[i].code == EtwslzmjOPCODE.OPE_GANG
                || this.optDataArr[i].code == EtwslzmjOPCODE.OPE_AN_GANG || this.optDataArr[i].code == EtwslzmjOPCODE.OPE_BU_GANG))
                return this.optDataArr[i];
        }
        console.error("findOptGrouperror:",value)
        return;
    }

}



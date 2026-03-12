import { Prefab } from 'cc';
import { _decorator, Component, Node } from 'cc';
import { ECARD_DIRECT, EDESK_DIRECT } from '../config/xgpghmjConst';
import { UITransform } from 'cc';
import { instantiate } from 'cc';
import { Ocard } from './Ocard';
import { EXGPGHMJOPCODE } from '../config/xgpghmjOpcode';
const { ccclass, property } = _decorator;

interface IOptGrou {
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
    onOperation( data:any ){

        let cards:number = data.opCards || data.cards;
        if(!data.opCard)
            data.opCard = cards[0];
        

        if(data.opCode == EXGPGHMJOPCODE.OPE_PENG){
            this.createBottomCard(data,ECARD_DIRECT.UP);
        }else if(data.opCode == EXGPGHMJOPCODE.OPE_GANG){
            this.createBottomCard(data,ECARD_DIRECT.UP);
            this.creatTopCard( data.opCard ,ECARD_DIRECT.UP);
        }else if(data.opCode == EXGPGHMJOPCODE.OPE_AN_GANG){
            this.createBottomCard(data,ECARD_DIRECT.DWON);
            this.creatTopCard( data.opCard ,ECARD_DIRECT.UP);
        }else if(data.opCode == EXGPGHMJOPCODE.OPE_BU_GANG){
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
        let x = 0;
        let y = 0;
        let tempCardArr:IOptGrou = {
            card: data.opCard,
            cards: opCards,
            node: []
        };
        for(let i = 0; i<3 ; i++){
            let card  = instantiate(prefab);
            card.parent = this.node;
            card.getComponent(Ocard).setCardSprite(opCards[i]);
            x = this.nowPosX + (i*this.itemsIntervalX)
            y = this.nowPosY + (i*this.itemsIntervalY)
            card.setPosition(x,y);
            tempCardArr.node.push(card);
            if(this.deskDirection == EDESK_DIRECT.RIGHT)
                card.setSiblingIndex(-(i+1))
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
            if(value == this.optDataArr[i].card)
                return this.optDataArr[i];
        }
        console.error("findOptGrouperror:",value)
        return;
    }

}



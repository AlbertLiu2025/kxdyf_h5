import { sp } from 'cc';
import { SpriteFrame } from 'cc';
import { _decorator, Component, Node } from 'cc';
import { ISubDiceInfo } from '../config/twslzmjProtoInterface';
import { Sprite } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('ani_pmz_dice')
export class ani_pmz_dice extends Component {

    @property([SpriteFrame])
    dice_spFram: SpriteFrame[] = [];

    @property(Sprite)
    sp_dice1:Sprite = null;

    @property(Sprite)
    sp_dice2:Sprite = null;

    @property(Sprite)
    sp_dice3:Sprite = null;


    private ske_com:sp.Skeleton = null;
    private _eventCount = 0;

    protected onLoad(): void {
        this.ske_com = this.node.getComponent(sp.Skeleton)
    }

    playAni( data: ISubDiceInfo ,cid:number, endCall:Function){
        if(!data)
            return
        const aniName = ['xia','you','shang','zuo']
        const socketsArr = [
            [
                'root/xia/t7/bone13/bone14/dice7','root/xia/t8/bone15/bone16/dice8','root/xia/t9/bone17/bone18/dice9'
            ],
            [
                'root/you/t1/bone/bone2/dice','root/you/t2/bone3/bone4/dice2','root/you/t3/bone5/bone6/dice3',
            ],
            [
                'root/shang/t10/bone19/bone20/dice10','root/shang/t11/bone21/bone22/dice11','root/shang/t12/bone23/bone24/dice12'
            ],
            [
                'root/zuo/t4/bone7/bone8/dice4','root/zuo/t5/bone9/bone10/dice5','root/zuo/t6/bone11/bone12/dice6'
            ],
        ];

        const spDiceArr = [this.sp_dice1.node,this.sp_dice2.node,this.sp_dice3.node];


        for(let i = 0;  i<socketsArr[cid].length ; i++){
            // 第一个参数传入的是挂点的目标骨骼。第二个参数传入的是挂点的节点
            var socket = new sp.SpineSocket(socketsArr[cid][i], spDiceArr[i].parent); 
            this.ske_com!.sockets.push(socket);
            this.ske_com!.sockets = this.ske_com!.sockets;
            spDiceArr[i].active = false;
        }

        this.sp_dice1.spriteFrame = this.dice_spFram[data.dices[0]-1];
        this.sp_dice2.spriteFrame = this.dice_spFram[data.dices[1]-1];
        this.sp_dice3.spriteFrame = this.dice_spFram[data.dices[2]-1];

        this._eventCount = 0;
        this.ske_com.clearAnimations();
        this.ske_com.setAnimation(0, aniName[cid] , false);
        this.ske_com.setEventListener((x: sp.spine.TrackEntry, ev: sp.spine.Event)=>{
            // console.log("ani_pmz_dicesetEventListener:",ev)
            this._eventCount ++;
            if(this._eventCount == 1){
                this.sp_dice1.node.active = true;
            }else if(this._eventCount == 2){
                this.sp_dice2.node.active = true;
            }else{
                this.sp_dice3.node.active = true;
            }
        })

        this.ske_com.setCompleteListener(()=>{
            this.scheduleOnce(()=>{
                endCall && endCall()
            },1)
        })
    }

}



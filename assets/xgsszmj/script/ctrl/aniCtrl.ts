import { instantiate } from 'cc';
import { _decorator, Component, Node } from 'cc';
import { Utils } from 'framework/utils/Utils';
import { ani_pmz1 } from '../ani/ani_pmz1';
import { IBuHua, IGameOver, IGameStart, IGang, IOperation, IOutCard } from '../config/xgsszmjProtoInterface';
import { xgsszmjGameData } from '../data/xgsszmjGameData';
import { ExgsszmjOPCODE } from '../config/xgsszmjOpcode';
import { ani_pmz_dice } from '../ani/ani_pmz_dice';
import { BaseView } from 'common/base/BaseView';
import { xgsszmjEvent } from '../config/xgsszmjEvent';
import { table_score } from '../item/table_score';
import { big_out_card } from '../ani/big_out_card';
import { ani_pma_zhuang } from '../ani/ani_pma_zhuang';
import { sp } from 'cc';
import { v3 } from 'cc';
import { Vec3 } from 'cc';
import { Widget } from 'cc';
import { PopupManager } from 'common/base/PopupManager';
import { xgsszmjPrefabId, xgsszmjPrefabInfo } from '../config/xgsszmjPrefabConfig';
import xgsszmjComFunc from './xgsszmjComFunc';
import { tween } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('aniCtrl')
export class aniCtrl extends BaseView {
    start() {
        let isHorizontal = xgsszmjComFunc.getIsHorizontal();
        this.refeshSize(isHorizontal);
    }

    refeshSize(isHorizontal: boolean) {
        let player1 = this.node.getChildByName("player1");
        let player3 = this.node.getChildByName("player3");

        player1.getComponent(Widget).right = isHorizontal ? 273 : 123;
        player3.getComponent(Widget).left = isHorizontal ? 273 : 123;
    }
    
    initEvents() {
        this._eventFuncMap = {}
        this._eventFuncMap[xgsszmjEvent.PIAO_GANG] = [this.onShowGangMoney,this];
    }

    playGameStart(data:IGameStart,zhuangNode:Node,callback:Function){
        this.playani_pmz1("start",null,()=>{
            this.showDingZhuang(data,zhuangNode,()=>{
                this.playDice(data,callback)
            });
        });
    }

    //展示出牌的大牌
    showBigOutCard(data:IOutCard){
        //显示之前清除上一个
        for(let i=0; i<4;i++){
            let pnode = this.node.getChildByName("player"+i);
            pnode.children.forEach(( child )=>{
                if(child.name.indexOf('big_out_card') != -1){
                    child.getComponent(big_out_card).fadeOut();
                }
            })
        }
        let cid = xgsszmjGameData.getInstance().getClientSeatId(data.seatId);
        let parentNode = this.node.getChildByName("player"+cid);
        Utils.loadPrefabAsync('xgsszmj',"prefab/ani/big_out_card").then((prfab)=>{
            prfab.addRef();
            let node = instantiate(prfab);
            node.name = 'big_out_card'
            node.parent = parentNode
            let ani = node.getComponent(big_out_card);
            ani.showCard(data);
        })

    }

    //定zhuang动画
    showDingZhuang(data:IGameStart,zhuangNode:Node,callback:Function){
        Utils.loadPrefabAsync('xgsszmj',"prefab/ani/ani_pma_zhuang").then((prfab)=>{
            prfab.addRef();
            let node = instantiate(prfab);
            node.parent = this.node
            let ani = node.getComponent(ani_pma_zhuang);
            ani.playAni(data,zhuangNode,()=>{
                // prfab.decRef();
                callback && callback();
                ani.node.destroy();
            });
        })
    }

    //骰子动画
    private playDice(data:IGameStart,callback:Function){
        let cid = xgsszmjGameData.getInstance().getClientSeatId(data.bankSeatId);
        Utils.loadPrefabAsync('xgsszmj',"prefab/ani/ani_pmz_dice").then((prfab)=>{
            prfab.addRef();
            let node = instantiate(prfab);
            node.parent = this.node
            let ani = node.getComponent(ani_pmz_dice);
            ani.playAni(data,cid,()=>{
                // prfab.decRef();
                callback && callback();
                ani.node.destroy();
            });
        })
    }

    playonOperation(data:IOperation){
        let cid = xgsszmjGameData.getInstance().getClientSeatId(data.seatId);
        let parentNode = this.node.getChildByName("player"+cid);
        
        let aniName = '';
        if(data.opCode == ExgsszmjOPCODE.OPE_PENG){
            aniName = 'peng'
        }else if(data.opCode == ExgsszmjOPCODE.OPE_GANG || data.opCode == ExgsszmjOPCODE.OPE_AN_GANG || data.opCode == ExgsszmjOPCODE.OPE_BU_GANG){
            aniName = 'gang'
        }else if(data.opCode == ExgsszmjOPCODE.OPE_HU || data.opCode == ExgsszmjOPCODE.OPE_GANG_HU){
            aniName = 'hu'
        }else if(data.opCode == ExgsszmjOPCODE.OPE_ZI_MO){
            aniName = 'zimo'
        }
        if(!aniName)
            return
        this.playani_pmz1(aniName,parentNode);
    }

    public playBuhuaAni( data:IBuHua  ){
        let cid = xgsszmjGameData.getInstance().getClientSeatId(data.seatId);
        let parentNode = this.node.getChildByName("player"+cid);
        this.playani_buhua(parentNode);
    }

    //临时补花动画
    public playani_buhua(parent?:Node,callback?:Function){
        Utils.loadPrefabAsync('xgsszmj',"prefab/ani/ani_buhua").then((prfab)=>{
            prfab.addRef();
            let node = instantiate(prfab);
            node.parent = parent || this.node;
            node.scale = v3(0.5,0.5,1);
            let scale = v3(1,1,1);
            tween(node)
            .to(0.2, { scale: scale }, { easing: 'linear' })
            .delay(0.7)
            .call(()=>{
                callback && callback();
                node.destroy();
            })
            .start();
        })
    }
    

    //游戏开始 碰杠胡动画
    public playani_pmz1(aniName:string, parent?:Node,callback?:Function){
        Utils.loadPrefabAsync('xgsszmj',"prefab/ani/ani_pmz1").then((prfab)=>{
            prfab.addRef();
            let node = instantiate(prfab);
            node.parent = parent || this.node
            let ani = node.getComponent(ani_pmz1);
            ani.playAni(aniName,()=>{
                callback && callback();
                // prfab.decRef();
                ani.node.destroy();
            });
        })
    }


    //放炮动画
    public playani_pmz_fangpao(cardSeatId:number , cardNode:Node , callback?:Function){
        //牌的位置有点偏移  需要调整一下
        // let cid = xgsszmjGameData.getInstance().getClientSeatId(cardSeatId);
        // let y = 0;
        // if(cid == 0 || cid == 2){
        //     y += 11;
        // }else{
        //     y += 13;
        // }
        Utils.loadPrefabAsync('xgsszmj',"prefab/ani/ani_pmz_fangpao").then((prfab)=>{
            prfab.addRef();
            let node = instantiate(prfab);
            node.parent = this.node;
            let pos = new Vec3(cardNode.getWorldPosition().x,cardNode.getWorldPosition().y + 12,0)
            node.setWorldPosition(pos);
            let ske_com = node.getComponent(sp.Skeleton);
            ske_com.clearAnimations();
            ske_com.setAnimation(0, 'animation' , false);
            ske_com.setCompleteListener(()=>{
                callback && callback()
                node.destroy();
            })
        })
    }

    private showGangMoney(args:any){
        let data:IGang = args[0];

        console.log("onShowGangMoney:", JSON.stringify(data))
        
        let totalNum = 0;
        for(let v in data.gangMoney){
            let value = Number(data.gangMoney[v])
            totalNum += value;
            data.gangMoney[v] = -value;
        }

        data.gangMoney[Number(data.seatId)-1] = totalNum;
        console.log("onShowGangMoney111:", JSON.stringify(data))

        data.gangMoney.forEach(( value , k )=>{

            if(value != 0){
                let cid = xgsszmjGameData.getInstance().getClientSeatId(Number(k+1));
                console.log("cidcidcid:",cid,k)
                let parentNode = this.node.getChildByName("player"+cid);
                Utils.loadPrefabAsync('xgsszmj',"prefab/ani/table_score").then((prfab)=>{
                    prfab.addRef();
                    let node = instantiate(prfab);
                    node.parent = parentNode
                    let ani = node.getComponent(table_score);
                    ani.showScore(value,()=>{
                        // prfab.decRef();
                        ani.node.destroy();
                    });
                })
            }

        })
    }


    //飘杠分
    private onShowGangMoney( args: any){
        this.scheduleOnce(()=>{
            this.showGangMoney(args);
        },1.5)
    }
    
}



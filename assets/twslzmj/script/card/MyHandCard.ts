import { _decorator, Component, Node } from 'cc';
import { CardBase, E_CARD_TYPE } from 'common/base/mahjong/CardBase';
import { twslzmjEvent } from '../config/twslzmjEvent';
import { Vec3 } from 'cc';
import { v3 } from 'cc';
import { EventTouch } from 'cc';
import { v2 } from 'cc';
import { Vec2 } from 'cc';
import { tween } from 'cc';
import { EventDispatcher } from 'framework/event/EventDispatcher';
import { Camera } from 'cc';
import { find } from 'cc';
import { UITransform } from 'cc';
import { twslzmjDataInterface } from '../data/twslzmjDataInterface';
import { twslzmjGameData } from '../data/twslzmjGameData';
import { IOperationResult, IOpGroup, ITingInfo } from '../config/twslzmjProtoInterface';
import { IOUTCARDINFO } from '../config/twslzmjConst';
import { twslzmjScene } from '../twslzmjScene';
import { EtwslzmjOPCODE } from '../config/twslzmjOpcode';
import { kUserInfoData } from 'common/data/UserData/UserInfoData';
const { ccclass, property } = _decorator;

@ccclass('MyHandCard')
export class MyHandCard extends CardBase {

     //开始点击的位置
    private m_startUIPos:Vec2 = v2(0,0);
    private m_endUIPos:Vec2 = v2(0,0);

    private m_touchTims:number = 0;//点击的状态 1为弹起状态
    private m_isMoving:boolean = false;//是否正在动画中

    private m_camera:Camera = null;//摄像机
    private m_lastTimes :number = 0; //记录上次点击的位置 恢复的时候恢复上一次的位置
    private m_removeFun:Function = null;//回调函数

    private _isting:boolean = false;//是否打出此牌可以听
    private m_tingInfo:ITingInfo = null;//这个牌的听牌信息

    private n_ting_tip:Node = null;//听牌UI标志
    private n_ting_more_tip:Node = null;//听牌UI标志
    private n_mask:Node = null;

    private m_src_Position:Vec3 = v3(0);

    private m_sceneCtrl:twslzmjScene;

    private m_isMask = false;
    set mask( value:boolean){
        console.log("设置mask:",value)
        this.m_isMask = value;
        this.n_mask.active = value;
    }
    
    protected onLoad(): void {
        super.onLoad();

        this.node.on(Node.EventType.TOUCH_START,this.touchStart,this);
        this.node.on(Node.EventType.TOUCH_MOVE,this.touchMove,this);
        this.node.on(Node.EventType.TOUCH_END,this.touchEnd,this);
        this.node.on(Node.EventType.TOUCH_CANCEL,this.touchCancel,this);

        this.m_camera = find("Canvas/Camera").getComponent(Camera);
        this.n_ting_tip = this.node.getChildByName("ting_tip");
        this.n_ting_more_tip = this.node.getChildByName("ting_tip_more");
        this.n_mask = this.node.getChildByName("mask");
        
    }

    setTing(tingInfo: ITingInfo,maxCard:number) { 
        if(!this.isValid){
            console.error("myhandcard is not valid0")
            return
        }
        this._isting = true;
        this.m_tingInfo = tingInfo;
        let isMore = this.getCardValue() == maxCard;
        // console.log("setIsTing:",this)
        this.n_ting_tip.active = !isMore;
        this.n_ting_more_tip.active = isMore;
    }

    getTing(){ return this._isting }

    resetTing(){
        if(this._isting){
            if(!this.isValid){
                console.error("myhandcard is not valid0")
                return
            }
            console.log("ting:",this)
            this._isting = false;
            this.m_tingInfo = null;
            this.n_ting_tip.active = false;
            this.n_ting_more_tip.active = false;
        }
    }


    initEvents() {
        this._eventFuncMap =  Object.create(null);
        this._eventFuncMap[twslzmjEvent.TOUCH_GLOBAL] = [this.moveDown,this];
        this._eventFuncMap[twslzmjEvent.TOUCH_HAND_CARD] = [this.touchHandCard,this];
        this._eventFuncMap[twslzmjEvent.SHOW_HAND_CARD_MASK] = [this.showCardMask,this];
        this._eventFuncMap[twslzmjEvent.CENCEL_HAND_CARD_MASK] = [this.cancelCardMask,this];
    }

    
    initCard( value:number , index?:number ){
        this.updateSrcPosition();
        this.setCardSprite(value);
    }


    protected touchStart(event: EventTouch){
        if(!this.getCanTouch())
            return
        if(this.m_isMoving)
            return
        if(this._isting)
            this.showTingLayer();
        
        // this.m_startPos = this.node.getPosition();
        this.m_startUIPos = event.getUILocation();
        this.m_lastTimes = this.m_touchTims;
        EventDispatcher.dispatch(twslzmjEvent.TOUCH_HAND_CARD,this);

    }

    protected touchMove(event: EventTouch){
        if(!this.getCanTouch())
            return
        //如果不是自己的回合 不能移动
        if(!this.getIsMyRound())
            return

        let location = event.getLocation();
        const wpos = new Vec3()
        const screenPos = new Vec3(location.x, location.y, 0);
        this.m_camera.screenToWorld(screenPos, wpos);
        this.node.setWorldPosition(wpos);
        EventDispatcher.dispatch(twslzmjEvent.OUT_CARD_MASK_SHOW,this);

        // console.log("touchMove:",uiPos);

    }

    protected touchEnd(event: EventTouch){
        if(!this.getCanTouch())
            return
        this.m_endUIPos = event.getUILocation();

        let lenY = this.m_endUIPos.y - this.m_startUIPos.y;
        let lenX = this.m_endUIPos.x - this.m_startUIPos.x;
        // console.log("..................lll:",lenY,this.m_touchTims)
        if(Math.abs(lenY)<=3){//Y绝对值小于3，判断为双击
            this.moveUp();
            if(/**this.getIsMyRound() && **/ this.m_touchTims)
                this.outCard();
            else
                this.moveDown();
        }else{
            if(lenY > 0 && Math.abs(lenX) > 5){
                this.outCard();
            }else{
                this.moveReset();
            }
        }
    }

    protected touchCancel(event: EventTouch){
        if(!this.getCanTouch())
            return
        this.moveReset();
    }

    private moveUp(){
        if(this.m_isMoving)
            return
        if(this.m_touchTims == 0){
            let endPos = v3(this.m_src_Position.x,this.m_src_Position.y+40,0)
            console.log("开始执行上升:",endPos)
            EventDispatcher.dispatch(twslzmjEvent.OUT_CARD_MASK_SHOW,this);
            this.m_isMoving = true;
            tween(this.node)
            .to(0.1,{position:endPos})
            .call(()=>{
                this.m_touchTims++;
                this.m_isMoving = false;
                console.log("上升完成:",this.m_touchTims)
                // this.m_startPos = this.node.getPosition();
                // console.error("恢复...moveUp")
            })
            .start();
        }
    }

    private touchHandCard( args ){
        if(args[0] == this)
            return
        this.moveDown();
    }

    private moveDown(){
        if(this.m_isMoving)
            return
        console.log("moveDownmoveDown:",this.m_touchTims)
        if(this.m_touchTims == 1){
            this.m_isMoving = true;
            // console.log("开始执行下降",this.m_isMoving)
            console.log("开始执行下降:",this.m_src_Position)
            tween(this.node)
            .to(0.1,{position:this.m_src_Position})
            .call(()=>{
                this.m_touchTims = 0;
                this.m_isMoving = false;
                // this.m_startPos = this.node.getPosition();
                // console.error("恢复...moveDown")
                EventDispatcher.dispatch(twslzmjEvent.OUT_CARD_MASK_CANCEL,this);
            })
            .start();
        }
    }
    
    private moveReset(){
        if(!this.getIsMyRound())
            return
        // console.log("moveReset:")
        if(this.m_isMoving)
            return
        let times = Vec2.distance(this.m_startUIPos,this.m_endUIPos) / 5000;
        let upPos = v3(this.m_src_Position.x,this.m_src_Position.y+40,0);
        let endPos = this.m_touchTims == 0 ? this.m_src_Position :  upPos;
        tween(this.node)
        .to(times,{position:endPos})
        .call(()=>{
            this.m_touchTims = this.m_lastTimes;
            // console.error("恢复...moveReset")
            this.m_isMoving = false;
            if(this.m_touchTims == 0)
                EventDispatcher.dispatch(twslzmjEvent.OUT_CARD_MASK_CANCEL,this);
            
        })
        .start();
    }


    public outCard(){
        // if(true){
        //     let value = this.getCardValue();
        //     this.m_removeFun(value,true,true);
        //     return
        // }
        
        if(!this.getIsMyRound())
            return

        let value = this.getCardValue();

        let param:IOperationResult = {
            opCards: [value],
            opCard : value,
            opCode : EtwslzmjOPCODE.OPE_OUT_CARD,
            userId : kUserInfoData.getUserId(),
            seatId : twslzmjGameData.getInstance().getMySeat()
        }
        twslzmjDataInterface.getInstance().sendUserOperation(param)
        
        //发给出牌堆去处理出牌动画
        let data :IOUTCARDINFO = {
            cid:0,
            value:value,
            worldPos:this.node.getWorldPosition(),
        }
        EventDispatcher.dispatch(twslzmjEvent.OUT_CARD_INFO,data);
        EventDispatcher.dispatch(twslzmjEvent.OUT_CARD_MASK_CANCEL,this);

        //如果打出了这张牌说明可以听了
        if(this._isting){
            if(!this.m_sceneCtrl)
            this.m_sceneCtrl = find('Canvas/gameLayer').getComponent(twslzmjScene);
            this.m_sceneCtrl.setTingInfo(this.m_tingInfo);
        }
        // this.destroyCard(true);
    }

    // //是否刷新手牌
    // public destroyCard( isFresh:boolean ){
    //     // this.m_removeFun && this.m_removeFun(this.getCardValue(),this.getCardType(),isFresh);
    //     // this.node.destroy();
    // }

    setRmoveCall( callback:Function ){
        this.m_removeFun = callback;
    }

    protected getIsMyRound(){
        let isMyRound = twslzmjGameData.getInstance().getCurOperator() === 0;
        console.log("是否是自己的回合:",twslzmjGameData.getInstance().getCurOperator());
        // isMyRound = true;
        return isMyRound
    }

    protected onDestroy(): void {
        this.node.off(Node.EventType.TOUCH_START,this.touchStart,this);
        this.node.off(Node.EventType.TOUCH_MOVE,this.touchMove,this);
        this.node.off(Node.EventType.TOUCH_END,this.touchEnd,this);
        this.node.off(Node.EventType.TOUCH_CANCEL,this.touchCancel,this);

        // console.log("my_hand_card_onDestroy:",this.getCardValue());
    }

    private showTingLayer(){
        EventDispatcher.dispatch(twslzmjEvent.SHOW_TING_LAYER,this.m_tingInfo);
    }

    getCanTouch(){
        return (this.getCardType() == E_CARD_TYPE.HAND_CARD || this.getCardType() == E_CARD_TYPE.HAND_GRAP_CARD)
    }

    updateSrcPosition( pos?:Vec3 ){
        if(pos){
            this.m_src_Position  = new Vec3(pos);
            return
        }
        this.m_src_Position = new Vec3(this.node.position);
    }

    showCardMask(args:any){
        let tingInfo:IOpGroup = args[0];

        let isGrap = args[1];

        let isShowMask = true;

        if(tingInfo){
            for(let i=0;i<tingInfo.cardsList.length;i++){
                let cardValue = tingInfo.cardsList[i].cards[0];
                if(cardValue == this.getCardValue()){
                    isShowMask = false;
                    break;
                }
            }
        }

        if(isGrap){
            isShowMask = this.getCardType() !== E_CARD_TYPE.HAND_GRAP_CARD;
        }


        if(isShowMask){
            this.mask = true;
        }
    }

    cancelCardMask(){
        if(this.m_isMask){
            this.mask = false;
        }
    }

}



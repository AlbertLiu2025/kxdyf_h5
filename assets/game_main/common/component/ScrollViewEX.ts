/**
 * 
 * @FileName: ScrollViewEX.ts
 * @ClassName: ScrollViewEX
 * @Author: cari磊
 * @CreateDate: Sun Mar 03 2024 10:08:40 GMT+0800 (中国标准时间)
 * @FilePath: db://assets/game_main/common/component/ScrollViewEX.ts
 * @Description: 封装scrollView类
 * 1.处理嵌套容器内层逻辑
 * 2.下拉刷新功能
 * 3.关闭触摸事件监听
 */

import { EventTouch, Component,EventHandler } from 'cc';
import { _decorator,ScrollView,NodeEventType, log,Node,Vec2} from 'cc';
import { NestScrollView_Outer } from './NestScrollView_Outer';
const { ccclass, property } = _decorator;

//滚动方向
export enum ScrollViewDirection {
    HORIZONTAL,
    VERTICAL,
    NONE,
}

@ccclass('ScrollViewEX')
export class ScrollViewEX extends ScrollView {

    @property({tooltip: "关闭触摸事件"})
    disableTouch = false;

    //嵌套容器
    @property({tooltip: "是否是内层嵌套容器"})
    isInnerView = false;
    outerScrollView: NestScrollView_Outer = null;
    isSameDirToOuter = false    //是否同向嵌套
    //下拉刷新
    @property({tooltip: "下拉刷新", visible() { return !this.disableTouch }})
    pullRefresh: boolean = false

    @property({tooltip: "下拉时超过此偏移会发送下拉事件", visible() {return this.pullRefresh}}) 
    headerOutOffset: number = 200

    @property({type: EventHandler, tooltip: "下拉刷新函数",visible() {return this.pullRefresh}})
    private handlerPullRefresh =  new EventHandler();


    onEnable() {
        super.onEnable()
        if (this.disableTouch) {
            this.offBaseTouchEvent();
        }else{
            if (this.isInnerView) { //内部容器
                this.node.off(NodeEventType.TOUCH_MOVE, this._onTouchMoved, this, true);
                this.node.on(NodeEventType.TOUCH_MOVE, this.onInnerTouchMoved, this, true);

            }else if (this.pullRefresh) {
                this.node.on(ScrollView.EventType.BOUNCE_TOP, this.onBounceTop, this);
            }
        }
    }

    //关闭基类的触摸事件
    offBaseTouchEvent() {
        this.node.off(NodeEventType.TOUCH_START, this._onTouchBegan, this,true);
        this.node.off(NodeEventType.TOUCH_MOVE, this._onTouchMoved, this, true);
        this.node.off(NodeEventType.TOUCH_END, this._onTouchEnded, this, true);
        this.node.off(NodeEventType.TOUCH_CANCEL, this._onTouchCancelled, this,true);
    }

    onDisable(): void {
        this.offBaseTouchEvent()
        this.node.off(ScrollView.EventType.BOUNCE_TOP, this.onBounceTop, this);
    }



    /**
     * 嵌套,内层容器
     */
    setOuterScrollView(outer) {
        log('-----------setOuterScrollView---------',this.node.name)
        this.outerScrollView = outer;

        //同方向取消回弹
        if ((this.vertical && outer.vertical) || (this.horizontal && outer.horizontal)) {
            this.elastic = false
            this.isSameDirToOuter = true
        }
    }
    
    //内层容器重写_onTouchMoved的方法:同方向才_handleMoveLogic
    private onInnerTouchMoved (event: EventTouch, captureListeners?: Node[]): void {
        if (!this.enabledInHierarchy || !this._content) {
            return;
        }
        if (this._hasNestedViewGroup(event, captureListeners)) {
            return;
        }

        const touch = event.touch!;
        // log('---------------onInnerTouchMoved------',this.outerScrollView?.m_pauseInnerMove)
        if (this.outerScrollView?.isSameToSettings(this)) {
            if (!this.outerScrollView?.m_pauseInnerMove)
                this._handleMoveLogic(touch);
        }

        // Do not prevent touch events in inner nodes
        if (!this.cancelInnerEvents) {
            return;
        }

        const deltaMove = touch.getLocation().subtract(touch.getStartLocation());
        if (deltaMove.length() > 7) {///取消目标节点的点击事件.
            if (!this._touchMoved && event.target !== this.node) {
                // Simulate touch cancel for target node
                const cancelEvent = new EventTouch(event.getTouches(), event.bubbles, NodeEventType.TOUCH_CANCEL);
                cancelEvent.touch = event.touch;
                cancelEvent.simulate = true;
                (event.target as Node).dispatchEvent(cancelEvent);
                this._touchMoved = true;
            }
        }
        this._stopPropagationIfTargetIsMe(event);
    }


    /**
     * 滚动事件模块:
     * 1.下拉刷新
     */

    //下拉刷新模块
    onBounceTop () {
        if (this.getScrollOffset().y + this.headerOutOffset < 0) {
            if(this.handlerPullRefresh) {
                this.handlerPullRefresh.emit(null);
            }
        }
    }

    //是否滑向边界(类似回弹回边界的判断)
    isScrollToBoundary(deltaMove) {
        const offset = this.getScrollOffset()
        const toOffset = new Vec2(offset.x + deltaMove.x,offset.y + deltaMove.y)
        if (this.vertical && deltaMove.y != 0){
            if (deltaMove.y < 0) {//下拉
                return offset.y >  this.getMaxScrollOffset().y && toOffset.y <= this.getMaxScrollOffset().y
            }else {
                return offset.y < 0 && toOffset.y >= 0
            }
        } 
        if (this.horizontal && deltaMove.x != 0){
            if (deltaMove.x < 0) {//左滑
                return offset.x > 0 && toOffset.x <= 0
            }else {
                return offset.x  < -this.getMaxScrollOffset().x && toOffset.x >= -this.getMaxScrollOffset().x 
            }
        }
        return false 
    }


    //是否还有为展示内容(向上滑,下面还有内容)
    isContinueScroll(deltaMove) {
        const offset = this.getScrollOffset()
        if (this.vertical && deltaMove.y != 0){
            return (deltaMove.y < 0 && offset.y > 0) || (deltaMove.y > 0 && offset.y < this.getMaxScrollOffset().y)
        } 

        if (this.horizontal && deltaMove.x != 0){
            return (deltaMove.x < 0 && offset.x > -this.getMaxScrollOffset().x) || (deltaMove.x > 0 && offset.x < 0)
        }
        return true 
    }





   

}
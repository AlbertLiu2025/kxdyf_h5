/**
 * 
 * @FileName: NestScrollView_Outer.ts
 * @ClassName: NestScrollViewOuter
 * @Author: cari磊
 * @CreateDate: Sun Mar 03 2024 10:09:07 GMT+0800 (中国标准时间)
 * @FilePath: db://assets/game_main/common/component/NestScrollView_Outer.ts
 * @Description: 
 * 外层嵌套容器
 */

import { _decorator, ScrollView, Node, Event, EventTouch, NodeEventType, log } from 'cc';
import { ScrollViewDirection, ScrollViewEX } from './ScrollViewEX';
const { ccclass, property } = _decorator;

@ccclass('NestScrollView_Outer')
export class NestScrollView_Outer extends ScrollViewEX {

    @property({tooltip: "内层嵌套scrollView节点",type: [ScrollViewEX]})
    innerScrollViews: ScrollViewEX[] = [];

    @property({ tooltip: "是否是内层嵌套容器", override: true, visible: false })
    isInnerView = false;


    m_PlanDir = null ;              //计划方向, 本次滑动的目的方向。根据刚开始滑动的方向决定 0为不限制方向, 1为横, -1为纵
    m_ScrollingInnerSv = null;      //目标所在容器
    m_pauseInnerMove = false        //暂停内层滚动

    onLoad() {
        this.m_PlanDir = null;
        this.m_ScrollingInnerSv = null;
        this.m_pauseInnerMove = false

        this.innerScrollViews.forEach(inner => {
            inner.setOuterScrollView(this);
        });
    }

    onEnable(): void {
        super.onEnable()
    }

    //是否为子物体
    //注意，这里递归, 如果child藏的太深, 可能影响效率。其实也还好，只是开始滑动时执行一次。
    _isHisChild(child, undeterminedParent) {
        if (child == undeterminedParent) {
            return true;
        }
        if (child.parent != null) {
            if (child.parent == undeterminedParent) {
                return true;
            } else {
                return this._isHisChild(child.parent, undeterminedParent);
            }
        }
        return false;
    }

    //判断Target是否是InnerScrollView的子物体, 如果是，就返回这个InnerScrollView。
    //注意，这里遍历所有InnerScrollView, 如果InnerScrollView数量太多，可能影响效率。其实也还好，只是开始滑动时执行一次。
    _findScrollingInnerSv(target) {
        for (let i = 0; i < this.innerScrollViews.length; i++) {
            let isHisChild = this._isHisChild(target, this.innerScrollViews[i].node);
            if (isHisChild) {
                return this.innerScrollViews[i];
            }
        }
        return null;
    }

    //检查实际与计划方向的一致性
    isContraryToSettings(sv) {
        if (this.m_PlanDir == ScrollViewDirection.NONE) {
            return false;
        }
        if (this.m_PlanDir == ScrollViewDirection.HORIZONTAL && sv.horizontal) {
            return false;
        }
        if (this.m_PlanDir == ScrollViewDirection.VERTICAL && sv.vertical) {
            return false;
        }
        return true;
    }

    isSameToSettings(view) {
        if ((view.horizontal && this.m_PlanDir == ScrollViewDirection.HORIZONTAL) ||
            view.vertical && this.m_PlanDir == ScrollViewDirection.VERTICAL) {
            return true
        }
        return false
    }

    //反方向滑动(同isContraryToSettings区别在于NULL的判断处理)
    private isReverseScroll(view) {
        if ((view.vertical && this.m_PlanDir == ScrollViewDirection.HORIZONTAL) ||
            view.horizontal && this.m_PlanDir == ScrollViewDirection.VERTICAL) {
            return true
        }
        return false
    }






    //#region 重写cc.ScrollView的方法
    _hasNestedViewGroup (event: Event, captureListeners?: Node[]): boolean {
        if (!event || event.eventPhase !== Event.CAPTURING_PHASE) return;
         //不阻止out上onTouch事件执行。
        return false
    }

    //#region 拓展_onTouchBegan的方法 (重置计划方向)
    protected _onTouchBegan (event: EventTouch, captureListeners?: Node[]): void {
        if (!this.enabledInHierarchy || !this._content) {
            return;
        }
        if (this._hasNestedViewGroup(event, captureListeners)) {
            return;
        }

        //重置计划方向
        this.m_PlanDir = null;
        this.m_ScrollingInnerSv = null;
        this.m_pauseInnerMove = false
  
        this._handlePressLogic();
        this._touchMoved = false;
        this._stopPropagationIfTargetIsMe(event);
    }

    /**
     * 外层容器重写_onTouchMoved逻辑
     * 1.确定目标节点所在的子容器
     * 2.如果子容器可滚动,计算当前滚动方向(m_PlanDir)
     * 3.当前滚动方向和自身设定方向相同,则继续滚动
     * 4.如有子容器,不派发event.cancel事件.
     * 
     * 答疑：
     * 一. 为什么在Outer中计算滑动方向？
     *     因为Outer的_onTouchMoved比Inner的早执行, 如果在Inner里做, Outer中就得忽略一帧，体验可能会不好。
     * 二. 为什么确定子容器, 不用captureListeners, 而要用this._findScrollingInnerSv？
     *     因为子ScrollView触发touch事件时,它在目标阶段,captureListeners(捕获列表)中并不包含该节点
     */
    protected _onTouchMoved (event: EventTouch, captureListeners?: Node[]): void {
        if (!this.enabledInHierarchy || !this._content) {
            return;
        }
        if (this._hasNestedViewGroup(event, captureListeners)) {
            return;
        }

        const touch = event.touch!;
        const deltaMove = touch.getLocation().subtract(touch.getStartLocation());

        //步骤1.2
        if (this.m_PlanDir == null && deltaMove.length() > 7) {
            this.m_ScrollingInnerSv = this._findScrollingInnerSv(event.target);//递归找到目标节点所在的内层容器
            if (this.m_ScrollingInnerSv != null) {
                let contentSize = this.m_ScrollingInnerSv.content.getContentSize();
                let scrollViewSize = this.m_ScrollingInnerSv.node.getContentSize();
                if ((this.m_ScrollingInnerSv.vertical && (contentSize.height > scrollViewSize.height)) || (this.m_ScrollingInnerSv.horizontal && (contentSize.width > scrollViewSize.width))) {
                    this.m_PlanDir = Math.abs(deltaMove.x) > Math.abs(deltaMove.y) ? ScrollViewDirection.HORIZONTAL : ScrollViewDirection.VERTICAL;
                } else {
                    this.m_PlanDir = ScrollViewDirection.NONE;
                }
            } else {
                this.m_PlanDir = ScrollViewDirection.NONE;
            }
        }
        //步骤3
        if (!this.isContraryToSettings(this)) {
            if (this.m_ScrollingInnerSv?.isSameDirToOuter) {//同向嵌套
                if (!this.m_pauseInnerMove && this.m_ScrollingInnerSv.isContinueScroll(event.getDelta())) {
                    // log('--------内存有冗余')
                }else{
                    if (this.m_pauseInnerMove && this.isScrollToBoundary(event.getDelta())) {
                        this.m_pauseInnerMove = false
                    }else{
                        this.m_pauseInnerMove = true
                        this._handleMoveLogic(touch);
                    }
                }
            }else {
                this._handleMoveLogic(touch);
            }
        }


        // Do not prevent touch events in inner nodes
        if (!this.cancelInnerEvents) {
            return;
        }

        //步骤4
        if (this.m_ScrollingInnerSv == null) {
            if (deltaMove.length() > 7) {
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
    }
}

import { CCBoolean } from 'cc';
import { NodeEventType } from 'cc';
import { _decorator, Component, EventTouch, log, Node } from 'cc';
const { ccclass, property } = _decorator;

interface EventTouchView extends EventTouch {
    sham?: boolean
}
/**
 * 解决scrollView嵌套滑动的问题。
   手动发射一个假事件，让它不会被_hasNestedViewGroup过滤掉
   https://gitee.com/cocos2d-zp/scrollview-nesting
 */
@ccclass
export default class PriorityCapture extends Component {
    private events: EventTouch[] = [];

    @property({ visible:true})
    private isUseCapture = false;//强制捕获

    protected onEnable(): void {
        this.node.on(NodeEventType.TOUCH_START, this.onTouchHandle, this, this.isUseCapture);
        this.node.on(NodeEventType.TOUCH_MOVE, this.onTouchHandle, this, this.isUseCapture);
        this.node.on(NodeEventType.TOUCH_END, this.onTouchHandle, this, this.isUseCapture);
        this.node.on(NodeEventType.TOUCH_CANCEL, this.onTouchHandle, this, this.isUseCapture);
    }

    protected onDisable(): void {
        this.node.off(NodeEventType.TOUCH_START, this.onTouchHandle, this, this.isUseCapture);
        this.node.off(NodeEventType.TOUCH_MOVE, this.onTouchHandle, this, this.isUseCapture);
        this.node.off(NodeEventType.TOUCH_END, this.onTouchHandle, this, this.isUseCapture);
        this.node.off(NodeEventType.TOUCH_CANCEL, this.onTouchHandle, this, this.isUseCapture);
    }

    // 先把真的event先消耗掉,再发射假的，否则真的那个数据会被清空
    private onTouchHandle(event: EventTouchView) {
        if (event.sham || event.simulate || event.target === this.node) return;
        const cancelEvent: EventTouchView = new EventTouch(event.getTouches(), event.bubbles,event.type);
        cancelEvent.type = event.type;
        cancelEvent.touch = event.touch;
        cancelEvent.sham = true;

        this.events.push(cancelEvent);
    }

    update() {
        if (this.events.length === 0) return;
        for (let index = 0; index < this.events.length; index++) {
            this.node.dispatchEvent(this.events[index]);
        }
        this.events.length = 0;
    }
}
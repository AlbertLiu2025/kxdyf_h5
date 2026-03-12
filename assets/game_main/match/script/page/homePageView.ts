import { instantiate } from 'cc';
import { ScrollView } from 'cc';
import { v2 } from 'cc';
import { Vec2 } from 'cc';
import { EventTouch } from 'cc';
import { PageView } from 'cc';
import { _decorator, Component, Node } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('homePageView')
export class homePageView extends Component {

    @property(Node)
    n_page_item: Node = null!;

    @property(ScrollView)
    sc_page: ScrollView = null!;

    //滚动方向
    private m_ScrollDriction:number = 0;


    protected onLoad(): void {
        this.node.on(Node.EventType.TOUCH_START,this.touchStart,this);
        this.node.on(Node.EventType.TOUCH_MOVE,this.touchMove,this);
        this.node.on(Node.EventType.TOUCH_END,this.touchEnd,this);
        this.node.on(Node.EventType.TOUCH_CANCEL,this.touchCancel,this);
    }

    protected onDestroy(): void {
        this.node.off(Node.EventType.TOUCH_START,this.touchStart,this);
        this.node.off(Node.EventType.TOUCH_MOVE,this.touchMove,this);
        this.node.off(Node.EventType.TOUCH_END,this.touchEnd,this);
        this.node.off(Node.EventType.TOUCH_CANCEL,this.touchCancel,this);
    }


    private m_startUIPos:Vec2 = v2(0,0);
    private m_moveUIPos:Vec2 = v2(0,0);
    
    protected touchStart(event: EventTouch){
        this.m_startUIPos = event.getUILocation();
        event.preventSwallow = true;
    }

    protected touchMove(event: EventTouch){
        this.m_moveUIPos = event.getUILocation();
        let deltaX = this.m_moveUIPos.x - this.m_startUIPos.x;
        let deltaY = this.m_moveUIPos.y - this.m_startUIPos.y;

        let absDetaX = Math.abs(deltaX);
        let absDetaY = Math.abs(deltaY);

        if(!this.m_ScrollDriction){
            this.m_ScrollDriction = absDetaX > absDetaY ? 1 : 2;
        }

        //1表示左右滑动  2上下滑动
        if(this.m_ScrollDriction == 1){
            event.preventSwallow = false;
        }
        else if(this.m_ScrollDriction == 2){
            event.preventSwallow = true;
            this.sc_page.horizontal = false;
        }
    }

    protected touchEnd(event: EventTouch){
        event.preventSwallow = true;
        this.resetScroll();
    }

    protected touchCancel(event: EventTouch){
        event.preventSwallow = true;
        this.resetScroll();
    }

    private resetScroll(){
        this.sc_page.horizontal = true;
        this.m_ScrollDriction = 0;
    }

    start() {

        this.sc_page.content.destroyAllChildren();
        for (let i = 0; i < 3; i++) {
            let item = instantiate(this.n_page_item);
            item.active = true;
            item.parent = this.sc_page.content;
            this.initItem(i, item, null);
        }
    }

    initItem(index: number, item: Node,data: any) {

    }
}



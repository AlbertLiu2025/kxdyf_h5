import { _decorator, Component, Node } from 'cc';
import { IEMOJICONSTp } from '../ChatLayer';
import { LogicEvent } from 'common/event/LogicEvent';
import { SocketCmd } from 'framework/net/socket/SocketCmd';
import { EventDispatcher } from 'framework/event/EventDispatcher';
import { kSocketManager } from 'framework/net/socket/SocketManager';
import { kUserInfoData } from 'common/data/UserData/UserInfoData';
import { EventTouch } from 'cc';
import { Sprite } from 'cc';
import { Utils } from 'framework/utils/Utils';
import { v3 } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('faceItem')
export class faceItem extends Component {

    @property(Sprite)
    sp_emoj:Sprite = null;

    private m_data:IEMOJICONSTp = null;

    protected onLoad(): void {
        // this.node.on(Node.EventType.TOUCH_START,this.touchStart,this);
        // this.node.on(Node.EventType.TOUCH_MOVE,this.touchMove,this);
        // this.node.on(Node.EventType.TOUCH_END,this.touchEnd,this);
        // this.node.on(Node.EventType.TOUCH_CANCEL,this.touchCancel,this);
    }

    protected onDestroy(): void {
        // this.node.off(Node.EventType.TOUCH_START,this.touchStart,this);
        // this.node.off(Node.EventType.TOUCH_MOVE,this.touchMove,this);
        // this.node.off(Node.EventType.TOUCH_END,this.touchEnd,this);
        // this.node.off(Node.EventType.TOUCH_CANCEL,this.touchCancel,this);
    }

    protected touchStart(event: EventTouch){
        event.preventSwallow = true;
    }

    protected touchMove(event: EventTouch){
        event.preventSwallow = true;
    }

    protected touchEnd(event: EventTouch){
        event.preventSwallow = true;
    }

    protected touchCancel(event: EventTouch){
        event.preventSwallow = true;
    }


    updateData( data: IEMOJICONSTp){
        this.m_data = data;
        let path = 'resources@res/thumbnail/'+ data.picName;
        Utils.loadSpriteFromBundle(this.sp_emoj,path);

        let vipType = this.m_data.picName.indexOf('vip') == -1 ? 1 : 2;

        // console.log(".......:",vipType)
        if(vipType == 2){
            this.sp_emoj.node.scale = v3(0.5,0.5,0);
        }else{
            this.sp_emoj.node.scale = v3(1,1,0);
        }
    }

    getIndex():number{
        return this.m_data.index;
    }

    onBtn_click(event) {

        let vipType = this.m_data.picName.indexOf('vip') == -1 ? 1 : 2;

        let data = { faceValue: this.m_data.index, vipType: vipType }

        //65559  0x1003f
        //65554  0x1012
        //65552  0x1010
        //vip:65537   starVipIndex++

        // console.log("datadatadata:",data)

        EventDispatcher.dispatch(LogicEvent.FACE_RECEIVE, { uid: kUserInfoData.getUserId(), vipType: data.vipType, faceValue: data.faceValue })
        kSocketManager.sendMsg(SocketCmd.ROOM_USER_FACE, data);
    }
}



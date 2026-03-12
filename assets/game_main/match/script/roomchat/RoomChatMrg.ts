import { find } from 'cc';
import { Tween } from 'cc';
import { ScrollView } from 'cc';
import { EditBox } from 'cc';
import { Label } from 'cc';
import { UIOpacity } from 'cc';
import { Camera, Vec2, v2, EventTouch, Vec3, tween } from 'cc';
import { _decorator, Component, Node } from 'cc';
import { BaseLayer } from 'common/base/BaseLayer';
import { BasePopup } from 'common/base/BasePopup';
import { IMatchDetail, IMatchItemInfo, IRoomMsgInfo, kTextChatTipsReport, kTextChatTipsSilent } from '../data/matchConst';
import { matchData } from '../data/matchData';
import { IMatchInfo } from 'modules/hall/view/my/item/matchRecoredItem';
import { Color } from 'cc';
import { instantiate } from 'cc';
import { kMatchDataInterface } from '../data/matchDataInterface';
import { chatEmoj } from 'modules/chat/chatEmoj';
import { customFaceConst } from '../data/roomChatConst';
import { kUserInfoData } from 'common/data/UserData/UserInfoData';
import { Utils } from 'framework/utils/Utils';
import { MatchSocketCmd } from '../data/matchSocketCmd';
import { kSocketManager } from 'framework/net/socket/SocketManager';
import { UITransform } from 'cc';
import { Layout } from 'cc';
const { ccclass, property } = _decorator;

enum ChatType {
    Text,
    Emoj
}

enum TextChatType {
    System,
    User
}

interface IRoomChatMsg {
    type?: ChatType, //聊天类型
    textType?: TextChatType, //文本类型
    text?: string, //文本内容
    time?: number, //时间戳
    fromName?: string, //发送者uid
    index?: number, //表情索引
}

@ccclass('RoomChatMrg')
export class RoomChatMrg extends BaseLayer {

    @property(Label)
    lbl_title: Label = null;

    @property(Node)
    private n_chatNode: Node = null;

    @property(Node)
    private n_simpleChatPanel: Node = null;

    @property(Node)
    private n_ChatPanel: Node = null;

    @property(Node)
    private n_newMsgBg: Node = null;

    @property(Node)
    private n_edit: Node = null;

    @property(EditBox)
    private edit_txt: EditBox = null;

    @property(ScrollView)
    private scrollView: ScrollView = null;

    @property(Node)
    private n_item_emj: Node = null;

    @property(Node)
    private n_item_txt: Node = null;

    @property(Node)
    private n_emojPanel: Node = null;

    @property(Label)
    private lbl_top: Label = null;

    private m_camera: Camera = null;//摄像机
    //开始点击的位置
    private m_startUIPos: Vec2 = v2(0, 0);
    private m_endUIPos: Vec2 = v2(0, 0);

    private isCanChat: boolean = false; //是否可以聊天

    private m_detail_data: IMatchDetail = null;
    private m_item_data: IMatchItemInfo = null;
    private m_isAutoScrollBottom: boolean = true;//是否自动滚动到底部
    private m_newMsgCount: number = 0;//新消息计数

    onLoad(): void {
        this.m_camera = find("Canvas/Camera").getComponent(Camera);
        this.n_chatNode.on(Node.EventType.TOUCH_START, this.touchStart, this);
        this.n_chatNode.on(Node.EventType.TOUCH_MOVE, this.touchMove, this);
        this.n_chatNode.on(Node.EventType.TOUCH_END, this.touchEnd, this);
        this.n_chatNode.on(Node.EventType.TOUCH_CANCEL, this.touchCancel, this);
        kMatchDataInterface.setObserver(this);


        this.scrollView.node.on(ScrollView.EventType.SCROLL_TO_BOTTOM, ()=>{
            this.m_newMsgCount = 0;
            this.updateNewMsgCount();
        }, this);
    }

    protected onDestroy(): void {
        kMatchDataInterface.clearObserver(this);
    }

    show(args: any) {
        this.m_detail_data = args.data;
        this.m_item_data = matchData.getInstance().getMathInfoById(this.m_detail_data.matchiId);
        this.initUI();

        this.unschedule(this.scrollTopText);
        this.schedule(this.scrollTopText, 15);

        this.unschedule(this.autoCheckIsCanChat);
        this.schedule(this.autoCheckIsCanChat, 1);

        //加一个系统消息
        this.oN_receiveMsg({
            type: ChatType.Text,
            textType: TextChatType.System,
            text: `歡迎您進入${this.m_item_data.mname}`,
        })
    }

    onServerSendChatMsg(data: IRoomMsgInfo) {
        let index = Number(data.expidx)
        let type = index > 0 ? ChatType.Emoj : ChatType.Text;
        this.oN_receiveMsg({
            type: type,
            textType: TextChatType.User,
            fromName: data.userName,
            text: data.msgInfo,
            index: index
        })
    }

    initUI() {

    }

    syncPanel() {
        this.lbl_title.string = '聊天室'
        if (!this.isCanChat) {
            let t = this.m_detail_data.chatBeforeOpenSec / 60;
            this.lbl_title.string = `聊天室（開賽前${t}分鐘開放聊天室）`
        }

        this.n_edit.active = this.isCanChat;
        this.lbl_top.node.parent.active = this.isCanChat;
    }

    oN_receiveMsg(msg: IRoomChatMsg) {
        let isShowPanel = this.n_ChatPanel.active;
        //如果没有显示大面板 则显示在气泡上
        if (!isShowPanel) {
            this.showSimpleChatTween(true, msg);
        }

        this.addMsgToPanel(msg)
    }

    addMsgToSimpleChat(msg: IRoomChatMsg) {
        let lbl_nick = this.n_simpleChatPanel.getChildByName('lbl_nick').getComponent(Label);
        let lbl_content = this.n_simpleChatPanel.getChildByName('lbl_content').getComponent(Label);
        let n_chatEmoj = this.n_simpleChatPanel.getChildByName('chatEmoj');
        // lbl_nick.color = msg.textType == TextChatType.System ? new Color(255, 173, 20) : new Color(255, 255, 255);
        // lbl_content.color = msg.textType == TextChatType.System ? new Color(255, 173, 20) : new Color(255, 255, 255);
        lbl_content.node.active = msg.type == ChatType.Text;
        n_chatEmoj.active = msg.type == ChatType.Emoj;

        let fromStr = msg.fromName ? msg.fromName + '：' : '系統：';
        lbl_nick.string = fromStr;

        if (msg.type == ChatType.Text) {
            lbl_content.string = msg.text;
        } else if (msg.type == ChatType.Emoj) {
            let chatEmojTs = n_chatEmoj.getComponent(chatEmoj);
            chatEmojTs.changeEmojConsArr(customFaceConst);
            chatEmojTs.show(Number(msg.index), 0, false);
        }
    }

    addMsgToPanel(msg: IRoomChatMsg) {

        if (msg.type == ChatType.Text) {
            let item = instantiate(this.n_item_txt);
            let lbl_item = item.getComponent(Label);
            lbl_item.color = msg.textType == TextChatType.System ? new Color(255, 173, 20) : new Color(255, 255, 255);
            let fromStr = msg.fromName ? msg.fromName + '：' : '系統：';
            lbl_item.string = `${fromStr}${msg.text}`;
            item.active = true;
            item.parent = this.scrollView.content;

        } else if (msg.type == ChatType.Emoj) {
            let item = instantiate(this.n_item_emj);
            item.active = true;
            item.parent = this.scrollView.content;
            let lbl_name = item.getChildByName('lbl_item').getComponent(Label);
            let fromStr = msg.fromName ? msg.fromName + '：' : '系統：';
            lbl_name.string = fromStr;

            let chatEmojTs = item.getChildByName('chatEmoj').getComponent(chatEmoj);
            chatEmojTs.changeEmojConsArr(customFaceConst);
            chatEmojTs.show(Number(msg.index), 0, false);
        }

        this.scrollView.content.getComponent(Layout).updateLayout();

        let csize = this.scrollView.content.getComponent(UITransform);
        let ssize = this.scrollView.node.getComponent(UITransform);



        if (csize.height > ssize.height) {
            let value = this.scrollView.content.getY() - (csize.height - ssize.height / 2);
            let absHeight = Math.abs(value);

            console.log("absHeightabsHeight", absHeight);
            if (absHeight > 150) {
                this.m_isAutoScrollBottom = false;
                this.m_newMsgCount++;
                this.updateNewMsgCount();
            }else{
                this.scrollView.scrollToBottom();
            }
        }

    }

    private updateNewMsgCount() {
        this.n_newMsgBg.active = this.m_newMsgCount > 0;
        let lbl_newMsg = this.n_newMsgBg.getChildByName('lbl_newMsg').getComponent(Label);
        lbl_newMsg.string = this.m_newMsgCount + '則新消息';
    }




    protected touchStart(event: EventTouch) {
        this.m_startUIPos = event.getUILocation();
    }

    protected touchMove(event: EventTouch) {
        let location = event.getLocation();
        let wpos = new Vec3()
        const screenPos = new Vec3(location.x, location.y, 0);
        this.m_camera.screenToWorld(screenPos, wpos);

        let nwps = this.n_chatNode.worldPosition;
        wpos.x = nwps.x;
        this.n_chatNode.setWorldPosition(wpos);
    }

    protected touchEnd(event: EventTouch) {
        this.m_endUIPos = event.getUILocation();
        let value = this.m_startUIPos.y - this.m_endUIPos.y;

        console.log("value", value);

        if (Math.abs(value) < 10) {
            this.n_ChatPanel.active = !this.n_ChatPanel.active;
            this.n_chatNode.active = !this.n_ChatPanel.active;
        }
    }

    reset() {
        // this.isShow = true;
        // this.node.setPosition(new Vec3(280,-260,0));
    }


    showSimpleChatTween(isShow: boolean, msg?: IRoomChatMsg) {
        Tween.stopAllByTarget(this.n_simpleChatPanel);
        const time = 0.12;
        let startScale = isShow ? new Vec3(0.5, 0.5) : new Vec3(1, 1);
        let startOpacity = isShow ? 0 : 255;
        this.n_simpleChatPanel.scale = startScale;
        this.n_simpleChatPanel.getComponent(UIOpacity).opacity = startOpacity;

        let scale = isShow ? new Vec3(1, 1) : new Vec3(0, 0);
        let opacity = isShow ? 255 : 0;

        tween(this.n_simpleChatPanel)
            .to(time, { scale: scale }, { easing: 'linear' })
            .start();

        tween(this.n_simpleChatPanel.getComponent(UIOpacity))
            .to(time, { opacity: opacity })
            .call(() => {
            })
            .start()

        //自动关闭
        if (isShow) {
            this.addMsgToSimpleChat(msg)
            tween(this.n_simpleChatPanel).delay(2).call(() => {
                this.showSimpleChatTween(false);
            }).start();
        }
    }

    protected touchCancel(event: EventTouch) { }


    public onEdit_sendTxtChat(event: EditBox) {
        let txt = this.edit_txt.string.trim();
        this.edit_txt.string = '';
        if (!txt)
            return;

        let data: IRoomMsgInfo = {
            userName: kUserInfoData.getNickname(),
            sex: kUserInfoData.getSex(),
            mid: kUserInfoData.getUserId(),
            cid: kUserInfoData.getUserCid(),
            msgInfo: txt,
            time: Utils.formatDateYYYYMMDD(new Date()),
            sendFlag: '2',
            expidx: '0',
        }

        kSocketManager.sendMsg(MatchSocketCmd.CLIENT_CMD_SEND_CHAT_MSG, data);
    }


    private m_chatTipsCount: number = 0;
    scrollTopText() {
        let str = this.m_chatTipsCount % 2 == 0 ? kTextChatTipsReport : kTextChatTipsSilent;
        this.lbl_top.string = str;
        this.m_chatTipsCount++;
    }


    //自动检测是否可以聊天
    autoCheckIsCanChat() {
        let _iscanChat = false;
        //0 代表无限制 
        if (this.m_detail_data.chatBeforeOpenSec == 0) {
            _iscanChat = true;
        } else if (this.m_detail_data.chatBeforeOpenSec) {
            let nowTime = Math.floor(new Date().getTime() / 1000);
            let startTime = this.m_item_data.stime;
            let time = startTime - nowTime;
            if (time < this.m_detail_data.chatBeforeOpenSec) {
                _iscanChat = true;
            }
        }
        //之前不能聊天  现在可以聊了 重新更新面板
        if (_iscanChat == true && this.isCanChat == false) {
            this.isCanChat = _iscanChat;
            this.syncPanel();
            this.unschedule(this.autoCheckIsCanChat);
        }

        this.isCanChat = _iscanChat;
    }




    onBtn_click(event: EventTouch, customData: string) {
        let name = event.target.name;
        switch (name) {
            case "btn_closePanel":
                this.n_ChatPanel.active = false;
                this.n_chatNode.active = !this.n_ChatPanel.active;
                break;

            case 'btn_emj':
                this.n_emojPanel.active = !this.n_emojPanel.active;
                break;
            case 'newMsgBg':
                this.m_newMsgCount = 0;
                this.updateNewMsgCount();
                this.scrollView.scrollToBottom();
                break;
        }
    }



}



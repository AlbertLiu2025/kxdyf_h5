import { _decorator, Component, Node } from 'cc';
import { BaseLayer } from 'common/base/BaseLayer';
import { SocketCmd } from 'framework/net/socket/SocketCmd';
import { kUserInfoData } from 'common/data/UserData/UserInfoData';
import { EventDispatcher } from 'framework/event/EventDispatcher';
import { LogicEvent } from 'common/event/LogicEvent';
import AppConst from 'common/config/AppConst';
import { chatTextConfig } from 'common/config/CardConfig';
import { Size } from 'cc';
import TableView, { TableViewCellNode } from 'common/component/TableView';
import { instantiate } from 'cc';
import { Vec3 } from 'cc';
import { kSocketManager } from 'framework/net/socket/SocketManager';
import { faceItem } from 'modules/chat/view/faceItem';
import { customFaceConst } from '../data/roomChatConst';
import { IRoomMsgInfo } from '../data/matchConst';
import { kMatchDataInterface } from '../data/matchDataInterface';
import { MatchSocketCmd } from '../data/matchSocketCmd';
import { Utils } from 'framework/utils/Utils';
const { ccclass, property } = _decorator;

export interface IEMOJICONSTp {
    index: number,
    picName: string,
    aniName: string,
}

@ccclass('RoomChatEmojPanel')
export class RoomChatEmojPanel extends BaseLayer {

    @property(Node)
    n_faceItem: Node = null;

    @property(Node)
    n_lyt_face: Node = null;

    private m_arr_face: IEMOJICONSTp[] = [];

    initEvents() {

    }

    protected onLoad(): void {
        super.onLoad();

        // this.m_arr_face = this.m_arr_face.concat(vipFaceConst)
        this.m_arr_face = this.m_arr_face.concat(customFaceConst)

        this.m_arr_face.forEach((item, index) => {
            let n_item = instantiate(this.n_faceItem)
            this.n_lyt_face.addChild(n_item)
            n_item.getComponent(faceItem).updateData(item)
        })

    }

    show(arg?: any): void {
        super.show();
    }

    start() {

    }


    onBtn_click(event) {
        let name: string = event.target.name;
        if (name == 'btnClose') {

        } else if (name == 'faceItem') {
            let index = event.target.getComponent(faceItem).getIndex();
            let data : IRoomMsgInfo = {
                userName: kUserInfoData.getNickname(),
                sex: kUserInfoData.getSex(),
                mid: kUserInfoData.getUserId(),
                cid: kUserInfoData.getUserCid(),
                msgInfo:'[表情消息]請更新至最新版本',
                time: Utils.formatDateYYYYMMDD(new Date()),
                sendFlag:'2',
                expidx:index.toString(),
            }
            kSocketManager.sendMsg(MatchSocketCmd.CLIENT_CMD_SEND_CHAT_MSG,data);
        }

        this.node.active = false;
    }
}



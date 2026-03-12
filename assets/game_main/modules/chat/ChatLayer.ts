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
import { faceItem } from './view/faceItem';
import { kSocketManager } from 'framework/net/socket/SocketManager';
const { ccclass, property } = _decorator;

export interface IEMOJICONSTp {
    index: number,
    picName: string,
    aniName: string,
}

let starVipIndex = 0x10001;
export const vipFaceConst: IEMOJICONSTp[] = [
    { index: starVipIndex++, picName: 'vipExpression1', aniName: 'vipExpression01' },
    { index: starVipIndex++, picName: 'vipExpression2', aniName: 'vipExpression02'},
    { index: starVipIndex++, picName: 'vipExpression3', aniName: 'vipExpression03'},
    { index: starVipIndex++, picName: 'vipExpression4', aniName: 'vipExpression04'},
    { index: starVipIndex++, picName: 'vipExpression5', aniName: 'vipExpression05'},
    { index: starVipIndex++, picName: 'vipExpression6', aniName: 'vipExpression06'},
    { index: starVipIndex++, picName: 'vipExpression7', aniName: 'vipExpression07'},
    { index: starVipIndex++, picName: 'vipExpression8', aniName: 'vipExpression08'},
    { index: starVipIndex++, picName: 'vipExpression9', aniName: 'vipExpression09'},
    { index: starVipIndex++, picName: 'vipExpression10', aniName: 'vipExpression10'},
    { index: starVipIndex++, picName: 'vipExpression11', aniName: 'vipExpression11'},
    { index: starVipIndex++, picName: 'vipExpression12', aniName: 'vipExpression12'},
    { index: starVipIndex++, picName: 'vipExpression13', aniName: 'vipExpression13'},
    { index: starVipIndex++, picName: 'vipExpression14', aniName: 'vipExpression14'},
    { index: starVipIndex++, picName: 'vipExpression15', aniName: 'vipExpression15'},
    { index: starVipIndex++, picName: 'vipExpression16', aniName: 'vipExpression16'},
    { index: starVipIndex++, picName: 'vipExpression17', aniName: 'vipExpression17'},
    { index: starVipIndex++, picName: 'vipExpression18', aniName: 'vipExpression18'},
    { index: starVipIndex++, picName: 'vipExpression19', aniName: 'vipExpression19'},
]

let starDragonIndex = 0x10017;
let starChristmasIndex = 0x10012;
let starYearIndex = 0x10010;
let starCustomIndex = 0x10001;

export const customFaceConst: IEMOJICONSTp[] = [
    { index: starDragonIndex++, picName: 'face_icon_dragon_01', aniName: 'dragon_01'},
    { index: starDragonIndex++, picName: 'face_icon_dragon_02', aniName: 'dragon_02'},
    { index: starDragonIndex++, picName: 'face_icon_dragon_03', aniName: 'dragon_03'},
    { index: starDragonIndex++, picName: 'face_icon_dragon_04', aniName: 'dragon_04'},
    { index: starDragonIndex++, picName: 'face_icon_dragon_05', aniName: 'dragon_05'},
    { index: starDragonIndex++, picName: 'face_icon_dragon_06', aniName: 'dragon_06'},
    { index: starDragonIndex++, picName: 'face_icon_dragon_07', aniName: 'dragon_07'},
    { index: starChristmasIndex++, picName: 'face_icon_christmas_01', aniName: 'christmas1'},
    { index: starChristmasIndex++, picName: 'face_icon_christmas_02', aniName: 'christmas2'},
    { index: starChristmasIndex++, picName: 'face_icon_christmas_03', aniName: 'christmas3'},
    { index: starChristmasIndex++, picName: 'face_icon_christmas_04', aniName: 'christmas4'},
    { index: starChristmasIndex++, picName: 'face_icon_christmas_05', aniName: 'christmas5'},
    { index: starYearIndex++, picName: 'yearExpression1', aniName: 'bainian'},
    { index: starYearIndex++, picName: 'yearExpression2', aniName: 'bianpao'},
    { index: starCustomIndex++, picName: '0', aniName: 'expression1'},
    { index: starCustomIndex++, picName: '1', aniName: 'expression2'},
    { index: starCustomIndex++, picName: '2', aniName: 'expression3'},
    { index: starCustomIndex++, picName: '3', aniName: 'expression4'},
    { index: starCustomIndex++, picName: '4', aniName: 'expression5'},
    { index: starCustomIndex++, picName: '5', aniName: 'expression6'},
    { index: starCustomIndex++, picName: '6', aniName: 'expression7'},
    { index: starCustomIndex++, picName: '7', aniName: 'expression8'},
    { index: starCustomIndex++, picName: '8', aniName: 'expression9'},
    { index: starCustomIndex++, picName: '9', aniName: 'expression10'},
    { index: starCustomIndex++, picName: '10', aniName: 'expression11'},
    { index: starCustomIndex++, picName: '11', aniName: 'expression12'},
    { index: starCustomIndex++, picName: '12', aniName: 'expression13'},
    { index: starCustomIndex++, picName: '13', aniName: 'expression14'},
    { index: starCustomIndex++, picName: '14', aniName: 'expression15'},
]

@ccclass('ChatLayer')
export class ChatLayer extends BaseLayer {

    @property(Node)
    n_faceItem: Node = null;

    @property(TableView)
    tableView: TableView = null;

    private m_arr_face: IEMOJICONSTp[] = [];

    initEvents() {

    }

    protected onLoad(): void {
        super.onLoad();

        this.m_arr_face = this.m_arr_face.concat(vipFaceConst)
        this.m_arr_face = this.m_arr_face.concat(customFaceConst)

        this.scheduleOnce(() => {
            this.tableView.reloadData();
        })

    }

    show(arg?: any): void {
        super.show();
    }

    start() {

    }


    //------tableview 相关
    numberOfCellsInTableView() {
        return this.m_arr_face.length
    }

    tableCellSizeForIndex() {
        return new Size(120, 120)
    }

    updateItem(idx: number, cell: TableViewCellNode) {
        let item = cell.getChildByName("n_faceItem")
        if (!item) {
            item = instantiate(this.n_faceItem)
            item.name = "n_faceItem"
            cell.addChild(item)
            item.position = new Vec3(0, 0, 0);
        }
        item.getComponent(faceItem).updateData(this.m_arr_face[idx])
    }

    onBtn_click(event) {
        let name: string = event.target.name;
        if (name == 'btnClose') {
        } else if (name.indexOf("text") != -1) {
            let idx = name.replace("textItem_", "");
            let index = Number(idx);
            let data = { msg: chatTextConfig[index], index: index }
            // data = {
            //     index : 1,
            //     msg: "同大家玩牌真係開心"
            // }
            EventDispatcher.dispatch(LogicEvent.CHAT_RECEIVE, { uid: kUserInfoData.getUserId(), msg: data.msg, index: data.index })
            kSocketManager.sendMsg(SocketCmd.ROOM_USER_CHAT, data);

        } else if (name.indexOf("face") != -1) {
            // let idx = name.replace("faceItem_", "");
            // let index = Number(idx);
            // let data = { faceValue: index, vipType: 0 }

            // data = {
            //     faceValue: starVipIndex++ + index,
            //     vipType: 1
            // }

            // //65559  0x1003f
            // //65554  0x1012
            // //65552  0x1010
            // //vip:65537   starVipIndex++

            // EventDispatcher.dispatch(LogicEvent.FACE_RECEIVE, { uid: kUserInfoData.getUserId(), vipType: data.vipType, faceValue: data.faceValue })
            // kSocketManager.sendMsg(SocketCmd.ROOM_USER_FACE, data);
        }

        this.hidden();
    }
}



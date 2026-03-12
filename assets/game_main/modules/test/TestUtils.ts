import { Toggle } from 'cc';
import { Label } from 'cc';
import { EditBox } from 'cc';
import { _decorator, Component, Node } from 'cc';
import AppConst, { EAppEnvironment } from 'common/config/AppConst';
import { kDomainMrg } from 'common/data/DomainMrg';
import { kUserInfoData } from 'common/data/UserData/UserInfoData';
import sceneManager from '../../../../extensions/gen-hotupdate-resources/@types/packages/scene/@types/cce/3d/manager/scene';
import { SceneManager } from 'common/base/SceneManager';
import { SocketManager } from 'framework/net/socket/SocketManager';
import { kLoginDataInterface } from 'modules/login/data/LoginDataInterface';
import { eLoginState } from 'modules/login/data/LoginConstants';
import { EventDispatcher } from 'framework/event/EventDispatcher';
import { LogicEvent } from 'common/event/LogicEvent';
import AppUtils from 'common/utils/Utilities/AppUtils';
const { ccclass, property } = _decorator;

@ccclass('TestUtils')
export class TestUtils extends Component {

    @property(Label)
    lbl_uid: Label = null;

    @property(Node)
    n_pannel: Node = null;

    @property(Node)
    n_toggle_parent: Node = null;

    @property(Node)
    n_openBtn: Node = null;

    private m_isSync: boolean = false;

    protected onLoad(): void {

    }

    start() {
        if(!AppConst.isShowTestPanel){
            this.node.active = false;
            return
        }
        
        let domainObj = kDomainMrg.getDomainObj();
        for (let i = 0; i < 2; i++) {
            let domain = domainObj[i];
            let n_toggle = this.n_toggle_parent.getChildByName(`Toggle${i}`);
            let EditBox_ip = n_toggle.getChildByName('EditBox_ip').getComponent(EditBox);
            let EditBox_port = n_toggle.getChildByName('EditBox_port').getComponent(EditBox);

            EditBox_ip.string = domain.ip;
            EditBox_port.string = domain.port.toString();
        }
        this.syncState();
    }

    update(deltaTime: number) {

    }

    private syncState() {
        this.lbl_uid.string = `用戶UID:: ${kUserInfoData.getUserId()}`;
        for (let i = 0; i < 2; i++) {
            let n_toggle = this.n_toggle_parent.getChildByName(`Toggle${i}`);
            let tsToogle = n_toggle.getComponent(Toggle);
            if (i == AppConst.environment) {
                this.m_isSync = true;
                tsToogle.isChecked = true;
            }
        }
    }


    private changeDomain(index: number) {
        console.log(`----------------changeDomain: ${index}`);
        AppConst.setEnvironment(index);
        this.n_pannel.active = false;
        SocketManager.getInstance().closeSocket();
        kLoginDataInterface.setLoginState(eLoginState.None);
        kLoginDataInterface.setLastLoginInfo({});
        SceneManager.toMain();
    }


    onToogleDomain(toggle: Toggle , data:any) {
        if(this.m_isSync){
            console.error('m_isSync is true');
            this.m_isSync = false;
            return;
        }
        let str_toggle_name = toggle.node.name;
        let arr_str = str_toggle_name.replace('Toggle', '');
        let index = Number(arr_str);
        this.changeDomain(index);
    }

    //输入框输入结束
    onDomainEditEnded(edit: EditBox) {
        let str_edit_name = edit.node.name;
        let parentName = edit.node.parent.name;
        let index = Number(parentName.replace('Toggle', ''));
        let domainObj = kDomainMrg.getDomainObj();
        let domain = domainObj[index];

        if (str_edit_name == 'EditBox_ip') {
            domain.ip = edit.string;
        } else if (str_edit_name == 'EditBox_port') {
            domain.port = Number(edit.string);
        }
        kDomainMrg.setDomainObj(domainObj);
    }


    onBtn_okFixDomain( event: any) {
        let parentName = event.target.parent.name;
        let index = Number(parentName.replace('Toggle', ''));
        this.changeDomain(index);
    }

    onBtnOpenPannel() {
        this.n_pannel.active = true;
        this.syncState();
    }

    onBtn_fastJoin(event: any , data:any) {
        if(!data)
            return;
        EventDispatcher.dispatch(LogicEvent.ENTER_ROOM_TEMP, { gameId: data, isMatch: false })
        this.onBtnPannelClose();
    }

    onBtn_closeBtn(){

    }


    onBtnPannelClose() {
        this.n_pannel.active = false;
    }
}



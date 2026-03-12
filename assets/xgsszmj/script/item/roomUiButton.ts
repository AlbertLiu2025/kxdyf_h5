import { _decorator, Component, Node } from 'cc';
import { audioCfg } from '../config/xgsszmjConst';
import { kAudioMrg } from 'common/base/audioManager';
import { setBtn } from '../ctrl/setBtn';
import { find } from 'cc';
import { PopupManager } from 'common/base/PopupManager';
import { PopupId } from 'common/data/config/PopupConfig';
const { ccclass, property } = _decorator;

@ccclass('roomUiButton')
export class roomUiButton extends Component {

    @property(setBtn)
    setBtnTs: setBtn = null;

    @property(Node)
    n_lyt_btn: Node = null;

    @property(Node)
    n_btn_tips: Node = null;


    private m_sceneCtrl: any = null;

    start() {
        this.m_sceneCtrl = find('Canvas/gameLayer').getComponent('xgsszmjScene');
    }

    reset() {
        this.setBtnTs.reset();
        this.hideTopLyt();
        this.TingTipsBtnActive(false);
    }

    showSetBtn() {
        this.setBtnTs.showBtn();
    }

    hideTopLyt(){
        this.n_lyt_btn.active = false;
    }

    TingTipsBtnActive( isActive: boolean ){
        this.n_btn_tips.active = isActive;
    }

    onBtn_click(event) {
        let name = event.target.name;

        console.log("onBtn_click__name:", name)

        let path1 = audioCfg.getAudioPath(audioCfg.effct.audio_button_click);
        kAudioMrg.playSound(path1);

        switch (name) {
            case 'btn_changeTable':
                this.m_sceneCtrl.changeRoom();
                break;
            case 'btn_setDesk':
                this.m_sceneCtrl.setDesk();
                break;
            case 'btn_details':
                this.m_sceneCtrl.showDetails();
                break;
            case 'btn_tips':
                this.m_sceneCtrl.showTingLayer();
                break;
            case 'btn_emoj':
            case 'btn_chat':
                this.m_sceneCtrl.showChat();
                break;

            case 'btn_more':
                this.n_lyt_btn.active = true;
                break;

            case 'mbtn_detail':
                PopupManager.show(PopupId.MATCH_GAME_RECORD_LIST)
                this.hideTopLyt();
                break;
            case 'mbtn_back':
                this.hideTopLyt();
                this.m_sceneCtrl.eixtRoom();
                break;
            case 'mbtn_card':
                this.hideTopLyt();
                break;
            case 'mbtn_help':
                this.hideTopLyt();
                break;

            default:
                break;
        }
    }
}



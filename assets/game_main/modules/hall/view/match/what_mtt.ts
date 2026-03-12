import { sys } from 'cc';
import { _decorator, Component, Node } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('what_mtt')
export class what_mtt extends Component {

    @property(Node)
    n_whatmtt_tips: Node = null;

    @property(Node)
    n_whatmtt_tips_detail: Node = null;

    start() {
        
    }

    neednotTips(){
        sys.localStorage.setItem('isNeedNotMttTips', '1');
        this.node.destroy();
    }

    showTips(isShow: boolean) {
        this.n_whatmtt_tips.active = !isShow;
        this.n_whatmtt_tips_detail.active = isShow;
    }

    onBtn_click(event) {
        let name = event.target.name;
        switch (name) {
            case 'btn_show_tips':
                this.showTips(true);
                break;
            case 'btn_hide_tips':
                this.showTips(false);
                break;
            case 'btn_neednotTips':
                this.neednotTips();
                break;
            default:
                break;
        }
    }
}



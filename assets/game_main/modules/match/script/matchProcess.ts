import { PopupManager } from 'common/base/PopupManager';
import { PopupId } from 'common/data/config/PopupConfig';
import { kMatchDataInterface } from '../../../match/script/data/matchDataInterface';
import { matchData } from '../../../../game_main/match/script/data/matchData';
import { IMatchDingJuInfo } from '../../../match/script/data/matchConst';
import { _decorator, Component, Node, instantiate, Label } from 'cc';
import { UITransform, Vec3 } from 'cc';
import { getPosition } from '../../../../../extensions/i18n/@types/editor/package/public/utils';
const { ccclass, property } = _decorator;

@ccclass('matchProcess')
export class matchProcess extends Component {

    @property(Node)
    n_bg:Node = null

    @property(Node)
    n_item:Node = null;

    @property(Node)
    n_content:Node = null;

    private posX:number = 0;
    private rankNode:Node = null;

    onLoad() {
        kMatchDataInterface.setObserver(this);
        this.n_content = this.node.getChildByName("n_content")
    }

    start() {
        let data = matchData.getInstance().getDingJuInfo();
        this.updateInfo(data)
    }

    onDestroy() {
        
    }

    onResponseMatchDingJuInfo(data: IMatchDingJuInfo) {
        this.updateInfo(data)
    }

    public updateInfo(data: IMatchDingJuInfo){
        if (!data) {
            return
        }
        this.posX = 0
        this.n_content.destroyAllChildren()
        this.createContentNode('前' + data.promotionNum + '晉級', data.myRankPos + '/' + data.totalPersonNum, false);
        this.createContentNode('局數', data.bureauNum + '/' + data.bureauCount, true);
        if (data.nTotalQuan > 1){
            this.createContentNode('圈數', data.curQuan + '/' + data.nTotalQuan, true);
        }
        this.createContentNode('輪數', data.roundNum + '/' + data.roundCount, true);
        this.createContentNode('階段', data.stageDesc, true);

        this.node.getComponent(UITransform).setContentSize(this.posX + 15, 79);
        this.n_bg.setContentSize(this.posX + 15, 79)
    }

    private createContentNode(title: string, content: string, showLine: boolean) {
        let n_stage = instantiate(this.n_item);
        n_stage.active = true;
        n_stage.getChildByName('sline').active = showLine;
        n_stage.getChildByName('lbl_title').getComponent(Label).string = title;
        n_stage.getChildByName('lbl_desc').getComponent(Label).string = content;
        n_stage.getChildByName('lbl_title').getComponent(Label).updateRenderData(true);
        n_stage.getChildByName('lbl_desc').getComponent(Label).updateRenderData(true);

        let tW = n_stage.getChildByName('lbl_title').getComponent(UITransform).width;
        let dW = n_stage.getChildByName('lbl_desc').getComponent(UITransform).width;
        let nW = Math.max(tW, dW) + 15;
        n_stage.setContentSize(nW, 65);
        n_stage.setPosition(-(this.posX + nW / 2), 0);
        this.n_content.addChild(n_stage);
        this.posX = this.posX + nW;

        if (!showLine){
            this.rankNode = n_stage;
        }
    }

    public updateRankInfo(curRank: number, totalNum: number){
        if (this.rankNode) {
            let processInfo = matchData.getInstance().getDingJuInfo()
            let pos = this.rankNode.getPosition();
            this.rankNode.destroy();
            this.rankNode = null;

            let n_stage = instantiate(this.n_item);
            n_stage.active = true;
            n_stage.getChildByName('sline').active = false;
            n_stage.getChildByName('lbl_title').getComponent(Label).string = '前' + processInfo.promotionNum + '晉級';
            n_stage.getChildByName('lbl_desc').getComponent(Label).string = curRank + '/' + totalNum;
            n_stage.getChildByName('lbl_title').getComponent(Label).updateRenderData(true);
            n_stage.getChildByName('lbl_desc').getComponent(Label).updateRenderData(true);
    
            let tW = n_stage.getChildByName('lbl_title').getComponent(UITransform).width;
            let dW = n_stage.getChildByName('lbl_desc').getComponent(UITransform).width;
            let nW = Math.max(tW, dW) + 15;
            n_stage.setContentSize(nW, 65);
            n_stage.setPosition(pos.x, pos.y);
            this.n_content.addChild(n_stage);

            this.rankNode = n_stage;
        }
    }

    onBtn_click(event) {
        let name = event.target.name;
        console.log("onBtn_click__name:", name)

        switch (name) {
            case 'matchProcess':
                PopupManager.show(PopupId.MATCH_INFO_PANNEL)
                break
            default:
                break;
        }
    }
}

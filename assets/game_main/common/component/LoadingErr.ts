import { _decorator, Component, instantiate, Node } from 'cc';
import { PrefabId } from 'common/data/config/PrefabConfig';
import { PrefabCache } from 'common/utils/PrefabCache';
const { ccclass, property } = _decorator;

@ccclass('LoadingErr')
export class LoadingErr extends Component {
    private errView: Node;

    protected async __preload(): Promise<void> {
        // this.errView = instantiate(await PrefabCache.instance.getPrefab(PrefabId.LOADINGErr, "CommonRes"))
        // this.node.addChild(this.errView)
        console.error("LOADINGErr")
    }
}



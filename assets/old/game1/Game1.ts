import { native } from 'cc';
import { assetManager } from 'cc';
import { _decorator, Component, director, Node } from 'cc';
import { JSB, NATIVE } from 'cc/env';
import { GameConst } from '../../game_main/hotupdate/scripts/config/GameConst';
const { ccclass, property } = _decorator;

@ccclass('Game1')
export class Game1 extends Component {
    start() {
    }

    update(deltaTime: number) {
    }

    onBack() {
        director.loadScene("hallScene", null, () => {
            // remove bundle
            let bundle = assetManager.getBundle("game1")
            if (NATIVE || JSB || GameConst.isUpdate) {
                let name = native.fileUtils.getWritablePath() + "game-remote-asset/game1/assets/game1";
                bundle = assetManager.getBundle(name)
            }
            
            if (bundle) {
                assetManager.removeBundle(bundle)
            }
        })
    }
}


/**
 * 
 * @FileName: PersistRoot.ts
 * @ClassName: PersistRoot
 * @Author: MartinLai
 * @CreateDate: Mon Mar 04 2024 10:52:27 GMT+0800 (中国标准时间)
 * @FilePath: db://assets/game_main/common/component/PersistRoot.ts
 * @Description: 
 * 
 */

import { Canvas } from 'cc';
import { log } from 'cc';
import { sys } from 'cc';
import { director } from 'cc';
import { _decorator, Component, Node } from 'cc';
import { LocalStorage } from 'framework/localStorage/LocalStorage';
import { LocalStorageKey } from 'framework/localStorage/LocalStorageKey';
const { ccclass, property } = _decorator;

@ccclass('PersistRoot')
export class PersistRoot extends Component {
    @property({ type: Canvas })
    canvas: Canvas;

    static persistRoot: Node;

    __preload() {
        director.addPersistRootNode(this.node)
        this.node.setSiblingIndex(100)
        PersistRoot.persistRoot = this.canvas.node;
    }

    start() {

        // 切换到后台监听
        document.addEventListener("visibilitychange", () => {
            if (document.hidden) {
                LocalStorage.set(LocalStorageKey.APP_PAUSE_TIME, Date.now());
            } else {
                let pauseTime = LocalStorage.get(LocalStorageKey.APP_PAUSE_TIME);
                let subTime = Date.now() - pauseTime;
                if (subTime > (1000 * 60 * 10)) {
                    location.reload();
                }
            }
        });


    }

    update(deltaTime: number) {

    }

    onDestroy() {

    }
}

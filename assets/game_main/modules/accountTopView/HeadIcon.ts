import { Prefab } from 'cc';
import { instantiate } from 'cc';
import { UITransform } from 'cc';
import { Color } from 'cc';
import { SpriteFrame } from 'cc';
import { Vec3 } from 'cc';
import { _decorator, Component, Sprite, log } from 'cc';
import { PrefabId } from 'common/data/config/PrefabConfig';
import { PrefabCache } from 'common/utils/PrefabCache';
import { Utils } from 'framework/utils/Utils';

const { ccclass, property } = _decorator;

@ccclass('HeadIcon')
export class HeadIcon extends Component {

    private spHead = null;
    private spHeadFrame = null;
    private static normalColor = new Color(255,255,255)
    private static grayColor = new Color(124,124,124)

    __preload() {
        PrefabCache.instance.getPrefabAsyn(PrefabId.HEAD_ICON,(p)=>{
            this.initUI(p)
          })
    }

    update(deltaTime: number) {
        
    }

    initUI(p:Prefab) {
        let item = instantiate(p);
        this.node.addChild(item);
        this.spHead = item.getChildByName('spHead').getComponent(Sprite)
        this.spHeadFrame = item.getChildByName('spHeadFrame').getComponent(Sprite)
        
        let min =  (this.node.getWidth()/item.getWidth())
        item.scale = new Vec3(min, min, min)
    }

    //纯展示，无交互
    async updateHead(remoteUrl?,frameUrl?) {
        // remoteUrl = "https://byheadpic-static.boyaagame.com/avatar2/photo98/79/34a92_791571381629.jpg";
        if (!this.spHead) {
            let p = await PrefabCache.instance.getPrefab(PrefabId.HEAD_ICON)
            this.initUI(p)
        }
        // if (remoteUrl) {
            Utils.loadHeadUrl(this.spHead,remoteUrl)
            this._remoteHeadUrl = remoteUrl;
        // }

        if (frameUrl) {
            Utils.loadSpriteFromUrl(this.spHeadFrame,frameUrl)
        }
    }

    async hideFrame() {
        if (!this.spHeadFrame) {
            let p = await PrefabCache.instance.getPrefab(PrefabId.HEAD_ICON)
            this.initUI(p)
        }
        this.spHeadFrame.node.active = false
    }

    async setGray(isGray: boolean) {
        if (!this.spHead) {
            let p = await PrefabCache.instance.getPrefab(PrefabId.HEAD_ICON)
            this.initUI(p)
        }
        this.spHead.color = isGray ? HeadIcon.grayColor : HeadIcon.normalColor
    }


    private _remoteHeadUrl: string;
    /** 获取当前玩家头像，用于个人信息弹框头像，为了快速展示 */
    public get remoteHeadSprite(): SpriteFrame {
        if (Utils.string_isHttp(this._remoteHeadUrl)) {
            return this.spHead.spriteFrame;
        }
    }


}



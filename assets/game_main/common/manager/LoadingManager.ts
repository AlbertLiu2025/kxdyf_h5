import { Tween } from "cc";
import { Color, Node, Sprite, TweenEasing, instantiate, tween } from "cc";
import { PersistRoot } from "common/component/PersistRoot";
import { ViewOrder } from "common/consts/ClientConst";
import { PrefabId } from "common/data/config/PrefabConfig";
import { PrefabCache } from "common/utils/PrefabCache";

export class LoadingManager {
    static msgList: Array<string> = [];
    static showing: boolean;
    static loadingView: Node;
    static color1 = new Color(255,255,255,255)
    static color2 = new Color(255,255,255,124)
    static startTime: number;
    static isShowHideAinm = false
    static async showLoading(isBlack=false) {
        if (this.showing) return
        this.startTime = new Date().getTime()
        this.showing = true
        let loadingView = await this.getLoadingView()
        loadingView.active = this.showing
        let mask = loadingView.getChildByName("mask")
        mask.getComponent(Sprite).color   = isBlack ? this.color1 : this.color2
        loadingView.getComponent(Sprite).color = new Color(255,255,255,255)
    }

    static async hideLoading(forceHide=false ,needAinm = false) {
        if ((!this.showing) || (this.isShowHideAinm && !forceHide)) return
        
        let dt = new Date().getTime() - this.startTime
        let t = 800 - dt
        if (t > 0 && !forceHide) {
            await this.sleep(t)
        }

        if (this.loadingView && this.loadingView.isValid) {
            if(needAinm && !forceHide){
                this.isShowHideAinm = true
                Tween.stopAllByTarget(this.loadingView.getComponent(Sprite))
                this.loadingView.getComponent(Sprite).color = new Color(255,255,255,255)
                //渐隐
                tween(this.loadingView.getComponent(Sprite))
                .to(0.6, {color: new Color(255,255,255,0)}, {easing: "linear" as TweenEasing})
                .call(() => {
                    this.isShowHideAinm = false
                    if (this.loadingView && this.loadingView.isValid){
                        this.loadingView.getComponent(Sprite).color = new Color(255,255,255,255)
                        this.loadingView.active = false
                        this.showing = false
                    }
                }).start()
            }else{
                Tween.stopAllByTarget(this.loadingView.getComponent(Sprite))
                this.isShowHideAinm = false
                this.showing = false
                this.loadingView.active = false
            }
        }
    }

    static sleep(t: number) {
        return new Promise<void>((resolve, reject) => {
            tween(this)
            .delay(t/1000)
            .call(()=>{
                resolve()
            })
            .start()
        })
    }

    private static async getLoadingView(): Promise<Node> {
        let parentNode = PersistRoot.persistRoot
        if (!this.loadingView) {
            this.loadingView = instantiate(await PrefabCache.instance.getPrefab(PrefabId.LOADING))
            parentNode.insertChild(this.loadingView, ViewOrder.Loading)
        }
        return this.loadingView
    }

}
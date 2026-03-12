import { _decorator, AssetManager, assetManager, Component, director, Node, SceneAsset } from 'cc';
import { HotUpdateEvent } from './hotupdate/HotUpdateEvent';
import { HotUpdateCtrl } from './hotupdate/HotUpdateCtrl';
import { GameConst } from './config/GameConst';
import { JSB, NATIVE } from 'cc/env';
import { Label } from 'cc';
import { native } from 'cc';
import { SceneManager } from 'common/base/SceneManager';
const { ccclass, property } = _decorator;

@ccclass('HallUpdateCtrl')
export class HallUpdateCtrl extends Component {
    static checkGame(arg0: string) {
        throw new Error('Method not implemented.');
    }
    subGameHotUpdateCtrls: { [key: string]: HotUpdateCtrl } = {};
    _loadingSubGame: string = "";

    // @property(Label)
    // remoteAssets: Label

    private _updateRate : Function = null;
    private _updateFinish : Function = null;
    private _checkVersion : Function = null;

    start() {
        // if (NATIVE) {
        //     this.remoteAssets.string = native.fileUtils.getWritablePath() + "game-remote-asset/"
        // } else {
        //     this.remoteAssets.string = "Hello"
        // }
    }


    protected onEnable(): void {
        director.on(HotUpdateEvent.HotUpdateRate, this.onHotUpdateRate, this)
        director.on(HotUpdateEvent.HotUpdateFinish, this.onHotUpdateFinish, this)
        director.on(HotUpdateEvent.CheckVersionResult, this.onCheckVersionResult, this)
    }
    update(deltaTime: number) {
    }

    onEnterGame(subGameName:string, params:any) {
        SceneManager.runSceneByBundle(subGameName,subGameName,params);
    }

    /**
     * 热更新版本检查结果
     */
    async onCheckVersionResult(subGameName: string, newVersionFoud: boolean) {
       // this.loadingSubGame = "";
       console.log('-------CheckVersionResult-------', subGameName, newVersionFoud)

       this._checkVersion && this._checkVersion(subGameName,newVersionFoud);
        if (newVersionFoud) {
            // this.hotupdateCtrl && this.hotupdateCtrl.hotUpdate();
            let ctrl = await this.getSubGameHotUpdateCtrl(subGameName)
            ctrl.hotUpdate()
        } else {
            this._enterGame(subGameName)
          //  this.subGameHotUpdateCtrls[subGameName] = null
        }
    }

    async goUpdate(subGameName: string){
        let ctrl = await this.getSubGameHotUpdateCtrl(subGameName)
        ctrl.hotUpdate()
    }

    /**
     * 热更进度回调
     */
    onHotUpdateRate(subGameName: string, rate: number) {
        this._updateRate && this._updateRate(subGameName,rate);
    }

    /**
     * 更新完成
     */
    onHotUpdateFinish(subGameName: string, success: boolean) {
        this._updateFinish && this._updateFinish(subGameName,success);
        this._enterGame(subGameName);
    }

    async getSubGameHotUpdateCtrl(subGameName: string) {
        let ctrl = this.subGameHotUpdateCtrls[subGameName];
        if (!ctrl) {
            ctrl = new HotUpdateCtrl();
            let packageUrl = `${GameConst.serverip}/${subGameName}/`
            await ctrl.init(subGameName, packageUrl)
        }
        return ctrl
    }

    public async checkGame(subGameName: string , param:any) {
        if (!NATIVE || !JSB || !GameConst.isUpdate) {
            this.onEnterGame(subGameName,param);
            return
        }
        this._loadingSubGame = subGameName

        let ctrl = await this.getSubGameHotUpdateCtrl(subGameName)
        ctrl.checkUpdate();
    }

    public async setEventCallback(updateRate,updateFinish,checkVersion){
        this._updateRate = updateRate;
        this._updateFinish = updateFinish;
        this._checkVersion = checkVersion;
    }


    private async _enterGame(subGameName: string) {
        let ctrl = await this.getSubGameHotUpdateCtrl(subGameName)
        console.log('-------StorePath-------', ctrl.getStorePath())
         assetManager.loadBundle(ctrl.getStorePath() + `/assets/${subGameName}`, (err, bundle: AssetManager.Bundle) => {
             if (err) {
                 console.log(err)
                 return
                 // throw err;
             }
             bundle.loadScene(subGameName, (err, sceneAsset: SceneAsset) => {
                 if (err) {
                     console.log(err)
                     return
                 }
                 director.runScene(sceneAsset, null, () => {
                     console.log(`enter ${subGameName} success`)
                 })
             })
         })
     }

    protected onDisable(): void {
        director.targetOff(this)
    }
}

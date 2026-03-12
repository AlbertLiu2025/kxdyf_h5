import { _decorator, Component, director, game, Node } from 'cc';
import { JSB, NATIVE } from 'cc/env';
import { HotUpdateCtrl } from './hotupdate/HotUpdateCtrl';
import { GameConst } from './config/GameConst';
import { HotUpdateEvent } from './hotupdate/HotUpdateEvent';
import { Label } from 'cc';
import { ProgressBar } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('UpdateLoading')
export class UpdateLoading extends Component {
    @property(Label)
    tipLabel:Label = null;

    @property(ProgressBar)
    updateProBar:ProgressBar = null;

    private hotupdateCtrl: HotUpdateCtrl = null

    private isUpdateEnd:boolean = false;
    async start() {
        if (!NATIVE || !JSB || !GameConst.isUpdate) {
            this._enterHall()
            return
        }

        director.on(HotUpdateEvent.HotUpdateRate, this.onHotUpdateRate, this);
        director.on(HotUpdateEvent.HotUpdateFinish, this.onHotUpdateFinish, this);
        director.on(HotUpdateEvent.CheckVersionResult, this.onCheckVersionResult, this);

        this.hotupdateCtrl = new HotUpdateCtrl()
        let packageUrl = `${GameConst.serverip}/main/`
        await this.hotupdateCtrl.init("main", packageUrl)
        this.hotupdateCtrl.checkUpdate()

        this.tipLabel.string = '检测更新...';
    }

    /**
     * 热更新版本检查结果
     */
    onCheckVersionResult(name: string, newVersionFoud: boolean) {
        console.log(`CheckVersionResult: ${name}, ${newVersionFoud}`)
        if (newVersionFoud) {
            this.hotupdateCtrl && this.hotupdateCtrl.hotUpdate();
        } else {
            this._enterHall();
        }
    }

    /**
     * 热更进度回调
     */
    onHotUpdateRate(name: string, rate: number) {
        this.tipLabel.string = '更新进度...' + Math.floor(rate*100) + "%";
        this.updateProBar.progress = rate;
    }

    /**
     * 更新完成
     */
    onHotUpdateFinish(name: string, success: boolean) {
        if (success) {
            console.log("========onHotUpdateFinish======", name)
            setTimeout(() => {
                game.restart()
            }, 500)
        } else {  // 热更失败
            this.tipLabel.string = '更新失败...';
            this._enterHall()
        }
    }

    update(deltaTime: number) {
    }

    private _enterHall() {
        this.isUpdateEnd = true;
    }

    getIsUpdateEnd(){
        return this.isUpdateEnd;
    }

    protected onDestroy(): void {
        director.targetOff(this)
        this.hotupdateCtrl && this.hotupdateCtrl.destory()
    }
}

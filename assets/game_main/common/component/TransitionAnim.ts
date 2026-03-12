import { Color } from "cc";
import { log } from "cc";
import { CCString } from "cc";
import { CCBoolean } from "cc";
import { TweenEasing } from "cc";
import { UIOpacity } from "cc";
import { easing } from "cc";
import { Component, Enum, Node, Vec3, Widget, _decorator, tween } from "cc";

const { ccclass, property } = _decorator;

export enum TransitionType {
    CENTER_EXPAND, // 中间缩放进入 退出
    RIGHT_IN, // 右侧滑入
    LEFT_IN, // 左侧滑入
}


@ccclass('TransitionAnim')
export class TransitionAnim extends Component {

    @property(Node)
    private target: Node = null; // 玩法

    // 是否有输入框
    @property({ visible:true })
    private hasEditBox:boolean = false;

    @property({ type: Enum(TransitionType), tooltip: "弹窗显示动画" })
    public animType: TransitionType = TransitionType.CENTER_EXPAND;

    @property( {visible:true, tooltip: "弹窗显示动画内置缓动函数名"})
    private easeIn: string = 'linear';

    @property( {visible:true, tooltip: "弹窗关闭动画内置缓动函数名"})
    private easeOut: string = 'linear';

    

    private declare rawData:any;

    private playHasEditBoxEnterAnim() {
        let newColor =new Color(0,0,0,0);
        newColor.a = 0
        tween(newColor)
        .to(0.15, { r: 255, g: 255, b: 255, a: 255 }, { onUpdate:() => {
            let s = newColor.a/255
            s = easing.backOut(s);
            log(s)
            this.node.scale = new Vec3(s, s, s);
            }
        })
        .start();
    }

    private playNormalAnim() {
        // let min = 0.1;
        // this.target.setPosition(this.rawData)
        // this.target.scale = new Vec3(min, min, min);
        // tween(this.target)
        // .to(0.15, {scale: Vec3.ONE}, {easing: this.easeIn as TweenEasing})
        // .start();

        let min = 0.8;
        this.target.setPosition(this.rawData)
        this.target.scale = new Vec3(min, min, min);
        tween(this.target)
        .to(0.15, {scale: Vec3.ONE}, {easing: this.easeIn as TweenEasing})
        .start();
    }


    private playEnterAnim() {
        if (this.target) {
            if (this.animType === TransitionType.CENTER_EXPAND) {
                if(this.hasEditBox) {
                    this.playHasEditBoxEnterAnim()
                } else {
                    this.playNormalAnim()
                }
                
            } else if(this.animType === TransitionType.RIGHT_IN){
                let position = this.rawData
                let width = this.target.getWidth()
                this.target.setPosition(new Vec3(width, position.y, position.z))
                tween(this.target)
                .to(0.15, {position: position}, {easing: this.easeIn as TweenEasing})
                .start();
            } else if(this.animType === TransitionType.LEFT_IN){
                let position = this.rawData
                let width = this.target.getWidth()
                let pWidth = this.target.parent.getWidth()
                let pAnchortX = this.target.parent.getAnchorPoint().x
                let x = -width + width * this.target.getAnchorPoint().x - pWidth*pAnchortX
                this.target.setPosition(new Vec3(x, position.y, position.z))
                tween(this.target)
                .to(0.15, {position: position}, {easing: this.easeIn as TweenEasing})
                .start();
            }
        }
    }

    showEnter() {
        this.hideTarget()
        this.scheduleOnce(()=>{
            this.showTarget()
            this.rawData = this.rawData ?? this.target.getPosition()
            this.playEnterAnim()
        })
    }

    hideTarget() {
        let opacity = this.target.getComponent(UIOpacity)
        if (!opacity) {
            opacity = this.target.addComponent(UIOpacity)
        }
        opacity.opacity = 0
    }

    showTarget() {
        let opacity = this.target.getComponent(UIOpacity)
        if (!opacity) {
            opacity = this.target.addComponent(UIOpacity)
        }
        opacity.opacity = 255
    }

    showExit() {
        this.rawData = this.rawData ?? this.target.getPosition()
        return new Promise<void>((resolve, reject) => {
            if (this.target) {
                if (this.animType === TransitionType.CENTER_EXPAND) {
                    if(this.hasEditBox) {
                        resolve()
                    } else {
                        let min = 0.1;
                        tween(this.target)
                        .to(0.135, {scale: new Vec3(min, min)}, {easing: this.easeOut as TweenEasing})
                        .call(()=>{
                            resolve()
                        })
                        .start();
                    }


                } else if (this.animType === TransitionType.RIGHT_IN) {
                    let position = this.rawData
                    let width = this.target.getWidth()
                    tween(this.target)
                    .to(0.15, {position: new Vec3(width, position.y, position.z)}, {easing: this.easeOut as TweenEasing})
                    .call(() => {
                        resolve();
                    })
                    .start();
                } else if (this.animType === TransitionType.LEFT_IN) {
                    let position = this.rawData
                    let width = this.target.getWidth()
                    let pWidth = this.target.parent.getWidth()
                    let pAnchortX = this.target.parent.getAnchorPoint().x
                    let x = -width + width * this.target.getAnchorPoint().x - pWidth*pAnchortX
                    tween(this.target)
                    .to(0.15, {position: new Vec3(x, position.y, position.z)}, {easing: this.easeOut as TweenEasing})
                    .call(() => {
                        resolve();
                    })
                    .start();
                }
            } else {
                resolve()
            }
        })
    }


}
import { Color } from 'cc';
import { _decorator, Label, math, Node, Sprite, tween, Vec3, log } from 'cc';
import { BaseView } from 'common/base/BaseView';
const { ccclass, property } = _decorator;


enum AnimStatus {
    Idle,
    Holding,
    Exiting,
}

@ccclass('ToastView')
export class ToastView extends BaseView {

    @property(Sprite)
    private m_SpriteBackground: Sprite | null = null; // 背景

    @property(Label)
    private m_LabelText: Label | null = null; // 
    rawPosition: Vec3;
    updatePosition: Vec3;
    status: number = AnimStatus.Idle;
    times: number = 0;
    updateColor: Color;
    resolve: (value: void | PromiseLike<void>) => void;

    protected onLoad(): void {
        this.rawPosition = this.m_SpriteBackground.node.position.clone();
        this.updatePosition = this.m_SpriteBackground.node.position.clone();
        this.updateColor = this.m_SpriteBackground.color.clone();
    }

    show(msg:string) {
        return new Promise<void>((resolve, reject) => {
            
            this.node.active = true
            this.m_LabelText.string = msg;
            
            if (!this.m_SpriteBackground.node.active) {
                this.m_SpriteBackground.node.active = true;
            }
            
            this.m_SpriteBackground.node.position = this.rawPosition.clone();
            this.updateColor.a = 255
            this.m_SpriteBackground.color = this.updateColor;

            this.status = AnimStatus.Holding
            this.times = 0
            this.resolve = resolve
        })
    }

    protected update(deltaTime: number): void {
        if (this.status == AnimStatus.Holding) {
            this.times += deltaTime
            if (this.times > 3) {
                this.times = 0
                this.status = AnimStatus.Exiting
            }
        } else if (this.status == AnimStatus.Exiting) {
            this.times += deltaTime
            let percent = this.times/0.5
            percent = Math.min(percent, 1)
            this.updateColor.a = math.lerp(255, 0, percent)
            this.m_SpriteBackground.color = this.updateColor

            this.updatePosition.y = math.lerp(this.rawPosition.y, this.rawPosition.y+30, percent)
            this.m_SpriteBackground.node.position = this.updatePosition
            if (percent == 1) {
                this.status = AnimStatus.Idle
            }
        } else if (this.status == AnimStatus.Idle) {
            this.node.active = false
            this.resolve()
        }
    }

}

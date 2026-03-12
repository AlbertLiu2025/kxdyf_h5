import { _decorator, Component, Node,Animation, log } from 'cc';
import { TransitionAnim } from './TransitionAnim';
const { ccclass, property } = _decorator;


@ccclass('AutoSwitchActive')
export class AutoSwitchActive extends Component {
    start() {

    }

    update(deltaTime: number) {

    }

    switchActive() {
        this.node.active = !this.node.active
    }
    
    switchToInActive() {
        this.node.active = false
    }
    
    switchToActive() {
        this.node.active = true
    }

    playShowAnim() {
        let trasAnim = this.getComponent(TransitionAnim)
        if (trasAnim) {
            this.node.active = true
            trasAnim.showEnter()
            return
        }
        let anim:Animation = this.getComponent(Animation)
        if (!anim) return
        anim.play("show")
    }

    async playHideAnim() {
        let trasAnim = this.getComponent(TransitionAnim)
        if (trasAnim) {
            await trasAnim.showExit()
            this.node.active = false
            return
        }
        let anim:Animation = this.getComponent(Animation)
        if (!anim) return
        anim.play("hide")
    }

}
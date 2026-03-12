import { tween } from 'cc';
import { UIOpacity } from 'cc';
import { Layout } from 'cc';
import { TweenEasing } from 'cc';
import { Vec3 } from 'cc';
import { Label } from 'cc';
import { _decorator, Component, Node } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('chatText')
export class chatText extends Component {
    @property(Label)
    lbl_text:Label = null;


    @property(Layout)
    lyt_bg:Layout = null;

    start() {

    }

    show( msg:string ){
        this.lbl_text.string = msg;

        this.lbl_text.updateRenderData();
        this.lyt_bg.updateLayout();

        this.scheduleOnce(()=>{
            this.fadeOut();
        },2)
    }

    fadeOut(){
        if(!this.node.isValid)
            return

        tween(this.node)
        .to(0.12, {scale: new Vec3(0.8, 0.8)}, {easing: 'linear' as TweenEasing})
        .start();

        tween(this.node.getComponent(UIOpacity))
        .to(0.12, {opacity:50})
        .call(()=>{
            if(this.node.isValid)
            this.node.destroy();
        })
        .start()

    }
}



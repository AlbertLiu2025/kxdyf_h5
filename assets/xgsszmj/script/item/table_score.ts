import { Color } from 'cc';
import { Vec3 } from 'cc';
import { TweenEasing } from 'cc';
import { tween } from 'cc';
import { Label } from 'cc';
import { _decorator, Component, Node } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('table_score')
export class table_score extends Component {

    @property(Label)
    lbl_score:Label = null;

    showScore( score: number,callback:Function){
        let signed = score > 0 ? "+" : '';
        let color:Color = score > 0 ? new Color(255,238,53) : new Color(130,130,110);
        this.lbl_score.string  = signed + score;
        this.lbl_score.color = color;

        let min = 0.8;
        this.node.scale = new Vec3(min, min, min);
        tween(this.node)
        .to(0.15, {scale: Vec3.ONE}, {easing: 'linear' as TweenEasing})
        .delay(1)
        .to(0.135, {scale: new Vec3(min, min)}, {easing: 'linear' as TweenEasing})
        .call(()=>{
            callback && callback();
            console.log("showScore end~~~")
        })
        .start();
    }
}



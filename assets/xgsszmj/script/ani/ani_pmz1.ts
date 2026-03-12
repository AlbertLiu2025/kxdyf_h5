import { sp } from 'cc';
import { _decorator, Component, Node } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('ani_pmz1')
export class ani_pmz1 extends Component {
    private ske_com:sp.Skeleton = null;


    protected onLoad(): void {
        this.ske_com = this.node.getComponent(sp.Skeleton)
    }

    playAni( name: string , endCall:Function){
        if(!name)
            return
        console.log("playAni:",name);
        this.ske_com.clearAnimations();
        this.ske_com.setAnimation(0, name , false);
        this.ske_com.setCompleteListener(()=>{
            endCall && endCall()
        })
    }
}



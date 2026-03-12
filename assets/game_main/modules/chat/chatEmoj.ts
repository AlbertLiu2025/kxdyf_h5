import { sp } from 'cc';
import { _decorator, Component, Node } from 'cc';
import { Utils } from 'framework/utils/Utils';
import { customFaceConst, IEMOJICONSTp, vipFaceConst } from 'modules/chat/ChatLayer';
const { ccclass, property } = _decorator;

@ccclass('chatEmoj')
export class chatEmoj extends Component {

    @property(sp.Skeleton)
    ske_face: sp.Skeleton = null;

    private _customFaceArr: IEMOJICONSTp[] = [];
    private _vipFaceArr: IEMOJICONSTp[] = [];

    start() {

    }

    changeEmojConsArr(customFaceArr, vipFaceArr = []) {
        this._customFaceArr = customFaceArr;
        this._vipFaceArr = vipFaceArr;
    }

    async show(faceValue: number, vipType: number, isDestroy: boolean = true) {

        let path = 'res/emojani/'

        let find = this.findPath(faceValue, vipType);

        if (!find) {
            console.error('can not find face:', faceValue.toString(16))
            return
        }
        path += find.aniName;

        let ani = await Utils.loadSpineAsync('resources', path);
        ani.addRef();
        this.ske_face.skeletonData = ani;

        this.ske_face.clearAnimations();
        this.ske_face.setAnimation(0, 'animation', true);

        this.ske_face.setCompleteListener(() => {

        })

        if (isDestroy) {
            this.scheduleOnce(() => {
                ani.decRef();
                this.node.destroy();
            }, 2)
        }

    }


    findPath(faceValue: number, vipType: number) {
        let arr: IEMOJICONSTp[] = [];
        if (vipType == 2) {
            arr = this._vipFaceArr.length > 0 ? this._vipFaceArr : vipFaceConst;
        } else {
            arr = this._customFaceArr.length > 0 ? this._customFaceArr : customFaceConst;
        }
        return arr.find(item => item.index == faceValue)
    }

    update(deltaTime: number) {

    }
}



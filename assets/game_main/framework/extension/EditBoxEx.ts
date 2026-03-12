
import { View } from "cc";
import { Vec3 } from "cc";
import { EditBox, Size, UITransform, Vec2 } from "cc";

let old_init = EditBox._EditBoxImpl.prototype.init;
EditBox._EditBoxImpl.prototype.init = function(...args): void {
    old_init.apply(this,args);
    View.instance.on('update-resize', this._resize, this);
}


let old_clear = EditBox._EditBoxImpl.prototype.clear;
EditBox._EditBoxImpl.prototype.clear = function(): void {
    View.instance.off('canvas-resize', this._resize, this);
    View.instance.off('update-resize', this._resize, this);
    old_clear.apply(this);
}



export { };

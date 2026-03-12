
import { Vec3 } from "cc";
import { Node, Size, UITransform, Vec2 } from "cc";

Node.prototype.setAnchorPoint = function(x,y): void {
    let tsf: UITransform = this.getComponent(UITransform)
    tsf?.setAnchorPoint(new Vec2(x, y))
}

Node.prototype.getAnchorPoint = function(): Vec2 {
    let tsf: UITransform = this.getComponent(UITransform)
    return tsf?.anchorPoint
}
Node.prototype.setContentSize = function(sizeOrWidth: Size|number, height?:number) {
    if(typeof sizeOrWidth === 'number') {
        let tsf: UITransform = this.getComponent(UITransform)
        tsf?.setContentSize(new Size(sizeOrWidth, height))
    } else {
        let tsf: UITransform = this.getComponent(UITransform)
        tsf?.setContentSize(sizeOrWidth)
    }
}

Node.prototype.getContentSize = function(): Size {
    let tsf: UITransform = this.getComponent(UITransform)
    return tsf?.contentSize

}

Node.prototype.setWidth = function(width: number) {
    let tsf: UITransform = this.getComponent(UITransform)
    tsf?.contentSize?.set(width, tsf.contentSize.height)
}

Node.prototype.getWidth = function():number {
    return this.getComponent(UITransform)?.contentSize?.width
}

Node.prototype.setHeight = function(height: number) {
    let tsf: UITransform = this.getComponent(UITransform)
    tsf?.contentSize?.set(tsf.contentSize.width, height)
}

Node.prototype.getHeight = function():number {
    return this.getComponent(UITransform)?.contentSize?.height
}
Node.prototype.setX = function(x:number) {
    this.position = new Vec3(x, this.getY(), this.position.z)
}
Node.prototype.getX = function():number {
    return this.position?.x
}
Node.prototype.setY = function(y:number) {
    this.position = new Vec3(this.getX(), y, this.position.z)
}
Node.prototype.getY = function():number {
    return this.position?.y
}

// Object.defineProperty(Node.prototype, Node.prototype.width, {
//     configurable: true,
//     enumerable: true,
//     set(value) {
//         let tsf: UITransform = this.getComponent(UITransform)
//         tsf?.contentSize?.set(value, tsf.contentSize.height)
//     },
//     get() {
//        return this.getComponent(UITransform)?.contentSize?.width
//     }
// })


// Object.defineProperty(Node.prototype, Node.prototype.height, {
//     configurable: true,
//     enumerable: true,
//     set(value) {
//         let tsf: UITransform = this.getComponent(UITransform)
//         tsf?.contentSize?.set(tsf.contentSize.width, value)
//     },
//     get() {
//         return this.getComponent(UITransform)?.contentSize?.height
//     }
// })
export { };

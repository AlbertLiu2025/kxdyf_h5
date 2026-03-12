
import { Label, Size, UITransform, Vec2 } from "cc";
import { Utils } from "framework/utils/Utils";

Label.prototype.setMoney = function(money: number, limitLenth=6, prefix=""): void {
    this.string = prefix + Utils.formatMoney(money, limitLenth)
}

Label.prototype.setNick = function(name: string, maxWidth:number, withoutSuffix: boolean = true): void {
    if ( this.overflow == Label.Overflow.NONE && maxWidth == null)
        throw Error('please change overflow or maxWidth !');
    maxWidth = maxWidth || this.node.getWidth()
    let str = Utils.string_limitLength(name,this.fontSize,maxWidth,withoutSuffix)
    this.string = str
}

export { };
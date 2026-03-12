import { Color, Sprite, UITransform, Vec3, Node, Label } from "cc";
import { ImageAsset, warn, Texture2D, assetManager, SpriteFrame } from "cc";


export class CocosUtility {

    // 添加黑色蒙层
    public static AddBlackMask(sp: Sprite) {
        sp.color = new Color(100, 100, 100, 255);
    }

    // 移除黑色蒙层
    public static RemBlackMask(sp: Sprite) {
        sp.color = new Color(255, 255, 255, 255);
    }

    public static RenderChildrenInRectangle(visibleRect: UITransform, children: Node[]) {
        let box = visibleRect.getBoundingBox();
        let worldPos = visibleRect.node.parent.getComponent(UITransform).convertToWorldSpaceAR(new Vec3(box.x, box.y, 0));
        box.x = worldPos.x;
        box.y = worldPos.y; // 裁剪区在世界坐标系下的Rect
        children.forEach((child) => {
            let itemBox = child.getComponent(UITransform).getBoundingBox();
            let itemWorldPos = child.parent.getComponent(UITransform).convertToWorldSpaceAR(new Vec3(itemBox.x, itemBox.y, 0));
            itemBox.x = itemWorldPos.x;
            itemBox.y = itemWorldPos.y; // item在世界坐标系下的Rect
            // child.active = box.intersects(itemBox); // 经测试有异常
            let cross = box.intersects(itemBox);
            child.getComponentsInChildren(Sprite).forEach((sprite) => { sprite.enabled = cross; });
            child.getComponentsInChildren(Label).forEach((label) => { label.enabled = cross; });
        });
    }

    /** 加载远端图片 */
    public static loadUrlImage(imgUrl: string, packable?: boolean) {
        return new Promise<SpriteFrame>((resolve, reject) => {
            if (!CocosUtility.isStrHttp(imgUrl)) {
                resolve(null);
                return;
            }
            assetManager.loadRemote<ImageAsset>(imgUrl, {ext:'.png'}, function (err, imageAsset) {
                if (!!err) {
                    warn("loadSpriteFromUrl err", err, imgUrl);
                    resolve(null);
                    return;
                }
                let texture = new Texture2D();
                texture.image = imageAsset;
                let spriteFrame = new SpriteFrame();
                spriteFrame.texture = texture;
                spriteFrame.packable = (packable != undefined) ? packable : false;
                resolve(spriteFrame);
            });
        });
    }

    public static isStrHttp(str: string) {
        return !!str && (str.length != 0) && /(http|https):\/\/([\w.]+\/?)\S*/ig.test(str);
    }

}
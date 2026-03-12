import { Canvas } from "cc";
import { View } from "cc";
import { Widget } from "cc";
import { director } from "cc";
import { Label, Sprite, sp,Node, Color } from "cc";

export class  NodeUtils
{
    public static setAllChildrenColor(node: Node, color: Color ) {
        let sprite = node.getComponent(Sprite)

        if(sprite !== null){
            sprite.color = color
        }
        else
        {
            let ske = node.getComponent(sp.Skeleton)
            if(ske) {
                ske.color = color
            } else {
                let label = node.getComponent(Label)
                if(label) {
                    label.color = color
                }
            }
        }
        
        let children = node.children        
        for(let i = 0; i < children.length; i++)
        {
            NodeUtils.setAllChildrenColor(children[i],color)
        }
    }

    static findCanvasNode(node: Node):Node|null {
        let children = node.children
        for(let i =0; i < children.length; i++){
            let c = children[i].getComponent(Canvas);
            if(c) {
                return children[i];
            } else {
                let node = this.findCanvasNode(children[i]);
                if(node) {
                    return node;
                }
            }
        }
        return null;
    }


    static updateAlignment (node: Node) {
        let widget: Widget = node.getComponent(Widget);
        if (widget) {
            widget.updateAlignment()
        }
    }

    static updateEditBoxs(){
         setTimeout(() => {
             View.instance.emit('update-resize');
         }, 500);
    }
}

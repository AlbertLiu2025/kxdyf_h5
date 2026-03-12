import { ResolutionPolicy } from 'cc';
import { Component, Size, UITransform, _decorator, screen, view } from 'cc';
import { LogicEvent } from 'common/event/LogicEvent';
import { EventDispatcher } from 'framework/event/EventDispatcher';
const { ccclass, property, executeInEditMode } = _decorator;

@ccclass('FullScreen')
// @executeInEditMode
export class FullScreen extends Component {

    __preload() {
        // this.enterFullScreen();
        // this.refresh()
        // screen.on("window-resize", this.refresh.bind(this), this)
    }

    protected onDestroy(): void {
        // EventDispatcher.targetOff(this)
        // screen.off("window-resize", this.refresh, this)
    }

    refresh() {
        let visibleSize = view.getVisibleSize()
        const visibleRatio = visibleSize.x/visibleSize.y
        // console.log(`visibleRatio:x${visibleSize.x} y:${visibleSize.y} visibleRatio:${visibleRatio} `)
        let windowSize = screen.windowSize;
        let winRatio = windowSize.width / windowSize.height;
        // console.log(`visibleRatio:x${windowSize.x} y:${windowSize.y} visibleRatio:${winRatio} `)

        let ts: UITransform = this.node.getComponent(UITransform)
        let size = new Size();
        if (visibleRatio > winRatio) {
            size.width = visibleSize.width;
            size.height = visibleSize.height*visibleRatio/winRatio;
            // ts.setContentSize(new Size(visibleSize.width, visibleSize.height*visibleRatio/winRatio)) //高度更高
        } else {
            size.width = visibleSize.width*winRatio/visibleRatio;
            size.height = visibleSize.height;
            // ts.setContentSize(new Size(visibleSize.width*(winRatio/visibleRatio), visibleSize.height)) //宽度更宽
        }

        // if(size.width > size.height){
        //   view.setDesignResolutionSize(1280, 720, ResolutionPolicy.SHOW_ALL);
        //   // this.node.angle = 90
        // }else{
          view.setDesignResolutionSize(720, 1280, ResolutionPolicy.SHOW_ALL);
        //   // this.node.angle = 0
        // }

        console.log("final size0:", size.width, size.height , this.node.name);

        EventDispatcher.dispatch(LogicEvent.SIZE_REFRSH,size);
        ts.setContentSize(size);
    }

    public refresh0() {
        let dr = view.getDesignResolutionSize();
        let s = screen.windowSize;
        console.log("screen size", s.width, s.height);
        let rw = s.width;
        let rh = s.height;
        let finalW = rw;
        let finalH = rh;
    
        if (rw / rh > dr.width / dr.height) {
          finalH = dr.height;
          finalW = (finalH * rw) / rh;
        } else {
          finalW = dr.width;
          finalH = (rh / rw) * finalW;
        }
    
        view.setDesignResolutionSize(dr.width, dr.height, ResolutionPolicy.SHOW_ALL);
        let cvs = this.getComponent(UITransform);
        cvs.width = finalW;
        cvs.height = finalH;
        console.log("final size", finalW, finalH);
      }

      public enterFullScreen(): Promise<any> {
        return new Promise((resolve, _) => {
          if (screen.supportsFullScreen) {
            screen.requestFullScreen().then(() => {
              // this.autoAdapterSize();
              resolve(undefined);
            });
          } else {
            // this.autoAdapterSize();
            resolve(undefined);
          }
        });
    }


}


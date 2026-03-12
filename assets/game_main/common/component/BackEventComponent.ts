/**
* 
* @FileName: BackEventComponent.ts
* @ClassName: BackEventComponent
* @Author: JanRoid
* @CreateDate: 2024-02-27 17:08
* @FilePath: ~/workspace/TexasH5/assets/game_main/common/component/BackEventComponent.ts
* @Description:  web返回键监听组件
*   通过设置浏览器会话历史实现控制返回键事件
*  
*/

import { CCBoolean } from 'cc';
import { log } from 'cc';
import { EventHandler } from 'cc';
import { _decorator, Component, Node } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('BackEventComponent')
export class BackEventComponent extends Component {

    // 是否一直控制返回键事件
    @property({visible:true, tooltip:"是否让用户一直停留在该页面"})
    private loopForever = true;

    @property({type: EventHandler, tooltip: "返回事件回调函数"})
    private delegation = new EventHandler();

    onMessage = (e: MessageEvent<any>) => {
        if ("sys_enent_back" == e.data) {
            if(this.delegation) {
                this.delegation.emit(null);
            }
            log("是否一直控制着返回键呢？" + this.loopForever)
            // loopForever 为true时，会一直控制返回键事件
            if(this.loopForever) {
                this.pushHistory();
            }
        }
    }


    start() {
        window.addEventListener("message",this.onMessage);
        this.pushHistory();
    }

    update(deltaTime: number) {
        
    }

    protected onDestroy(): void {
        window.removeEventListener("message", this.onMessage)
    }

    // 修改浏览器会话历史
    pushHistory() {
        var state = {
            title: "texas poker",
            url: "#"
        };
        window?.history?.pushState(state, "texas poker", "#");
    }
}


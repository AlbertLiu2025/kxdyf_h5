import { instantiate, Node } from "cc";
import { PersistRoot } from "common/component/PersistRoot";
import { ViewOrder } from "common/consts/ClientConst";
import { PrefabId } from "common/data/config/PrefabConfig";
import { PrefabCache } from "common/utils/PrefabCache";
import { ToastView } from "./ToastView";

export class ToastManager {
    static toastView: Node;
    static msgList: Array<string> = [];
    static showing: boolean;
    static showingMsg:string;

    static async showToast(msg?: string) {
        if (msg && msg!=this.showingMsg) {
            this.msgList.push(msg);
        }
        if (this.showing) return
        let firstMsg = this.msgList.shift();
        if (firstMsg) {
            this.showing = true
            let toastView = await this.getToastView()
            if(!toastView)
                return
            this.showingMsg = firstMsg;
            await toastView.show(firstMsg)
            this.showingMsg = "";
            this.showing = false
            this.showToast()
        }
    }

    private static async getToastView(): Promise<ToastView> {
        if (!this.toastView) {
             this.toastView = instantiate(await PrefabCache.instance.getPrefab(PrefabId.TOAST))
             if(!PersistRoot.persistRoot)
                return
             PersistRoot.persistRoot.insertChild(this.toastView, ViewOrder.Toast)
        
        }
        return this.toastView.getComponent(ToastView)
    }

}
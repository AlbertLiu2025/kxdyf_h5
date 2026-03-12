import { instantiate } from "cc"
import { PersistRoot } from "common/component/PersistRoot"
import { ViewOrder } from "common/consts/ClientConst"
import { PrefabId } from "common/data/config/PrefabConfig"
import { Localization } from "common/localization/Localization"
import { PrefabCache } from "common/utils/PrefabCache"
import { AlertDialog } from "./AlertDialog"

export enum DialogStyle {
    NO_BUTTON,
    ONE_BUTTON,
    TWO_BUTTON,
}

export class DialogManager {
    private static alertDialog: any
    private static netErrDialog: any
    private static builderParams: any = Object.create(null)

    static reset() {
        this.builderParams = Object.create(null)
        return this
    }

    static setOKCallBack(okCallBack) {
        this.builderParams.okCallBack = okCallBack
        return this
    }
    
    static setOKStr(okStr: string) {
        this.builderParams.okStr = okStr
        return this
    }
        
    static setCancelStr(cancelStr: string) {
        this.builderParams.cancelStr = cancelStr
        return this
    }
    
    static setCancelCallBack(cancelCallBack) {
        this.builderParams.cancelCallBack = cancelCallBack
        return this
    }
    
    static setTitle(title: string) {
        this.builderParams.title = title
        return this
    }
    
    static setMessage(message: string) {
        this.builderParams.message = message
        return this
    }

    static setStyle(style: DialogStyle) {
        this.builderParams.style = style
        return this
    }
    
    static enableBgClose(enabled: boolean) {
        this.builderParams.clickBgClose = enabled
        return this
    }

    static setCloseBtnShow(show: boolean) {
        this.builderParams.showCloseBtn = show;
        return this;
    }
    static async showAlert() {
        let dialog = await this.getAlertDialog()
        if(!dialog)
            return
        this.builderDialog(dialog)
        dialog.show()
    }

    static async showNetErr() {
        let dialog = await this.getNetErrDialog()
        if(!dialog)
            return
        this.builderDialog(dialog)
        dialog.message = this.builderParams.message ?? Localization.getString("str_net_err")
        dialog.show()
    }

    private static builderDialog(dialog :AlertDialog) {
        dialog.title = this.builderParams.title ?? ""
        dialog.clickBgClose = this.builderParams.clickBgClose ?? true
        dialog.message = this.builderParams.message
        dialog.okStr = this.builderParams.okStr ?? Localization.getString("confirm")
        dialog.cancelStr = this.builderParams.cancelStr ?? Localization.getString("cancel")
        dialog.showCloseBtn = this.builderParams.showCloseBtn ?? true
        let style = this.builderParams.style ?? DialogStyle.NO_BUTTON
        if (style == DialogStyle.NO_BUTTON) {
            dialog.showCancel = false
            dialog.showOK = false
        } else if (style == DialogStyle.ONE_BUTTON){
            dialog.showCancel = false
            dialog.showOK = true
            dialog.okCallBack = this.builderParams.okCallBack
        } else {
            dialog.showCancel = true
            dialog.showOK = true
            dialog.okCallBack = this.builderParams.okCallBack
            dialog.cancelCallBack = this.builderParams.cancelCallBack
        }
    }

    private static async getAlertDialog(): Promise<AlertDialog> {
        if (!this.alertDialog) {
            this.alertDialog = instantiate(await PrefabCache.instance.getPrefab(PrefabId.ALERT))
            PersistRoot.persistRoot.insertChild(this.alertDialog, ViewOrder.AlertDialog)
        }
        return this.alertDialog.getComponent(AlertDialog)
    }

    private static async getNetErrDialog(): Promise<AlertDialog> {
        if (!this.netErrDialog) {
            this.netErrDialog = instantiate(await PrefabCache.instance.getPrefab(PrefabId.ALERT))
            if(!PersistRoot.persistRoot)
                return
            PersistRoot.persistRoot.insertChild(this.netErrDialog, ViewOrder.AlertDialog)
        }
        return this.netErrDialog.getComponent(AlertDialog)
    }

}
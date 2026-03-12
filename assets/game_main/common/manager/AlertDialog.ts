import { _decorator, Button, Label, Node } from 'cc';
import { BasePopup } from 'common/base/BasePopup';
const { ccclass, property } = _decorator;

@ccclass('AlertDialog')
export class AlertDialog extends BasePopup {

    @property(Label)
    private m_LabelTitle: Label | null = null; // 标题

    @property(Label)
    private m_LabelMessage: Label | null = null; // 内容
    @property(Label)
    private okLabel: Label | null = null; //
    @property(Label)
    private cancelLabel: Label | null = null; //

    @property(Button)
    private OkBtn: Button | null = null;
    @property(Button)
    private CancelBtn: Button | null = null;

    @property(Node)
    private nodeClose: Node | null = null;

    okCallBack: any;
    cancelCallBack: any;
    clickBgClose: boolean;

    start() {

    }

    public show(): void {
        super.show()
    }

    OnClickBg(event: Event) {
        if (this.clickBgClose) {
            this.OnClickClose(event)
        }
    }

    public set showCloseBtn(show:boolean) {
        this.nodeClose.active = show;
    }

    OnClickClose(event: Event) {
        this.hidden()
        if (this.cancelCallBack) {
            this.cancelCallBack()
        }
        this.okCallBack = null
        this.cancelCallBack = null
    }

    OnClickOK(event: Event) {
        this.hidden()
        if (this.okCallBack) {
            this.okCallBack()
        }
        this.okCallBack = null
        this.cancelCallBack = null
    }

    public set showOK(isShow: boolean) {
        this.OkBtn.node.active = isShow;
    }

    public set showCancel(isShow: boolean) {
        this.CancelBtn.node.active = isShow;
    }

    public set title(value: string) {
        this.m_LabelTitle.string = value;
    }

    public get title(): string {
        return this.m_LabelTitle.string;
    }

    public set message(value: string) {
        this.m_LabelMessage.string = value;
    }

    public get message(): string {
        return this.m_LabelMessage.string;
    }

    public set okStr(value: string) {
        this.okLabel.string = value;
    }

    public get okStr(): string {
        return this.okLabel.string;
    }
    
    public set cancelStr(value: string) {
        this.cancelLabel.string = value;
    }

    public get cancelStr(): string {
        return this.cancelLabel.string;
    }
}



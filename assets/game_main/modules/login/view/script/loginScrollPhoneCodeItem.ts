import { ScrollView } from 'cc';
import { Button } from 'cc';
import { Label } from 'cc';
import { Color } from 'cc';
import { Vec3 } from 'cc';
import { instantiate } from 'cc';
import { _decorator, Component, Node } from 'cc';
import { LoginLogic } from 'modules/login/control/loginLogic';
import { kLoginDataInterface } from 'modules/login/data/LoginDataInterface';
const { ccclass, property } = _decorator;

@ccclass('loginScrollPhoneCodeItem')
export class loginScrollPhoneCodeItem extends Component {

    private m_chooseCall: Function;
    private m_deleteCall: Function;
    private m_type:number = 0;
    private m_account:string = '';

    private m_data:any = '';

    start() {

    }


    initItem(param:any){
        this.m_type = param.type;
        this.m_data = param.data;
        this.m_chooseCall = param.chooseCall;
        this.m_deleteCall = param.deleteCall;

        let lbl_code = '';
        if(this.m_type == 1){
            this.m_account = this.m_data.code;
            lbl_code =  '+' + this.m_data.code;
        }else if(this.m_type == 2){
            this.m_account = this.m_data.phone;
            lbl_code = this.m_data.zone + " " + this.m_data.phone;
        }else if(this.m_type == 3){
            this.m_account = this.m_data.email;
            lbl_code = this.m_data.email;
        }

        let isCur = param.curString == this.m_account;
        
        let lbl = this.node.getChildByName('lbl_code').getComponent(Label);
        lbl.string = lbl_code;
        lbl.color = isCur ? new Color(126,220,255,255) : new Color(255,255,255,255);

        this.node.getChildByName('btn_delete').active = this.m_type != 1;
        this.node.getChildByName('curChoose').active = isCur;
    }


    private touchPhoneCodeItem() {
        this.m_chooseCall && this.m_chooseCall(this.m_data,this.m_type);
    }

    private touchDelete(){
        kLoginDataInterface.delLoginInfoByAccount(this.m_account);
        this.m_deleteCall && this.m_deleteCall();
    }


    
    onBtn_click(event: any, data: string) {
        let name = event.target.name;

        switch (name) {
            case 'phone_code_item':
                this.touchPhoneCodeItem();
                break;
            case 'btn_delete':
                this.touchDelete();
                break;
            default:
                break;
        }
    }
}



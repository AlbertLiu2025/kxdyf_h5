import { ScrollView } from 'cc';
import { Button } from 'cc';
import { Label } from 'cc';
import { Color } from 'cc';
import { Vec3 } from 'cc';
import { instantiate } from 'cc';
import { _decorator, Component, Node } from 'cc';
import { LoginLogic } from 'modules/login/control/loginLogic';
import { kLoginDataInterface } from 'modules/login/data/LoginDataInterface';
import { loginScrollPhoneCodeItem } from './loginScrollPhoneCodeItem';
const { ccclass, property } = _decorator;

@ccclass('loginScrollPhoneCode')
export class loginScrollPhoneCode extends Component {

    @property(Node)
    n_phone_code_item: Node = null;

    @property(ScrollView)
    scroll_phone_code: ScrollView = null;

    private m_touchCodeCall: Function;
    private m_curString:string = '';

    start() {

    }
    //type 1手機區號 2 手機號  3電郵
    initCom(type:number,curString:string,chooseCall:Function,deleteCall:Function){
        let arrCode = [];

        if(type == 1){
            arrCode = [86, 852, 853, 886, 84, 62, 64, 65, 66, 81, 95, 1, 60, 855, 61, 63, 44];
        }else{
            if(type == 2){
                arrCode = kLoginDataInterface.getFillAcccountHistory('phone');
            }else if(type == 3){
                arrCode = kLoginDataInterface.getFillAcccountHistory('email');
            }
        }

        this.scroll_phone_code.content.destroyAllChildren();
        arrCode.forEach((data:any) => {
            let item = instantiate(this.n_phone_code_item)
            item.active = true;
            item.parent = this.scroll_phone_code.content;
            if(type == 1)
                data = {code:data}

            let param = {
                type : type,
                curString:curString,
                data:data,
                chooseCall:chooseCall,
                deleteCall:deleteCall
            }
            item.getComponent(loginScrollPhoneCodeItem).initItem(param)
        })

    }

    setTochCall(callback:Function){
        this.m_touchCodeCall = callback;
    }

    
    onBtn_click(event: any, data: string) {
        let name = event.target.name;
    }
}



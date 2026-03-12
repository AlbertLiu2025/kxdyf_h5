import { Color } from 'cc';
import { Label } from 'cc';
import { _decorator, Component, Node } from 'cc';
const { ccclass, property } = _decorator;

export enum E_TOGBTN_TYPE {
    ALL,
    HOUR,
    DAY,
    WEEK,
}

@ccclass('matchTogBtn')
export class matchTogBtn extends Component {
    @property(Node)
    n_line: Node = null;

    private onBtnCallBack: Function = null;

    private m_lastType = E_TOGBTN_TYPE.ALL;


    start() {
        this.syncBtnUI( E_TOGBTN_TYPE.ALL , false );
    }

    

    syncBtnUI( type:E_TOGBTN_TYPE ,needCallBack:boolean = true ) {
        if(this.m_lastType == type)
            return;

        for ( let i = 0; i < 4; i++ ) {
            let btn = this.node.getChildByName( 'btn_tog_' + i ) as Node;
            let lbl = btn.getChildByName('Label').getComponent(Label);
            lbl.color = i == type? new Color( 125, 218, 253 ) : new Color( 125, 137, 181 );

            if(i == type)
            this.n_line.setX(btn.getPosition().x);
        }

        this.m_lastType = type;

        if(needCallBack)
        this.onBtnCallBack && this.onBtnCallBack( type );
    }


    setOnBtnCallBack( callBack: Function ) {
        this.onBtnCallBack = callBack;
    }


    onBtn_click( event : any ) {

        let name = event.target.name;
        let idx = name.replace( 'btn_tog_', '' );
        if(idx == 4){
            //展示历史
        }else{
            this.syncBtnUI( parseInt( idx ) );
        }
    }
}



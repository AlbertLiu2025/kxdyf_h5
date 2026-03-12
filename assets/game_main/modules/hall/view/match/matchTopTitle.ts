import { Label } from 'cc';
import { _decorator, Component, Node } from 'cc';
import { EPAGETYPE } from 'common/config/AppConst';
import { LogicEvent } from 'common/event/LogicEvent';
import { EventDispatcher } from 'framework/event/EventDispatcher';
const { ccclass, property } = _decorator;

export enum  EMATCH_TYPE{
    HOME,
    MATCH_DAR,
    MATCH_WEEK,
    MATCH_HOUR,
}

@ccclass('matchTopTitle')
export class matchTopTitle extends Component {

    private lbl_title:Label = null;
    private m_macht_type:EMATCH_TYPE = null;
    onLoad() {
        this.lbl_title = this.node.getChildByPath("lblType").getComponent(Label);
    }

    init( title:string ,  type:EMATCH_TYPE){
        this.setTitle(title);
        this.m_macht_type = type;
    }

    private setTitle( title:string ){
        this.lbl_title.string = title;
    }

    onBtn_click(){

        if(this.m_macht_type == EMATCH_TYPE.HOME){
            EventDispatcher.dispatch(LogicEvent.HALL_GO_PAG,EPAGETYPE.MATCH)
        }else{

        }

    }
}



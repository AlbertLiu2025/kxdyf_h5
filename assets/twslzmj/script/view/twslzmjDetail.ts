import { _decorator, Component, Node } from 'cc';
import { BaseLayer } from 'common/base/BaseLayer';
import { BaseView } from 'common/base/BaseView';
const { ccclass, property } = _decorator;

@ccclass('twslzmjDetail')
export class twslzmjDetail extends BaseLayer {

    initEvents() {

    }

    protected onLoad(): void {
        super.onLoad();
    }

    start() {

    }

    onBtn_click( event ){
        let name = event.target.name;
        if(name == 'btnClose'){
            this.hidden();
        }
    }
}



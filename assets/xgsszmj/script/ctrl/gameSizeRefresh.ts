import { Size } from 'cc';
import { v3 } from 'cc';
import { log } from 'cc';
import { UITransform } from 'cc';
import { _decorator, Component, Node } from 'cc';
import { BaseView } from 'common/base/BaseView';
import { LogicEvent } from 'common/event/LogicEvent';
import { find } from 'cc';
import { xgsszmjScene } from '../xgsszmjScene';
const { ccclass, property } = _decorator;

@ccclass('gameSizeRefresh')
export class gameSizeRefresh extends BaseView {

    m_sceneCtrl:xgsszmjScene = null;
    
    private _lastLayout = false;

    initEvents(): void {
        this._eventFuncMap = {};
        this._eventFuncMap[LogicEvent.SIZE_REFRSH] = [this.onSizeRefresh, this];
    }


    start(){
        
        this.m_sceneCtrl = find('Canvas/gameLayer').getComponent(xgsszmjScene);
    }



    private onSizeRefresh(args:any){

        let size:Size = args[0];
        if(!this.m_sceneCtrl)
            return

        let isHorizontal = size.width > 1500;
        if(isHorizontal == this._lastLayout)
            return

        console.error("onSizeRefresh:" , isHorizontal , size.width)

        // this.m_sceneCtrl.handCardCtrlTs.refeshSize(isHorizontal);
        // this.m_sceneCtrl.layerCtrlTs.refeshSize(isHorizontal);
        // this.m_sceneCtrl.optCardCtrlTs.refeshSize(isHorizontal);
        // this.m_sceneCtrl.outCardCtrlTs.refeshSize(isHorizontal);
        // this.m_sceneCtrl.aniCtrlTs.refeshSize(isHorizontal);

        this._lastLayout = isHorizontal;
    }
}



import { _decorator, Button, Component, Node, Sprite } from 'cc';
import { EventDispatcher } from 'framework/event/EventDispatcher';
import { BaseView } from './BaseView';
import { PrefabCache } from 'common/utils/PrefabCache';
import { PopupInfo } from 'common/data/config/PopupConfig';
import { instantiate } from 'cc';
import { director } from 'cc';
import { Layers } from 'cc';
import { Utils } from 'framework/utils/Utils';
import { NodeUtils } from 'framework/utils/NodeUtil';
import { log } from 'cc';
import { BasePopup } from './BasePopup';
import { ViewOrder } from 'common/consts/ClientConst';
import { BaseLayer } from './BaseLayer';
import { PersistRoot } from 'common/component/PersistRoot';


const { ccclass, property } = _decorator;

@ccclass('PopupManager')
export class PopupManager  {
    static _layers = new Map()
    static _showingLayers = new Map()

    constructor() {
        
    }

    static  getLayer(popupId: number) {
        return this._layers.get(popupId);
    }

    static getParent() {
        return  NodeUtils.findCanvasNode(director.getScene())
    }

    static addLayer(popId: number,layer: BasePopup | boolean) {
        // this._layers[popId] = layer
        this._layers.set(popId,layer)
    }

    static removeLayer(layer: any) {
        this._showingLayers.delete(layer.getPopupId())
        this._layers.delete(layer.getPopupId())
    }

    static addShowingPop(layer: BasePopup) {
        this._showingLayers.set(layer.getPopupId(), layer)
    }

    static removeShowingPop(layer: any) {
        this._showingLayers.delete(layer.getPopupId())
    }

    static destroyLayer(popId: any) {
        let layer =  this._layers[popId]
        if(layer) {
            this.removeLayer(layer);
            layer.node.destroy();
        }
    }

    //是否正在展示
    static isShowing(popupId: number) {
        let layer = this._showingLayers.get(popupId);
        return layer != null
    }

    //隐藏
    static hidden(popupId: number) {
        let layer = this.getLayer(popupId);
        if(layer && layer != true){
            layer.hidden();
        }
    }

    static show(popupId: number, args:any = {}) {
        let aaa = this._layers;
        return new Promise<BasePopup>((resolve, reject) => {
            let layer = this.getLayer(popupId);
            console.log('PopupManager__show:',popupId,!!layer);
            if(layer != null){
                if(layer == true){
                    // reject("layer is not a popup")
                } else {
                    layer.show(args);
                    let node: Node = layer.node
                    node.setSiblingIndex(ViewOrder.POP)
                    resolve(layer)
                }
            } else {
                this.addLayer(popupId,true);
                let prefabId = args.prefabId;
                let bundleName = args.bundleName;
                
                if(!prefabId) prefabId = PopupInfo[popupId][0]
                if(!bundleName) bundleName = PopupInfo[popupId][1]
                let prefabPath = args.prefabPath
                if(!prefabId)
                    reject()
                PrefabCache.instance.getPrefabAsyn(prefabId,(p)=>{
                    console.log(' PrefabCache.instance.getPrefabAsyn0');
                    let node = instantiate(p);
                    this.getParent().addChild(node);
                    let basePopup = node.getComponent('BasePopup');
                    basePopup.setPopupId(popupId)
                    basePopup.show(args);
                    node.setSiblingIndex(ViewOrder.POP)
                    this.addLayer(popupId,basePopup);
                    resolve(basePopup)
                },bundleName,prefabPath)
            }
        })
    }


    static showLayer(popupId: number, args:any = {}){
        return new Promise<BaseLayer>((resolve, reject) => {
            let prefabId = args.prefabId
            let bundleName = args.bundleName
            let prefabPath = args.prefabPath
            let parent = args.parent || this.getParent();
            if(!prefabId)
                reject()
            PrefabCache.instance.getPrefabAsyn(prefabId,(p)=>{
                let node = instantiate(p);
                parent.addChild(node);
                let baseLayer = node.getComponent('BaseLayer');
                baseLayer.setPopupId(popupId)
                baseLayer.show(args);
                this.addLayer(popupId,baseLayer);
                if(args.position){
                    node.position = args.position;
                }
                resolve(baseLayer)
            },bundleName,prefabPath)
        })
    }


    static autoHidePop() {
        this._showingLayers.forEach((pop)=>{
            pop.node.active = false
        })
    }

    static autoShowPop() {
        this._showingLayers.forEach((pop)=>{
            pop.node.active = true
        })
    }

}



export const g_PopupManager = new PopupManager()



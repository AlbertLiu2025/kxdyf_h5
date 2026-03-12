import { _decorator, director,log,assetManager } from 'cc';
import { LANDER_TYPE } from 'common/consts/ServerConst';
import { LogicEvent } from 'common/event/LogicEvent';
import { HttpCmd } from 'common/net/Http/HttpCmd';
import { HttpResultData } from 'common/net/Http/HttpResultData';
import { NetManager } from 'common/net/Http/NetManager';
import { EventDispatcher } from 'framework/event/EventDispatcher';
import { Utils } from 'framework/utils/Utils';
import { SceneManager } from 'common/base/SceneManager';
import { LoadingManager } from 'common/manager/LoadingManager';
const { ccclass, property } = _decorator;

@ccclass('RoomEntranceManager')
export class RoomEntranceManager  {

    _eventFuncMap:Object = null
    private serverList = {}

    constructor() {
        this.registerEvents()
    }

    registerEvents() {
        this._eventFuncMap =  {
            [LogicEvent.ENTER_ROOM] : [this.land,this],
            [LogicEvent.ENTER_GAME_SLOT] : [this.toSlot,this],
            [LogicEvent.ENTER_HALL] : [this.toHall,this],
            [LogicEvent.ENTER_XCRASH] : [this.toXCrash,this],

        }
        EventDispatcher.registerEvent(this._eventFuncMap)
    }

    protected onDestroy(): void {
        log('RoomEntranceManager.onDestroy')
        EventDispatcher.unRegisterAllEventByTarget(this)
    }

       
    //跳转房间
    /**
     * @param roomParam   必要参数包括：
     * landType?, roomID（普通场房间需要,roomType ,landerParam
     */
    private land(args) {
        let [roomParam]  = args

        if (Utils.table_isEmpty(roomParam) || roomParam.landType == null) {
            log('RoomEntranceManager.land param error')
            return
        }
        LoadingManager.showLoading(true)
        //doland
        let landerType = roomParam.landType
        if (landerType == LANDER_TYPE.Normal) {
            this.asyncGetServerByTid(roomParam.roomID);
        }else if (landerType == LANDER_TYPE.QuickStart || landerType == LANDER_TYPE.Reconnect) {
            this.requestQuickStartInfo(roomParam.landerParam)
        }
    }

    //不同于德州,暂时只处理Roomview需要的数据
    private toRoom(data) {
        let sList = data.list[0]
        let sInfo = {
            id :        sList[0],
            tableId :    sList[1],
            ip :         sList[3],
            port :       sList[4],
        }
        let attr = data.attr ?? data?.info?.attr
        try {
            attr = JSON.parse(attr)
        } catch (error) {
            log(error)
        }
        sInfo["attr"] = attr
        sInfo['roomType'] = data.ttype ?? data?.info?.ttype
        sInfo['roomName'] = data.tname ?? data?.info?.tname
        SceneManager.toRoom(sInfo)
    }

    toSlot(themeId) {
        //进入小游戏先找server
        this.asyncSmallGameGpsList()
        //themeId 匹配server
    }

    toHall() {
        SceneManager.toHall()
    }


    toXCrash(){
        SceneManager.toXCrash()
    }






    //----------接口模块---------
    //获取德州桌子server信息
    private async asyncGetServerByTid(tid) {
        let params = {'tid': tid,uncurrent:1}
        let resultData:HttpResultData = await NetManager.doRequest(HttpCmd.GetServerByTid, params)
        if (resultData.isSuccess && resultData.resultCode == 0) {
            let response = resultData.response;
            if (!Utils.table_isEmpty(response.list)) {
                this.toRoom(response)
            } else {
                LoadingManager.hideLoading()
            }
        } else {
            LoadingManager.hideLoading()
        }
    }

    private async requestQuickStartInfo(params) {
        let resultData:HttpResultData = await NetManager.doRequest(HttpCmd.GetOneGameZone, params)
        if (resultData.isSuccess && resultData.resultCode == 0) {
            let response = resultData.response;
            log('requestQuickStartInfo-response', params,response)
            if (!Utils.table_isEmpty(response.list)) {
                this.toRoom(response)
            } else {
                LoadingManager.hideLoading()
            }
        } else {
            LoadingManager.hideLoading()
        }
    } 

    //获取小游戏服务地址
    async asyncSmallGameGpsList(callback?) {
        let params = {try:[]}
        let resultData:HttpResultData = await NetManager.doRequest(HttpCmd.DicePineappleGPS, params)
        if (resultData.isSuccess && resultData.resultCode == 0) {
            let response = resultData.response;
            log('asyncSmallGameGpsList-response', response)
	        let result = Number(response.ret)
            if (result == 1) {
                let map = {}
                function fixGpsConfig(list) {
                    if (!Utils.table_isEmpty(list)) {
                        list.forEach(v => {
                            let tmp = {
                                id :v[0],
                                ip :v[1],
                                port :v[2],
                            }
                            map[tmp.id] = tmp
                        });
                    }
                }
                fixGpsConfig(response.list)
                fixGpsConfig(response.newSlots)
                fixGpsConfig(response.newSlotsV3)
                fixGpsConfig(response.multiThemeSlots)

                log('----------requestSmallGameGpsList--',map)
                SceneManager.toSlotSeven(map[24]?map[24]: map[10])
                // g_SlotConfig:setServerList(map);
                // g_SlotConfig:formatServerData()

                
            }
        }
    }

}

export const g_RoomEntranceManager = new RoomEntranceManager()


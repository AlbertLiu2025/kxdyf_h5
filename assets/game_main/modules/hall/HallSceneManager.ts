import { _decorator, Component, log } from 'cc';
const { ccclass, property } = _decorator;
import { HttpResultData } from 'common/net/Http/HttpResultData';
import { NetManager } from 'common/net/Http/NetManager';
import { HttpCmd } from 'common/net/Http/HttpCmd';
import { TexasEntryData,SGameEntryData } from './data/RoomEntryData';
import { EventDispatcher } from 'framework/event/EventDispatcher';
import { LogicEvent } from 'common/event/LogicEvent';
import { Utils } from 'framework/utils/Utils';
import { NormalCellData } from './data/NormalCellData';
import { RoomType } from 'common/consts/ServerConst';
import { GameBroadcastData } from './data/GameBroadcastData';
import { LocalStorage } from 'framework/localStorage/LocalStorage';
import { LocalStorageKey } from 'framework/localStorage/LocalStorageKey';
import { HttpData } from 'common/net/Http/HttpData';
// import { gAccountData } from 'common/data/AccountData/AccountData';

@ccclass('HallSceneManager')
export class HallSceneManager {

    private declare static _instance: HallSceneManager;
    public static getInstance(): HallSceneManager {
        if(this._instance == null) {
            this._instance = new HallSceneManager();
        }
        return this._instance;
    }

    //数据
    texasQuickList:TexasEntryData[] = null;
    SGameEntryList:SGameEntryData[] = null;

	m_tablesInfo = {}   //{list:tables,lastIdx:lastRoomIdx} 

    getNormalData(ttype) {
        if (!Utils.table_isEmpty(this.m_tablesInfo[ttype] )){
            return this.m_tablesInfo[ttype]
        }
        // if (!Utils.table_isEmpty(gAccountData.normalList[ttype] )){
        //     return gAccountData.normalList[ttype]
        // }
        return {list:[],lastIdx:0}
    }

    applyNormalData() {
        // gAccountData.normalList = Utils.clone(this.m_tablesInfo) 
    }
   
    /*
    接口模块，后期优化
    */

    //获取快速入口数据
    async asyncGetHallInfo() {
        let params = {}
        let resultData:HttpResultData = await NetManager.doRequest(HttpCmd.getHallInfo, params)
        if (resultData.isSuccess && resultData.resultCode == 0) {
            let response = resultData.response;
            log('asyncGetHallInfo-response', response)

            let texas = [];
            let games = [];
            for (let  i:number = 0; i < response.texas.length; i++) {
                response.texas[i].pic = HttpData.cdn + response.texas[i].pic
                texas.push( new TexasEntryData(response.texas[i] ))
            }
          
            for (let  i:number = 0; i < response.games.length; i++) {
                response.games[i].pic = HttpData.cdn + response.games[i].pic
                games.push( new SGameEntryData(response.games[i]))
            }
            this.texasQuickList = texas
            this.SGameEntryList = games

            EventDispatcher.dispatch(LogicEvent.HALL_UPDATE_QUICK_VIEW,texas,games)
        }
    }

    //德州房间列表
    async asyncGetTableList(ttype:RoomType = RoomType.PRIMARYROOM, updateView = true) {
        let params = {"ttype": ttype}
        let resultData:HttpResultData = await NetManager.doRequest(HttpCmd.GetTableList, params)
        if (resultData.isSuccess && resultData.resultCode == 0) {
            let response = resultData.response;
            let list = response.list as Array<any>
            if (!Utils.table_isEmpty(list)) {
                let tables = []
                let lastTid = LocalStorage.get(LocalStorageKey.TEXAS_LAST_PLAY_TID, -1)
                let lastRoomIdx = null
                for (let i = 0; i < list.length; i++) {
                    if (list[i].tid == lastTid) {
                        lastRoomIdx = i
                    }
                    list[i].icon = HttpData.cdn + list[i].icon
                    list[i].lastTid = lastTid
                    tables.push(new NormalCellData(list[i]))
                }
                this.m_tablesInfo[ttype] = {list:tables,lastIdx:lastRoomIdx} 
                this.applyNormalData() 
                //刷新列表
                if (updateView) {
                    EventDispatcher.dispatch(LogicEvent.HALL_UPDATE_NORMAL_LIST,ttype)
                }
            }

        }
    }

    //大厅中奖记录
    async asyncGetGameBroadcast() {
        let params = {}
        let resultData:HttpResultData = await NetManager.doRequest(HttpCmd.GetGameBroadcast, params)
            if (resultData.isSuccess && resultData.resultCode == 0) {
                let response = resultData.response;
                if (!Utils.table_isEmpty(response)) {
                    let list = []
                    response.forEach(element => {
                        list.push(new GameBroadcastData(element ))
                    });
                    //刷新列表
                    EventDispatcher.dispatch(LogicEvent.HALL_UPDATE_GAME_BROADCAST,list)
                }
            }
    }
    
}



import { _decorator, director, log, assetManager } from 'cc';
import { G_GameInfo } from 'common/config/AppConst';
import { kGameData } from 'common/data/UserData/GameData';
import { LogicEvent } from 'common/event/LogicEvent';
import { LoadingManager } from 'common/manager/LoadingManager';
import { EventDispatcher } from 'framework/event/EventDispatcher';
import { kSocketManager } from 'framework/net/socket/SocketManager';
import { PopupManager } from './PopupManager';
import { PopupId } from 'common/data/config/PopupConfig';
import { match } from 'assert';
import { matchData } from '../../match/script/data/matchData';
import { Utils } from 'framework/utils/Utils';
const { ccclass, property } = _decorator;

export interface ISceneLaunchedData {
    gid?: number,//游戏gid
    isMatch?: boolean //是否比赛
    roomId?: number,
    matchId?: number,
}

@ccclass('SceneManager')
export class SceneManager {
    public static bundleName: string = '';

    constructor() {

    }

    //已配置Bundle的场景
    /**
     * 从Bundle目录动态加载场景
     * @param bundleRes Bundle资源名称
     * @param sceneName 场景名称
     * @param params 场景传参
     * @param showLoading 是否展示loading(默认true)
    */
    static runSceneByBundle(bundleRes, sceneName, params?: ISceneLaunchedData, showLoading = true) {
        if (showLoading) {
            LoadingManager.showLoading(true)
        }
        kSocketManager.startWaitMsg();

        SceneManager.bundleName = bundleRes;
        assetManager.loadBundle(bundleRes, function (err, bundle) {
            if (err) {
                kSocketManager.stopWaitMsg();
                return console.error(err);
            } else {
                console.log("_____loadScene:", sceneName)
                bundle.loadScene(sceneName, function (err, scene) {
                    console.log("_____runScene:", sceneName)
                    director.runScene(scene,
                        function onBeforeLoadScene() {
                            LoadingManager.showLoading(true)
                        }, async function OnSceneLaunched() {
                            LoadingManager.hideLoading(false, true)
                            console.log("_____runSceneOnSceneLaunched:", sceneName)
                            if (params) {
                                EventDispatcher.dispatch(LogicEvent.SCENE_TRANSFER_PARAMS, params)
                            }
                            await Utils.delayWait(100);
                            kSocketManager.stopWaitMsg();
                        });
                });
            }
        });
    }

    /**
     * 加载场景
     * @param sceneName 场景名称
     * @param params 场景传参
     * @param showLoading 是否展示loading(默认true)
    */
    static loadScene(sceneName, params?, showLoading = true) {
        if (showLoading) {
            LoadingManager.showLoading(true)
        }
        director.loadScene(sceneName,
            function onBeforeLoadScene() {
                LoadingManager.showLoading(true)
            }, function OnSceneLaunched() {
                LoadingManager.hideLoading(false, true)
                if (params) {
                    EventDispatcher.dispatch(LogicEvent.SCENE_TRANSFER_PARAMS, params)
                }
            }
        );
    }

    /**
     * 切场景传参数,暂时通过消息机制实现,继承baseScene中的OnSceneLaunched()方法
     */

    //跳转房间
    static toRoom(params?) { // ip port tid
        // assetManager.loadBundle("hall",(err, bundle)=>{
        //     if (err) {
        //         return console.error(err);
        //     }
        //     assetManager.loadBundle("chat",(err, bundle)=>{
        //         if (err) {
        //             return console.error(err);
        //         }
        //         this.runSceneByBundle('texas','Room',params)
        //     })
        // })
        console.log("跳转房间逻辑")
    }

    //跳转大厅
    static toHall(params?) {
        this.loadScene('hallScene', params, true)
    }


    static toMain(params?) {
        this.loadScene('mainScene', params, true)
    }

    //跳转xcrash
    static toXCrash(params?) {
        // this.runSceneByBundle('xcrash','XCrashScene',params)
    }

    //跳转老虎机777
    static toSlotSeven(params?) {
        // this.runSceneByBundle('slot_seven','SlotMainScene',params)
    }

    //检查是否自动进房
    static checkAutoLoginGame() {
        let hallLoginInfo = kGameData.getHallLoginInfo();
        if (hallLoginInfo) {

            let isMatch = !!hallLoginInfo.matchInfo;
            let roomId = hallLoginInfo.roomId;
            let gameId = hallLoginInfo.gameId;
            let matchId = 0;

            if (isMatch)
                matchId = hallLoginInfo.matchInfo.matchId;

            let gameCfg = null;
            if (gameId)
                gameCfg = G_GameInfo[gameId];

            let param: ISceneLaunchedData = {
                gid: gameId,
                isMatch: isMatch,
                roomId: roomId,
                matchId: matchId,
            }

            //直接进房逻辑
            if (roomId) {
                SceneManager.runSceneByBundle(gameCfg.sceneName, gameCfg.sceneName, param);
            } else if (isMatch) {
                let matchInfo = matchData.getInstance().getMathInfoById(matchId);
                if (matchInfo) {
                    //判断比赛是否已经开始
                    let now = Math.floor(new Date().getTime() / 1000);

                    console.log("比赛是否开赛：", matchInfo.stime <= now, matchInfo.stime, now)
                    if (matchInfo.stime <= now) {
                        SceneManager.runSceneByBundle(gameCfg.sceneName, gameCfg.sceneName, param);
                    } else {
                        PopupManager.show(PopupId.MATCH_JOIN_WAITING, { data: matchInfo })
                    }
                }
            }

            kGameData.setHallLoginInfo(null);
        }
    }

}

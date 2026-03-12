/**
 * 
 * @FileName: AppConst.ts
 * @ClassName: AppConst
 * @Author: xuye180
 * @CreateDate: Fri May 10 2024 15:04:03 GMT+0800 (中国标准时间)
 * @FilePath: db://assets/game_main/common/config/AppConst.ts
 * @Description: 
 * 
 */

import { kDomainMrg } from "common/data/DomainMrg";
import { sys } from "cc";


export enum EGAME_NAME {
    XGSSZMJ = 6600,
    XGPGHMJ = 6601,
    TWSLZMJ = 7500,
}


export let G_GameInfo = {
    [EGAME_NAME.XGSSZMJ] : {gameid:6600,name:'香港麻雀',sceneName:'xgsszmj'},
    [EGAME_NAME.XGPGHMJ] : {gameid:6601,name:'跑马仔',sceneName:'xgsszmj' },
    [EGAME_NAME.TWSLZMJ] : {gameid:7500,name:'台湾十六张',sceneName:'twslzmj' },
}

export interface ILoginSuccessInfo {
    /**
     * 返回状态码，通常用于判断操作是否成功。
     */
    ret?: number;

    /**
     * 游戏类型ID，标识不同的游戏。
     */
    gameType?: number;

    /**
     * 服务器唯一标识符，用于识别不同的服务器实例。
     */
    svid?: number;

    /**
     * 房间ID，标识玩家所在的房间。
     */
    roomId?: number;

    /**
     * 房间等级，可能用于区分房间的难度或类型。
     */
    roomLevel?: number;

    /**
     * 比赛信息，包含比赛相关的详细信息。
     */
    matchInfo?: {
        /**
         * 比赛的游戏类型ID。
         */
        gameId: number;
        /**
         * 比赛ID，标识不同的比赛。
         */
        matchId: number;
        /**
         * 比赛的服务器唯一标识符。
         */
        svid: number;
        /**
         * 比赛类型，可能用于区分不同类型的比赛。
         */
        matchType: number;
    };

    /**
     * 对象信息，通常是一个JSON字符串解析后的对象，包含额外的数据。
     */
    objectInfo?: any;

    /**
     * 围观者信息，包含围观者的详细信息。
     */
    onlookerInfo?: {
        /**
         * 被围观者的ID。
         */
        userId: number;
        /**
         * 被围观的游戏的gameId。
         */
        gameId: number;
        /**
         * 被围观的游戏的roomLevel。
         */
        roomLevel: number;
    };

    /**
     * 游戏模块类型，标识不同的游戏玩法类型。
     */
    gameModuleType?: number;

    /**
     * 子游戏的游戏类型ID。
     */
    gameId?: number;

    /**
     * 游戏模式，可能用于区分不同的游戏玩法。
     */
    gameMode?: number;

    /**
     * 额外标志，用于标识是否包含额外信息。
     */
    extraFlag?: number;

    /**
     * 额外信息，包含一些额外的字段。
     */
    extraInfo?: {
        /**
         * 额外的游戏类型ID。
         */
        gameType: number;
        /**
         * 额外的服务器唯一标识符。
         */
        svid: number;
        /**
         * 额外的房间ID。
         */
        roomId: number;
        /**
         * 额外的房间等级。
         */
        roomLevel: number;
    };

    /**
     * 组队匹配标志，用于标识是否需要进行组队匹配。
     */
    teamMatching?: number;

    /**
     * 组队信息，包含组队相关的详细信息。
     */
    teamInfo?: {
        /**
         * 组队游戏的游戏类型ID。
         */
        gameId: number;
        /**
         * 组队的等级ID。
         */
        levelId: number;
    };
}

export enum EAppEnvironment{
    TEST,
    READY_ONLINE,
    ONLINE,
}

export enum EPAGETYPE {
    HOME,
    MATCH,
    RANK,
    MY
}

let AppConst = {
    environment: EAppEnvironment.TEST,
    webSocketAddr: '',
    ip: '',
    port: 0,
    isShowLog: true,
    isShowTestPanel: true,

    setEnvironment(env: EAppEnvironment) {
        let data = kDomainMrg.getDomainByEnv(env);
        AppConst.environment = env;
        AppConst.webSocketAddr = data.webSocketAddr;
        AppConst.ip = data.ip;
        AppConst.port = data.port;
        sys.localStorage.setItem('environment', env.toString());
        console.log(`setEnvironment: ${env} ${AppConst.webSocketAddr} ${AppConst.ip} ${AppConst.port}`);
    },

    getLastEnvironment() :EAppEnvironment {
        let env = sys.localStorage.getItem('environment');
        if (env) {
            return parseInt(env) as EAppEnvironment;
        }
        return EAppEnvironment.TEST;
    }
}

let lastEnv = AppConst.getLastEnvironment();
let href = window.location.href;
if(href.indexOf('h5.boyaagame.com') > -1){
    AppConst.setEnvironment(EAppEnvironment.ONLINE);
    AppConst.isShowTestPanel = false;
    AppConst.isShowLog = false;
}else{
    AppConst.setEnvironment(lastEnv);
}


export default AppConst;
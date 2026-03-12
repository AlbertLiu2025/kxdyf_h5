
export enum HttpConfigContants {
	URL = 0,
	METHOD = 1,
	TYPE = 2,
    TIMEOUT = 3,
    SUPPORT_CCGATE = 4, // 是否支持ccgate，false:不支持，其他为支持
};


export enum HttpRequestType {
    POST,
    GET,
}

export enum HttpCmd {
    Test,
    BoyaaLimited, //boyaaip
    Login,
    ShopData,
    CreateOrder,
    PayHistory,
    LoginGuest,  //游客登录
    SystemInit,
    GetUserInfo,
    Register,// 注册
    SendCode, // 发送验证码
    FindPassword, // 找回密码
    ModifyUserInfo, //修改用户性别和名字
    SlotGetTheme,

    getHallInfo,
    GetTableList,
    GetServerByTid,
    DicePineappleGPS,
    GetOneGameZone,
    GetGameBroadcast,

    getDetailRank,
    setUserField,
    getChangeNameNum,
    ResourceCfg,

    GetHistoryList, // 查找牌局记录列表
    GetHistoryList2,
    GetHistoryItem, // 查找牌局记录
    GetWormChips, // 获取防桌虫筹码
}
export class HttpConfig {
    private static POST =  HttpRequestType.POST
    private static GET =  HttpRequestType.GET
    public static config = {
        [HttpCmd.Test] : [
            null,
            'Demo.test',
            this.POST,
            15,
            false
        ],

        [HttpCmd.BoyaaLimited] : [
            null,
            'Misc.limit',
            this.POST,
            15,
            false
        ],
        
        [HttpCmd.Login] : [
            null,
            'User.login',
            this.POST,
            15
        ],
        [HttpCmd.ShopData] : [
            null,
            'Payv3.getShopData',
            this.POST,
            15
        ],
        [HttpCmd.LoginGuest] : [
            null,
            'User.guest',
            this.POST,
            15
        ],
        [HttpCmd.SystemInit] : [
            null,
            'System.init',
            this.POST,
            15
        ],
        [HttpCmd.GetUserInfo] : [
            null,
            'Misc.getUserField',
            this.POST,
            15
        ],

        [HttpCmd.Register] : [
            null,
            'User.register',
            this.POST,
            15
        ],
        [HttpCmd.FindPassword] : [
            null,
            'User.find',
            this.POST,
            15
        ],
        
        [HttpCmd.SendCode] : [
            null,
            'User.sendCode',
            this.POST,
            15
        ],

        [HttpCmd.ModifyUserInfo] : [
            null,
            'User.modify',
            this.POST,
            15
        ],


        [HttpCmd.SlotGetTheme] : [
            null,
            'Slots.getTheme',
            this.POST,
            15
        ],

        [HttpCmd.getHallInfo] : [
            null,
            'Hall.getHallInfo',
            this.POST,
            15
        ],
        [HttpCmd.GetTableList] : [
            null,
            'Tables.getGameZoneTablesH5',
            this.POST,
            15
        ],
        [HttpCmd.GetServerByTid] : [
            null,
            'Tables.getServersInfoByTid',
            this.POST,
            15
        ],
        [HttpCmd.GetOneGameZone] : [
            null,
            'Tables.getOneGameZone',
            this.POST,
            15
        ],
        [HttpCmd.DicePineappleGPS] : [
            null,
            'Pineapple.gps',
            this.POST,
            15
        ],
        [HttpCmd.GetGameBroadcast] : [
            null,
            'Hall.SpeakerLists',
            this.POST,
            15
        ],
        [HttpCmd.getDetailRank] : [
            null,
            'Members.getDetailRank',
            this.POST,
            15
        ],
        [HttpCmd.setUserField] : [
            null,
            'Members.setUserField',
            this.POST,
            15
        ],
        [HttpCmd.getChangeNameNum] : [
            null,
            'Members.getChangeNameNum',
            this.POST,
            15
        ],
        [HttpCmd.CreateOrder] : [
            null,
            'Payv3.createOrder',
            this.POST,
            15
        ],
        [HttpCmd.PayHistory] : [
            null,
            'Payv3.getHistory',
            this.POST,
            15
        ],
        [HttpCmd.ResourceCfg] : [
            null,
            'Resource.getCfgList',
            this.POST,
            15
        ],

        
        [HttpCmd.GetHistoryList] : [
            null,
            'Members.getPlogs',
            this.POST,
            15
        ],
        [HttpCmd.GetHistoryList2] : [
            null,
            'Members.getCardLogs',
            this.POST,
            15
        ],
        [HttpCmd.GetHistoryItem] : [
            null,
            'Members.getOneCardLog',
            this.POST,
            15
        ],
        [HttpCmd.GetWormChips] : [
            null,
            'Tables.getWormChips',
            this.POST,
            15
        ],
    }
}

export enum xgsszmjSocketCmd{

    SERVER_BROADCAST_PLAYER_LOGIN                              = 0x100D, //广播用户登入
    SERVER_BROADCAST_PLAYER_READY                              = 0x4001, //用户准备
    ROOM_LOGIN_SUCCESS                                          = 0x1007, //登入房间成功
    SERVER_BROADCAST_PLAYER_LOGOUT                              = 0x100E, //广播用户退出
    ROOM_LOGOUT_SUCCESS                                         = 0x1008, //退出房间成功
    SERVER_BROADCAST_JIFEN_RECORD_INFO                          = 0x8001, //广播积分房数据
    ROOM_RECONNECT  = 0x1009, // 重连
   
    PACKAGE_ACK  = 0x5000, //-ack包,判断客户端发的消息是否成功
    GAME_START = 0x5002,//-广播游戏開始，数据包含 庄家座位号，两个骰子
    DEAL_CARD  = 0x5004,//-广播发手牌，数据包含 只发自己的牌，count list = {byte,...}
    GRAP_CARD  = 0x5006,//-广播抓牌，数据包含 card opcodeMapIndexList,opcodeGroups
    OUT_CARD   = 0x5008,//-广播玩家出牌，数据包含 只发自己的牌，count list = {byte,...}
    OPERATION   = 0x5010,//-广播用户进行了什么操作
    BROADCAST_GAME_SETTLE   = 0x5012,//-游戏结算
    GAME_OVER       = 0x5014,//-广播游戏结束
    BROADCAST_ROOM_INFO = 0x5016, //广播房间信息
    BROADCAST_ROOM_INFO1 = 0x3007, //广播房间信息
    BROADCAST_WAIT_HINT = 0x5018, //广播等待其他玩家操作的消息
    BROADCAST_USER_PIAO_GANG = 0x5020, //广播杠可以飘的钱数
    BROADCAST_BANKER_ACTION   = 0x5024,    // 庄家開始行动

    BROADCAST_PAOQIAN_OPTIONS     = 0x7002,  // 跑钱选项
    BROADCAST_PAOQIAN_RESULT      = 0x7004,  // 广播跑钱选择结果
    BROADCAST_FEN_ZHANG      = 0x7010,  // 广播分張
    
    BROADCAST_DINGQUE_OPTIONS = 0x7012,//广播定缺选项
    BROADCAST_DINGQUE_RESULT = 0x7014,//广播玩家定缺结果

    BROADCAST_USER_GIVE_UP =  0x7018, //认输广播
    BROADCAST_DOUBLE_CARDS   = 0x7030,//翻马
    BROADCAST_FAN_PI_GU_RESULT = 0x7016,//翻屁股
    BROADCAST_SYNC_LAIZI = 0x3046, //广播同步癞子牌
    BROADCAST_COUZHUANG = 0x3048, //广播凑庄成功
    BROADCAST_FOLDCARD = 0x3050, //广播弃牌 server change
    BROADCAST_TO_WAIT_USER_GIVE_UP = 0x3044,//广播等待玩家认输
    BROADCAST_BU_HUA               = 0x3031, //补花
    BROADCAST_EXCHANGE_CARD_OPTIONS = 0x3036, //广播换三張
    BROADCAST_EXCHANGE_CARD_RESULT = 0x3038, //广播换三張
    BROADCAST_EXCHANGE_CARD_COMPLETE = 0x3040, //广播换三張

    RECV_BLOODWAR_SETTLE = 0x3106,
    RECV_BLOODWAR_LOGOUT = 0x3107,

    BROADCAST_JIANGMA_LIMIT   = 0x3132,//翻马数量

    BROADCAST_DEAL_CARD_ALL_USERS = 0x8002, // 发牌，所有玩家的牌型
    BROADCAST_TING_AND_AUTO_ZIMO = 0x5030, //听牌自动摸打


    BROADCAST_QUAN_FENG = 0x305f,//圈风

    //C2S
    OUT_CARD_C2S                    = 0x5007, //- 0x5007 出牌 
    OPERATION_C2S           		= 0x5009, //- 0x5009 用户提交操作
    CANCEL_OPERATION                = 0x5017, //- 0x5017 用户取消操作

    USER_PAOQIAN_REQUEST            = 0x7003, //-用户提交跑钱结果
    USER_DINGQUE_REQUEST            = 0x7013, //用户提交定缺结果

    USER_BREAK_UP_OPTION = 0x7017,   //玩家破产后选择认输还是继续(玩家破产后选择取钱或者认输)
    USER_EXCHANGE_CARD = 0x3037, //用户提交换三張
    USER_TING_AND_AUTO_ZIMO = 0x5029, //听牌自动摸打

}



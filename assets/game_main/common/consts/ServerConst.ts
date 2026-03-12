export enum GenderKind {
    GenderMale = 0,
    GenderFemale = 1,
    GenderUnknown = 2,
}

export enum PotType {
    PotTypeFold = 0,
    PotTypeWin = 1,
    PotTypeLose = 2,
}

export enum OpCode {
    OP_CODE_UNKNOWN = 0,
    OP_CODE_BET = 8,
    OP_CODE_CALL = 3,
    OP_CODE_FOLD = 1,
    OP_CODE_CHECK = 2,
    OP_CODE_RAISE = 4,
    OP_CODE_ALL_IN = 7,
    OP_CODE_BLIND = 6,
    OP_CODE_SMALL_BLIND = 5,
    OP_CODE_ANTE = 9,
}

export enum CT {
    CT_UNKNOWN = 0,
    CT_HIGH_CARD = 2,
    CT_PAIR = 3,
    CT_TWO_PAIRS = 4,
    CT_THREE_OF_A_KIND = 5,
    CT_STRAIGHT = 6,
    CT_FLUSH = 7,
    CT_FULL_HOUSE = 8,
    CT_FOUR_OF_A_KIND = 9,
    CT_STRAIGHT_FLUSH = 10,
    CT_ROYAL_FLUSH = 11,
}

export enum RoundStage {
    ROUND_STAGE_UNKNOWN = 1,
    ROUND_STAGE_PRE_FLOP = 2,
    ROUND_STAGE_FLOP = 3,
    ROUND_STAGE_TURN = 4,
    ROUND_STAGE_RIVER = 5,
    ROUND_STAGE_SHOWDOWN = 6,
    ROUND_STAGE_OVER = 7,
}

export enum UserStatus {  
    USER_STATUS_UNKNOWN = 0,  
    USER_STATUS_FOLD = 1,  
    USER_STATUS_ELIMINATE = 2,  
    USER_STATUS_PLAYING = 3,  
    USER_STATUS_ALL_IN = 4,  
    USER_STATUS_WAITING = 5,  
    USER_STATUS_OB = 6,
}


// CLIENT_COMMAND_SEND_PROPS = 0x1007 , type字段
export enum PropsType {
	CHIPS = 1, //赠送筹码
    GIFT  = 2, //礼物
    FACE  = 3, //表情
	PROP  = 6, //互动道具
	PROP_FREE  = 8, //免费互动道具
    SM    = 9, //送礼物 android写死的 为什么不是2  我也不知道
}

//桌子类型
export enum RoomType {  
    ENTRYROOM             = 0, // 新手入门
	PRIMARYROOM           = 1, // 初级房间
	MIDDLEROOM            = 2, // 中级房间
	ADVANCEDROOM          = 3, // 高级房间
	WEEDOUTROOM           = 4, // 淘汰赛场
	QUICKROOM             = 6, // 快速房间
}


export enum LANDER_TYPE {
	Normal     = 1,
	QuickStart = 2,
	Reconnect  = 3,
}

//-- 登录房间错误码
export enum ENTER_ROOM_ERROR {
	USERKEYERR         = 1, //-- 验证mtkey出错---【游戏出错了】游戏出错了，重新登录试一下吧
	MYSQLERR           = 2, //-- 取不到用户的金币---【游戏出错了】数据读取失败，重新登录试一下吧
	TABLEERR           = 3, //-- 桌子不存在---【进入房间失败】该房间不存在，请尝试其他房间
	USERLOGINTABLEERR  = 4, //-- 重连进入不同的桌子, 级别出错---【进入房间失败】进入房间出错了，请重试
	TABLEMAX           = 5, //-- 超过房间最大人数---【进入房间失败】该房间已达最大人数上限
	VOTEKICK           = 6, //-- 被踢玩家不能进入---【进入房间失败】您被禁止进入该房间
	USERCLOSE          = 7,//- 玩家被系统禁止进入---【登录失败】账号异常，详情请联系客服
	USERADDR           = 8, //-- 同ip不能进入---【进入房间失败】同IP禁止进入同一房间
	LOGIN_SUCCEED      = 9,//;
	BIND_SUCCESS       = 10,//-- 重连成功
	ERROR_PACKETVERERR = 11,//-- 协议版本出错
	USERAPPLY          = 12,// --用户报名出错---【报名失败】报名出错了，请重新尝试一下吧
	MTTGAMESTART       = 13,// --tt已经开赛不能进入---【进入房间失败】比赛已经开始，报名费将会退回
	TRACKERR           = 14,
	SETPRIVATEROOMERR  = 15,// --设置私人房信息错误---【创建失败】房间创建失败了，请重新创建
	TABLEPWERR         = 16,// --私人房密码错误---【进入房间失败】房间密码错误，请尝试其他房间
	OWNERLOGOUT        = 17,// --私人房房主已退出,不能进入---【进入房间失败】该房间不存在，请尝试其他房间
	LOGINTIMEERR       = 18,// --mtt登录时间出错---【进入比赛失败】进入比赛失败了，请重试
	IDERROR            = 19,// --ID不存在
	UNKNOW             = 20,//  -- 未知错误
	INANOTHERROOM      = 21,// -- 在其他房间
	MTTNOSTART         = 22,// -- mtt未开始，不能追踪
    SEXYCOURPIERROOMERR = 23,//, -- 创建美女荷官场错误
    SEXYCOURPIERKICKERR = 24,//; -- 美女荷官房被T不允许再次进入
	SEXYCOURPIEROGOUT   = 25,//; -- 荷官已经退出，用户不能进
	STUCKINTABLE 		= 28,//;  -- 卡在其他房间
	BPT_MERGE_PAUSED 	= 29,//;  -- bpt合服房间暂停中，不能进入
	TALKROOM_KICK		= 30,//; -- 语音房被房主踢出10分钟禁止入内
	INTL_SERVER_CLOSE	= 32,//; -- 国际房关闭
	SIXPLUSERR 			= 33,//; -- 6+短牌房已关闭
	LOGIN_FORBIDDEN		= 34,//; -- 禁止比赛
	TENPLUSERR			= 35,//; -- 10+房已关闭
};

export enum GameType {
	GAME_TEXAS = 0,//;  -- 德州游戏
	GAME_DICE = 1,//;  -- 骰宝游戏
	GAME_PINEAPPLE = 2,//; -- 大菠萝游戏
	GAME_SLOTS = 3,//; --老虎机
	GAME_BACCARAT = 5,//;  -- 百家乐
	GAME_TARNEEB = 7,//; -- tarneeb
	GAME_BETROOM = 8,//; --夺宝奇兵，卡房间时专用
	GAME_ROYAL_TEXAS = 9,//; --皇家德州2v2
	GAME_FISH = 10,//; --捕鱼
	GAME_DRAGON_VS_TIGER = 11 ,//--龙虎斗
	GAME_TURNTABLE = 12,// --转盘游戏
	GAME_RED_OR_BLACK_MP = 13,// -- 多人红黑牌
	GAME_ELEPHANT = 14,// --大象场
	GAME_SICBO = 15,//--骰宝比大小
	GAME_XCRASH = 16,//XCrash
};

export enum UserField  {
	//-- 第一段
	USER_FIELD_MID           = 0x00000001,//  -- "mid"           -- 用户ID
	USER_FIELD_NICK          = 0x00000002,//  -- "mnick"         -- 用户昵称
	USER_FIELD_MONEY         = 0x00000004,//  -- "mmoney"        -- 用户筹码数
	USER_FIELD_ICON          = 0x00000008,//  -- "micon"         -- 用户头像地址
	USER_FIELD_WIN_COUNT     = 0x00000010,//  -- "winCount"      -- 用户赢的局数
	USER_FIELD_GAME_COUNT    = 0x00000020,//  -- "gameCount"     -- 用户玩的局数
	USER_FIELD_OTHER_BIG     = 0x00000040,//  -- "mother_mbig"   -- 用户mother中的大头像地址
	USER_FIELD_PLAY_STATUS   = 0x00000080,//  -- "mtstatus"      -- 用户在玩状态
	USER_FIELD_TABLE_TYPE    = 0x00000100,//  -- "ttype"         -- 桌子类型
	USER_FIELD_TABLE_ID      = 0x00000200,//  -- "tid"           -- 桌子ID
	USER_FIELD_SKILL_EXP     = 0x00000400,//  -- "userSkillExp"  -- 用户经验等级
	USER_FIELD_VIP           = 0x00000800,//  -- "mvip"          -- 用户vip级别
	USER_FIELD_BABY_FACE     = 0x00001000,//  -- "babyFace"      -- 用户是否启用宝贝表情
	USER_FIELD_XMAS_FACE     = 0x00002000,//  -- "xmasFace"      -- 用户是否启用圣诞表情
	USER_FIELD_GENDER        = 0x00004000,//  -- "mgender"       -- 用户性别
	USER_FIELD_NEW_YEAR_FACE = 0x00008000,//  -- "newYearFace"   -- 春节表情包
	USER_FIELD_TOOL_UNUSED   = 0x00010000,//  -- "toolUnused"    -- 用户未使用道具数目
	USER_FIELD_MAX_WIN_CHIPS = 0x00020000,//  -- "maxWinChips"  -- 用户最大赢取
	USER_FIELD_DIAMOND       = 0x00040000,//  -- "diamond"      -- 用户拥有钻石
	USER_FIELD_SID           = 0x00080000,//  -- "sid"          -- 用户站点ID(79为博雅用户)
	USER_FIELD_BEST_CARDS    = 0x00100000,//  -- "bestCards"    -- 用户最高牌型内容
	USER_FIELD_SITEMID       = 0x00200000,//  -- "sitemid"      -- 用户平台ID
	USER_FIELD_VIP_TIME      = 0x00400000,//  -- "mviptime"     -- 用户vip到期时间
	USER_FIELD_UNID          = 0x00800000,//  -- "unid"         -- 用户子站ID
	USER_FIELD_MAX_OWN_CHIPS = 0x01000000,//  -- "maxOwnChips"  -- 用户最高拥有筹码数
	USER_FIELD_TASK_COUNT    = 0x02000000,//  -- "mtaskcount"   -- 用户完成新手任务的次数
	USER_FIELD_LOCATION      = 0x04000000,//  -- "mlocation"    -- 用户当前所在地
	USER_FIELD_PAY           = 0x08000000,//  -- "mpay"         -- 用户支付总金额
	USER_FIELD_LASTLOGIN     = 0x10000000,//  -- "mlastlogin"   -- 用户最后登录时间
	USER_FIELD_BINDING       = 0x20000000,//  --  -- 游客绑定平台账号蹦框
	USER_FIELD_INVITE        = 0x40000000,//  --  -- 好友邀请状态
	USER_FIELD_PICTUREFRAME  = 0x80000000,//  --  -- 玩家头像框    
	USER_FIELD_CONTINUE      = 0x00400004,//;  --  -- 是否领取了今天的连续登录奖励

	//-- 第二段$param['param']['fields'][1]
	USER_FIELD2_BYCOINS    = 0x00000001,// -- "mbycoins" -- 博雅币数
	USER_FIELD2_LOST_COUNT = 0x00000002,// -- "loseCount" -- 输牌局数
	USER_FIELD_DAILYWIN    = 0x00000004,// --  -- 每日赢取
	USER_FIELD2_INGOT_INFO = 0x00000008,// --  -- 玩家获得的壕卡值(包括今日和生涯两种)
	USER_FIELD_TAPJOYADV   = 0x00000010,// --  -- tapjoy广告数据上报开关
	USER_FIELD_SNGPCN      = 0x00000020,// -- "sngPlayCnt"  -- sng参赛次数
	USER_FIELD_SNGWCN      = 0x00000040,// -- "sngWinCnt"   -- sng进钱圈次数
	USER_FIELD_SNGWCN_1    = 0x00000080,// -- "sngWinCnt_1" -- sng得第1名次数
	USER_FIELD_SNGWCN_2    = 0x00000100,// -- "sngWinCnt_2" -- sng得第2名次数
	USER_FIELD_SNGWCN_3    = 0x00000200,// -- "sngWinCnt_3" -- sng得第3名次数
	USER_FIELD_MTTPCN      = 0x00000400,// -- "mttPlayCnt"  -- MTT参赛次数
	USER_FIELD_MTTWCN      = 0x00000800,// -- "mttWinCnt"   -- MTT进钱圈次数
	USER_FIELD_MTTBESTRANK = 0x00001000,// -- "mttBestRank" -- MTT最好名次
	USER_FIELD_INGAMERATE  = 0x00002000,// -- "inGameRate"  -- 普通场入局率
	USER_FIELD_RAISERATE   = 0x00004000,// -- "raiseRate"   -- 所有场次翻牌前加注率
	USER_FIELD_REPUTATION  = 0x00008000,// -- "reputation"  -- 荣誉值
	INGOT_SWITCH           = 0x01000000,// --  -- 壕卡功能开关
	USER_FIELD2_MBANK      = 0x04000000,// --  -- 保险箱里面的钱
	USER_FIELD_FISH_FACE   = 0x08000000,// --  用户是否启用傻白鱼皮肤
    USER_FIELD_STARTKT     = 0x00100000,// --  博雅点
    USER_FIELD2_PINETUTORIAL = 0x02000000,//; --大菠萝数据
	USER_FIELD_ISFRIEND     = 0x00020000,//; --其他人是否为好友
    USER_FIELD_INFO_SLOTS   = 0x10000000,
    USER_FIELD_THEK_FACE     = 0x80000000,//  -- "老K表情"      -- 用户是否启用老K表情包

    //--第三段
	USER_FIELD3_DIAMOND     = 0x00000001,// --  -- 宝石数
	USER_FIELD3_CHAT_BUBBLE = 0x00000020,// -- 聊天气泡
	USER_FIELD3_COUPLEINFO  = 0x00000040,// --获取玩家情侣信息  用这个去获取哈
	USER_FIELD3_ROLE 		= 0x00000080,// -- 获取玩家角色信息
	USER_FIELD3_ISFOCUS		= 0x00000100,//  -- 是否特别关注好友
	USER_FIELD_RECEIVABLE   = 0x00000200,// --礼物赠送状态
	USER_FIELD_PROP_COOLDOWN= 0x00001000,// -- 玩家互动道具冷却时间
    USER_FIELD_STYLE_SKIN   = 0x00000800,// -- 用户皮肤
	USER_FIELD_RELEATION_TITLE = 0x00002000,//; -- 与好友的特定关系及头衔
	USER_FIELD3_USDB_MONEY = 0x00004000,//; -- USDB

	USER_FIELD3_TARNEEB   = 0x00008000,//; -- Tarneeb 相关个人信息
	USER_FIELD3_GIFT      = 0x00010000,//; -- 礼物相关

};
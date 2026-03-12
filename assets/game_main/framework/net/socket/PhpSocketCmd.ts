

export let PHP_CMD_CONSTANT = 0x10000

export let SUCCESS = 3;
export let ERROR = 3;
export let TIME_OUT = 3;
let cmdIndex = PHP_CMD_CONSTANT + 0x0002//php命令cmd起始值 
function getIndex()
{
    cmdIndex = cmdIndex + 1
    return cmdIndex
}

export enum PhpSocketCmd {
    PHP_CORE_LOGIN = PHP_CMD_CONSTANT + 0x0001,//登录
    PHP_UPDATE_USERINFO = getIndex(),
        
    PHP_NOTICE = getIndex(), 	//  公告
    PHP_MODIFY_PWD = getIndex(),

    PHP_USER_INFO_REWARD = getIndex(),

        //  PHP_REWARD_CONFIG = getIndex(),
        //  PHP_REWARD_MONEY = getIndex(),


    PHP_ACTIVITY_LISTS = getIndex(),
    PHP_ACTIVITY_NUMBER = getIndex(),

    PHP_REPORT_IDFA_OR_GAID = getIndex(),
    PHP_ADFLAGREPORT_REPORT = getIndex(),

    PHP_GET_RANK_LIST  = getIndex(),	// 获取排行列表
    PHP_GET_RANK_INFO  = getIndex(),	// 获取某个用户排行信息
    PHP_GET_RANK_GROUP = getIndex(), 	// 获取某个组排信息
    PHP_GET_RANK_COUNT = getIndex(), 	// 获取排行列表数量
    PHP_REFRESH_RANK   = getIndex(),	// 更新排行版

    PHP_GET_RANK_TAB = getIndex(), 	// 获取排行榜tab

    PHP_CORE_INIT = getIndex(),	// 登录初始化接口

    PHP_UPDATE = getIndex(),	// APK升级

    PHP_CITIES = getIndex(), 	//  获取对应省份的城市配置
    PHP_GETCITY_DIFFERENCE = getIndex(), 	//  获取获取地区的差异化配置
    PHP_GETAPPRESOURCE = getIndex(), 	//  获取对应省份的城市资源

    PHP_KEEPALIVE =  getIndex(),	// 保持会话？？？？？

    PHP_LOGIN_sendResetToken= getIndex(), 	// 重置token下发
    PHP_LOGIN_resetPwd= getIndex(), 	// 通行证手机|邮箱账号重置密码
    PHP_LOGIN_checkReg= getIndex(), 	// 检查是否绑定手机
    PHP_LOGIN_LOGIC_checkReg  = getIndex(), 	// 检查是否绑定手机LoginLogic
    PHP_IDIOM_FRESH  = getIndex(), 	// 成语验证码刷新
    PHP_LOGIN_bindPhone= getIndex(), 	// 通行证手机绑定
    PHP_LOGIN_GETCODE= getIndex(), //登陆获取验证码
    PHP_GET_MSGCODE = getIndex(), 	// 获取运营商号码
    PHP_MSGUPCHECK= getIndex(), 	// 短信上行检测接口
    PHP_LEVEL_PLAYER_NUM = getIndex(), 	// 短信上行检测接口
    PHP_SEND_GETUI_ID = getIndex(),	// 上报个推id

    PHP_REGISTER_GETCODE = getIndex(),	// 获取注册验证码
    PHP_REGISTER_GETCODE_BY_VOICE = getIndex(), 	// 语音验证获取注册验证码
    PHP_FILLINFO_CONFIG = getIndex(), 	// 首次设置资料奖励配置
    PHP_REGISTER_FILLINFO = getIndex(), 	// 首次设置资料奖励领取
    PHP_VERIFY_DEVICE = getIndex(), 	// 重置常用设备验证码

    PHP_UPDATE_SAFEBOX = getIndex(), 	// 更新保险箱
    PHP_GET_SAFEBOX_CONFIG = getIndex(), 	// 获取保险箱配置


    PHP_GET_MESSAGE = getIndex(),		// 获取消息
    PHP_READ_MESSAGE = getIndex(),		// 阅读消息
    PHP_Radio_List = getIndex(),			// 广播列表
    PHP_Radio_Send = getIndex(),			// 发布广播
    PHP_Radio_Config = getIndex(),		//配置信息
    PHP_Radio_Detail = getIndex(),		//玩家广播状态信息

    PHP_TASK_GETWEICHATINFO = getIndex(), 	//  获取微信分享中的内容（标题、链接、主题文字）

    PHP_DAY_MISSION_GET_LIST = getIndex(),			// 获取每日任务列表
    PHP_DAY_MISSION_GET_REWARD = getIndex(),  		// 获取每日任务奖励
    PHP_DAY_MISSION_GET_REWARD_ALL = getIndex(),  	// 获取每日任务奖励
    PHP_DAY_MISSION_SEND_SHARE_FLAG = getIndex(), 	// 每日任务发送分享标识
    PHP_DAY_MISSION_WATCH_AD = getIndex(),			// 更新观看广告进度

    PHP_GET_USERINFO = getIndex(),
    PHP_GET_BASEINFO = getIndex(),

    PHP_HALL_BOTTOM_BUTTON = getIndex(),
    PHP_clientMessages 		= getIndex(),

        // -社交
    PHP_FRIENDS_AD = getIndex(),		// 获取社交广告
        //  PHP_NEWS_DEL = getIndex(),
    PHP_FRIENDS_SEND_MSG = getIndex(),	// 发送消息

    PHP_RANK_AWARD_PERMSG = getIndex(), 	// 排行榜填写领奖信息

    PHP_USER_GETAWARDS = getIndex(), 	// -私信获取奖励

    PHP_SIGNINAWARD_SIGNININFO = getIndex(), 			// 新版签到
    PHP_SIGNINAWARD_SIGININ = getIndex(),				// -新版获取签到奖励
    PHP_SIGNINAWARD_GETVIDEOAWARD = getIndex(),			// 視頻獎勵
    PHP_SIGNINAWARD_GETSIGNINCALENDAR = getIndex(), 	// 获取签到日历
    PHP_SIGNINAWARD_PICK = getIndex(), 		// 采摘接口
    PHP_SIGNINAWARD_REQUESTCONTINUEAWARD = getIndex(), 	// 手动领取连续登陆奖励

    PHP_MONEYTREE_GET_MAX_CONFIG					  		= getIndex(), //树各等级奖励配置接口
    PHP_MONEYTREE_GET_CONFIG 			      		  		= getIndex(), //摇钱树v2 获取配置
    PHP_MONEYTREE_GET_INFO 	 			  			  		= getIndex(), //摇钱树v2 获取信息
    PHP_MONEYTREE_GET_INFO_LIST 			  		  		= getIndex(), //摇钱树v2 获取信息列表
    PHP_MONEYTREE_GET_FRIEND_MID_LIST 		  		  		= getIndex(), //摇钱树v2 获取好友MID数组//根据亲密度排序
    PHP_MONEYTREE_TO_WATERING 	 			  		  		= getIndex(), //摇钱树v2 浇水
    PHP_MONEYTREE_TO_PICK 		 			  		  		= getIndex(), //摇钱树v2 采摘
    PHP_MONEYTREE_TO_WEEDING								= getIndex(), //摇钱树v2 除草
    PHP_MONEYTREE_TO_FERTILIZE				  		  		= getIndex(), //摇钱树v2 施肥
    PHP_MONEYTREE_GET_SUMMARY 	 			  		  		= getIndex(), //摇钱树v2 统计信息
    PHP_MONEYTREE_GET_VISITOR_RECORD_CONFIG  		  		= getIndex(), //摇钱树v2 访客动态提示语配置
    PHP_MONEYTREE_GET_VISITOR_RECORD_LIST 	  		  		= getIndex(), //摇钱树v2 获取访客记录
    PHP_MONEYTREE_SET_PUSH_SWITCH				  	  		= getIndex(), //摇钱树v2 推送开关
    PHP_MONEYTREE_GET_RELATIONSHIP_CONFIG					= getIndex(), //摇钱树v2 获取关系配置
    PHP_MONEYTREE_RELATIONSHIP_CHECK 						= getIndex(), //摇钱树v2 关系检查
    PHP_MONEYTREE_RELATIONSHIP_QUERY						= getIndex(), //摇钱树v2 关系查询
    PHP_MONEYTREE_CREATE_RELATIONSHIP_REQUEST_TOKEN 		= getIndex(), //摇钱树v2 创建关系申请Token
    PHP_MONEYTREE_CREATE_RELATIONSHIP_REQUEST_TOKEN_LIST 	= getIndex(), //摇钱树v2 创建关系申请Token
    PHP_MONEYTREE_CONFIRM_RELATIONSHIP_REQUEST				= getIndex(), //摇钱树v2 确认关系申请
    PHP_MONEYTREE_RELATIONSHIP_BROKEN						= getIndex(), //摇钱树v2 解除关系
    PHP_MONEYTREE_PET_RENAME								= getIndex(), //摇钱树v2 宠物修改昵称
    PHP_MONEYTREE_PET_CHANGE_STATUS							= getIndex(), //摇钱树v2 宠物修改状态
    PHP_MONEYTREE_GET_REPAY_AND_FEED_LIST					= getIndex(), //摇钱树v2 获取打赏和喂食列表
    PHP_MONEYTREE_REPAY										= getIndex(), //摇钱树v2 打赏
    PHP_MONEYTREE_ACCEPT_LUCKY_BAG							= getIndex(), //摇钱树v2 领取福袋
    PHP_MONEYTREE_GET_LOVERS_GIFT_INFO						= getIndex(), //摇钱树v2 获取情侣礼物数据
    PHP_MONEYTREE_SEND_LOVERS_GIFT							= getIndex(), //摇钱树v2 赠送情侣道具
    PHP_MONEYTREE_GET_LOVERS_GIFT_LIST						= getIndex(), //摇钱树v2 拉取情侣礼物礼物
    PHP_MONEYTREE_ACCEPT_LOVERS_GIFT						= getIndex(), //摇钱树v2 领取情侣礼物
    PHP_MONEYTREE_PET_SHOW									= getIndex(), //摇钱树v2 控制宠物显示
    PHP_MONEYTREE_GET_HELPPICK_RECORD						= getIndex(), //摇钱树v2 控制宠物显示
    PHP_MONEYTREE_PET_INFO									= getIndex(), //摇钱树 宠物数据
    PHP_MONEYTREE_PET_DETAIL 								= getIndex(), //摇钱树 宠物单个数据

    PHP_AGENCY_CONFIG = getIndex(),	// 代理商系统配置信息
        // 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	//
    PHP_LEVEL_MEDEL_CONFIG = getIndex(),  	// 等级信息列表
    PHP_GAME_LEVEL_LIST = getIndex(),		// 房间列表新接口
    PHP_GAME_LEVEL_LIST_NEW = getIndex(),   // 新的房间列表接口
    PHP_GAME_LEVEL_COUNT = getIndex(),		// 房间列表人数
    PHP_GAME_LEVELS_GROUP = getIndex(),		//根据gameId和level获取相同玩法分类的所有场次信息

    PHP_HALL_GAME_PLAYER_NUM = getIndex(),		// 大厅获取各游戏人数
    PHP_HALL_GAME_MATCH_CONFIG = getIndex(),		// 各子游戏比赛入口配置
    PHP_HALLVIEW_CONFIG = getIndex(),	// 大厅配置
    PHP_HALLVIEW_CONFIG_SORT = getIndex(), 	//  大厅游戏位列表
    PHP_HALLVIEW_GET_SLIDE_INFO = getIndex(), //新游戏选择页推荐位信息
    PHP_GET_HALL_EVENT_INFO = getIndex(), // 大厅活动入口配置
    PHP_MODULELIST_CONFIG = getIndex(),	// 大厅支持的模块的配置

    PHP_MOREGAMES_UPDATEINSTALL = getIndex(),	// 用户安装的游戏更新
        // 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// -
    PHP_VIPPROPS = getIndex(),		//  VIP特权
    PHP_VIPPROPSV2 = getIndex(),	//  VIP特权新接口

    PHP_MALL_VIP_AD = getIndex(),		// -商城底部广告条
        //  PHP_DEGRADE_GET_GOODS_BY_MONEY_DIS =  getIndex(),	//

    PHP_SHOP_DIAMOND_BUY = getIndex(),			// 兑换券商品购买
    PHP_SHOP_DIAMOND_RECORD = getIndex(),		// 兑换券购买记录

        // diamond.dmdinit，diamond.dmdtabgoods
    PHP_DIAMOND_DMDINIT 				= getIndex(), 	// 新版兑换商城，获取配置
    PHP_DIAMOND_DMDTABGOODS 			= getIndex(),	// 获取兑换券商品tab中的详细信息
    PHP_SEND_PAYMENT_ORDER 				= getIndex(), 	// IOS支付获取orderID
    PHP_SEND_PAY_ORDER 					= getIndex(), 	// IOS支付回调支付中心
    PHP_GAME_PLAY_INFO 					= getIndex(), 	// 请求php获取用户某个游戏的信息
    PHP_GAME_PLAY_INFO_NEW 				= getIndex(),
    PHP_ROOM_PAY_SEND_ORDER 			= getIndex(),	// 请求上报订单信息
    PHP_DEBITSNOTICE_FORWARDNOTICE 		= getIndex(), 	// 谷歌支付请求发货
    PHP_DEBITSNOTICE_FORWARDNOTICE_HMS 	= getIndex(),	// 华为支付请求发货
    PHP_IOS_SWITCH_3RDPay 				= getIndex(),	// IOS第三方支付开关

    PHP_GOODS_INFO 						= getIndex(),	// 支付列表统一接口
    PHP_GOODS_PROP_INFO 				= getIndex(),   // 获取道具商品列表
    PHP_MARKET_TABS 					= getIndex(),	// 商城Tab配置
    PHP_PROPS_INFO 						= getIndex(), 	// 请求自己的道具信息
    PHP_PROPS_VIPINFO					= getIndex(),	// 请求自己的VIP信息
    PHP_PROPS_INTER_CONFIG              = getIndex(),   // 互动表情配置
    PHP_BUY_MALL_PROP 					= getIndex(), 	// 请求自己的道具信息
    PHP_VIP_LEVEL 						= getIndex(), 	// 请求自己的VIP等级
    PHP_LIMIT_GOODS_INFO 				= getIndex(),

    PHP_FRIEND_GIFT_CONFIG 				= getIndex(),   // 好友礼物配置
    PHP_FRIEND_GIFT_ASK 				= getIndex(),   // 好友礼物索要
    PHP_FRIEND_GIFT_SEND 				= getIndex(),   // 好友礼物赠送
    PHP_FRIEND_GIFT_ACCEPT 				= getIndex(),   // 好友礼物接收
    PHP_FRIEND_GIFT_TOKEN_CHECK           = getIndex(),   // 好友礼物索要检测
    PHP_FRIEND_GIFT_EXPIRED_CHECK       = getIndex(),   // 过期礼物检测
    PHP_FRIEND_GIFT_PUSH_SEND_INFO       = getIndex(),   
    PHP_FRIEND_GIFT_GET_SEND_INFO       = getIndex(),  
    PHP_FRIEND_GIFT_CONFIG_SMALL		= getIndex(), // 特惠礼包相关礼物配置
    PHP_FRIEND_GIFT_SEND_FOR_PROP		= getIndex(), // 神秘商店使用的赠送
    PHP_FRIEND_GIFT_CONFIG_DAYGIFT		= getIndex(), // 节日礼包赠送和索要的数据
    PHP_FRIEND_GIFT_CONFIG_VIP			= getIndex(), // 商城VIP赠送和索要的数据
    PHP_FRIEND_GIFT_BACK 				= getIndex(),   // 好友礼物立即退回
        //  PHP_GET_MESSAGE_NUM = getIndex(),		// 获取消息数量

        // 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// -私人房 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// -
    PHP_PRIVATE_ROOM_CONFIG = getIndex(),		// 可建私人房的游戏列表
    PHP_PRIVATE_ROOM_RECORD_LIST = getIndex(), 	//  约牌记录列表
    PHP_PRIVATE_ROOM_RECORD_DETAIL = getIndex(), 	//  约牌记录详情
    PHP_PRIVATE_ROOM_SUMMARY = getIndex(), // 约牌信息
    PHP_PRIVATE_ROOM_REPLAY_DATA = getIndex(),
    PHP_PRIVATE_ROOM_TIMECONFIG = getIndex(),	//私人房記錄篩選日期配置
    PHP_PRIVATE_ROOM_SUMMARY_PRO = getIndex(),	//按日期區間拉取戰績匯總
    PHP_PRIVATE_ROOM_RECORD_LIST_PRO = getIndex(),	//按日期區間拉取戰績
    PHP_PRIVATE_ROOM_FEED_BACK = getIndex(), //私人房大厅界面提交反馈
    PHP_PRIVATE_ROOM_RECENT_PLAY = getIndex(), //私人房最近一起玩過牌的玩家信息

        // 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// -比赛相关 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// -
    PHP_SHARE_TEMPLE = getIndex(),		// -获取分享主题模板
    PHP_REQUEST_MATCH_LIST = getIndex(),
    PHP_GAME_LABEL_LIST = getIndex(),
    PHP_AD_MC_LIST = getIndex(),
    PHP_REQUEST_MATCH_DETAIL = getIndex(),   	// 获取某个比赛奖励，描述信息
    PHP_REQUEST_MATCH_BASIC = getIndex(),   	// 获取某个比赛的完整信息，不包括奖励
    PHP_GET_NEXT_LOOP_MATCH = getIndex(),       	// 获取循环赛信息
    PHP_MATCH_RECOMMEND_LIST = getIndex(),   	// 比赛推荐位列表
    PHP_REQUEST_MATCH_TAG_LIST = getIndex(), 	//  比赛标签列表
    PHP_MATCH_RECORD_STATISTICS = getIndex(), 	//  比赛战绩统计
    PHP_MATCH_RECORD_MATCH_LIST = getIndex(), 	//  比赛历史战绩
    PHP_MATCH_RECORD_BREAK_LIST = getIndex(), 	//  比赛历史战绩
    PHP_REQUEST_MATCH_CHAMPIONRANK = getIndex(),
    PHP_REQUEST_MATCH_AD = getIndex(), // 比赛页广告
        //  PHP_MATCH_RECORD_REWARD_STATISTICS = getIndex(), 	//  比赛奖励统计
        //  PHP_MATCH_RECORD_MASTER_RANK_LIST = getIndex(), 	//  比赛大师分排行
        // 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// -比赛相关 end	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	//

    PHP_USE_PROPS = getIndex(),
    PHP_BAG_PROP_INFO = getIndex(), 	// 获取背包内道具列表
    PHP_BAG_PROP_ABANDON = getIndex(), 	// 丢弃背包内道具


        // 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// -统一支付	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// -
        //  PHP_GET_PMODECONFIG = getIndex(),
    PHP_SEND_VALIDATE =        getIndex(),
    PHP_SEND_PAYMENT_ORDER_TEST =   getIndex(), 	// 联运下单
    PHP_CRYSTAL_BUY_GOODS = getIndex(), 	// 用金条购买商品
    PHP_NEW_GOODS_BASE = getIndex(), 	// 物品配置
    PHP_GOODS_DETAIL_INFO = getIndex(),

    // 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 摇摇乐模块	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	//
    // PHP_SLOT_MACHINE_SWITCH = getIndex(), 	// 获取老虎机开关配置
    // PHP_SLOT_MACHINE_CONFIG = getIndex(), 	// 获取老虎机配置
    // PHP_SLOT_MACHINE_REWARD = getIndex(), 	// 老虎机抽奖
    // PHP_SLOT_MACHINE_RECORD = getIndex(), 	// 获取老虎机抽奖记录
    // PHP_SLOT_MACHINE_GAME_SWITCH = getIndex(), 	// 获取小游戏开关配置


        // 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// IOS、ANDROID 审核过滤	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	//
    PHP_IOS_FILTER_OPEN   = getIndex(), 	// ios审核过滤开关
    PHP_ANDROID_FILTER_OPEN = getIndex(), 	//  android 审核过滤开关

        // 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 举报	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	//
    PHP_REPORT_PLAYER = getIndex(), 	//  举报
    PHP_REPORT_PLAYER_MATCH = getIndex(),
        // 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// -商城广告	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// -
    PHP_MARKET_TABS_AD = getIndex(), 	//  商城广告

    PHP_REPORT_GAME_VERSION = getIndex(), 	// 子游戏版本号上报

    PHP_ROOM_GET_GAME_BG = getIndex(), 	// 房间背景桌布等配置

        // 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// - 银元场 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// -
    // PHP_REQUEST_SILVER_DATA = getIndex(),

        // 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 社交短信邀请好友注册	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// -
    PHP_SMS_INVITE_FRIEND = getIndex(),
    PHP_GET_EXTERNAL_IMDOMAIN = getIndex(),

        // 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 口令	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// -
    PHP_PASSWORD_PUSH_INFO = getIndex(), 	//  获取口令
    PHP_PASSWORD_POP_INFO = getIndex(), 	//  获取口令数据

    PHP_SMS_INVITE_FRIEND_LIST = getIndex(),

        // 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 新背包模块	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	//
    PHP_PACKAGE_BAGLIST     = getIndex(), 	//  拉取背包列表
    PHP_PACKAGE_USE         = getIndex(), 	//  合成，使用，丢弃等功能都用这个接口
    PHP_PACKAGE_SALE        = getIndex(),   //  物品回收购买
    PHP_PACKAGE_SEND		= getIndex(),	//  赠送
    PHP_PACKAGE_SELL        = getIndex(), 	//  回兑
    PHP_PACKAGE_RECORD      = getIndex(), 	//  拉取兑换历史记录
    PHP_SCAN_SHANGJIA   	= getIndex(), 	//  扫描线下商家二维码
    PHP_EXCHANGE_APPLY   	= getIndex(), 	//  线下商家兑换申请
    PHP_PACKAGE_REFRESH_PROP= getIndex(), 	//  根据物品ID获取玩家对应的该物品信息
    PHP_PACKAGE_GET_CONTENT = getIndex(),   //  星空礼盒开启
    PHP_PACKAGE_PET_EXCHANGE= getIndex(),   //  宠物回兑
    PHP_PACKAGE_ELECTRONICCODECHECK = getIndex(), //赞助赛二维码查看上报
    PHP_PACKAGE_ELECODEMARKUSE = getIndex(), // 现金券使用标记

    PHP_GET_FLOATBALL_CONFIG = getIndex(), 	// 拉取浮动球配置信息
    PHP_HOLIDAYS_BG         = getIndex(), 	//  获取节假日特色背景图

    PHP_BINDATOM        	= getIndex(), 	//  代理商V2.0-客户端扫码绑定代理商
    PHP_BINDATOMBYCOOKIE    = getIndex(), 	//  客户端通过Cookie来进行绑定
    PHP_BINDATOMH5INFO = getIndex(), 	//  绑定代理商H5信息

        // 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 金条兑换	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	//
    PHP_GOLDBAR_CONFIG		= getIndex(), 	//  获取金条兑换的配置
    PHP_GOLDBAR_EXCHANGE		= getIndex(), 	//  兑换金条

        // 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 红包	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	//
    PHP_REDENVELOPE_CONFIG	= getIndex(), 	//  红包配置
    PHP_REDENVELOPE_SEND	= getIndex(), 	//  发红包
    PHP_REDENVELOPE_SEND_LIST	= getIndex(), 	//  发红包列表
    PHP_REDENVELOPE_DETAIL	= getIndex(), 	//  红包领取详情

    PHP_INVITATIONAL_MY_APPLY_LISTS = getIndex(), 	// 我报名的列表


        // 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 模拟器	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	//
    PHP_PREVENTCHEAT_UPLOAD = getIndex(), 	// 上传数据
    PHP_PREVENTCHEAT_CONFIG = getIndex(), 	// 过滤数据配置
    PHP_PREVENTCHEAT_CHECK = getIndex(), 	// 请求检查是否为模拟器

        // 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 分享上报	// 	// 	// 	// 	// 	// 	// 	// 	// 	//
    PHP_SHARE_REPORT = getIndex(), 	// 分享上报

    PHP_SEND_APK_COMMENTS = getIndex(),

    // PHP_DIAMOND_GETEXCHANGEDROPCFG = getIndex(), 	//  获取牌局内的掉落任务
    // PHP_DIAMOND_TAKEEXCHANGEDROP = getIndex(), 	//  领取牌局任务的奖励
    PHP_MATCH_LIMIT_REPORT = getIndex(),

        // 	// 	// 	// 	// 	// 	// 	// 	// 	// - 天梯系统 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	// 	//
    // PHP_LADDER_CONFIG = getIndex(),

    PHP_VIP_PAYRECORD = getIndex(),				//购买记录

    ////////////////LUA配置接口 cmd>=5000，5000以下的消息C++转发给php，5000以上的消息C++会转给后端的lua处理////////////////////////-
    LUA_TEAHOUSE_CONFIG = getIndex() + 5000, // 茶馆游戏配置
    //////////////////////////////////////////////////////////////-

    //////////////////////////////////////////////////升级大厅需要同步相关接口//////////////////////////////////////////////-
    PHP_LOGIN_userBind = getIndex(), // 電郵或者FB賬戶綁定手機號
    PHP_LOGIN_sendCode = getIndex(), // 電郵或者FB賬戶發送驗證碼

    //////////////////////////////邮箱登录专用start//////////////////////////////
    PHP_LOGIN_EAMIL_checkReg 		= getIndex(), //检查是否绑定邮箱
    PHP_LOGIN_EAMIL_sendResetToken 	= getIndex(), //重置token下发
    PHP_LOGIN_EAMIL_resetPwd 		= getIndex(), //邮箱账号重置密码
    PHP_LOGIN_EAMIL_bindEmail 		= getIndex(), //通行证邮箱綁定
    PHP_REGISTER_EAMIL_GETCODE 		= getIndex(), //获取注册验证码

    PHP_LOGIN_SENDEMAILCODE         = getIndex(), //獲取驗證碼
    PHP_LOGIN_EMAILREG              = getIndex(), //郵箱登錄

    PHP_EMAIL_CHANGELIMIT           = getIndex(), //电邮換綁時間限制
    PHP_EMAIL_CHECKOLD              = getIndex(), //电邮验证旧的手机号码
    PHP_EMAIL_CHANGE              	= getIndex(), //电邮绑定新的手机号码
    PHP_EMAIL_UPDATEACCOUNT         = getIndex(), //第三方账号电邮升级
    //////////////////////////////邮箱登录专用end//////////////////////////////

    //////////////////////////////香港手机登录专用start//////////////////////////////
    PHP_REGISTER_CHECK_PHONE_NUM    = getIndex(),
    PHP_REGISTER_REG_PHONE 			= getIndex(),
    PHP_REGISTER_SEND_PHONE_CODE 	= getIndex(),
    PHP_LOGIN_PHONE_CHECK_REG_PHONE = getIndex(),
    PHP_LOGIN_PHONE_RESET_TOKEN 	= getIndex(),
    PHP_LOGIN_EMAIL_BIND_PHONE 		= getIndex(),
    PHP_LOGIN_GET_ZONE 				= getIndex(),
    PHP_PHONE_CHANGELIMIT			= getIndex(),
    PHP_PHONE_CHECKOLD				= getIndex(),
    PHP_PHONE_CHANGE				= getIndex(),
    PHP_PHONE_UPDATEACCOUNT			= getIndex(),
    //////////////////////////////香港手机登录专用end//////////////////////////////

    //////////////////////////////香港刮刮乐start//////////////////////////////
    PHP_SCRATCHCARD_GET_LUCKY 			= getIndex(),
    PHP_SCRATCHCARD_GET_FORTUNES 		= getIndex(),
    PHP_SCRATCHCARD_CASH_LUCK_PRIZE 	= getIndex(),
    PHP_SCRATCHCARD_CASH_FORTUNES_PRIZE = getIndex(),
    PHP_SCRATCHCARD_BUY_CARD 			= getIndex(),
    PHP_SCRATCHCARD_GET_CARD_LIST 		= getIndex(),
    //////////////////////////////香港刮刮乐end//////////////////////////////


    PHP_SJ_BIND	= getIndex(), // 茶餐厅绑定商家
    PHP_SJ_BIND_PLAYER = getIndex(), // 登录后发起请求给PHP传参数，茶餐厅绑定玩家和商家
    PHP_RECEIVE_TICKET = getIndex(), //请求茶餐厅兑换码的数据
    PHP_TICKET_TRANSFER = getIndex(),
    PHP_GGL_TICKET_USER = getIndex(),//台灣地推刮刮樂
    PHP_HAS_EXCHANGE_TICKET = getIndex(), //是否已经兑换过兑换券
    PHP_FBLOGIN_PARAM_REPORT = getIndex(), //fb登录回调参数上报
    PHP_REPORT_DIALOG = getIndex(),

    PHP_SIGN_LIST_UPGRADE =  getIndex(),  // 获取晋级赛所有在玩和报名玩家列表

    PHP_MATCH_POINT_PRIZENUM 			= getIndex(), // 排名赛奖池
    PHP_MATCH_POINT_PROPSINFO 			= getIndex(), // 排名赛奖券信息
    PHP_MATCH_POINT_RANK_LIST 			= getIndex(), // 排名赛列表
    PHP_MATCH_POINT_PLAYER_LIST 		= getIndex(), // 比赛报名玩家列表（头像和数量）
    PHP_MATCH_POINT_RECORD_RANK_LIST	= getIndex(), // 排名赛战绩排名列表

    PHP_MATCH_CHUANGGUAN_PRIZENUM		= getIndex(), // 获取闯关赛奖池
    PHP_MATCH_CHUANGGUAN_LAST_POOLNUM   = getIndex(), // 获取闯关赛上期的总奖池(发奖前)
    PHP_MATCH_CHUANGGUAN_BROADCAST_LIST	= getIndex(), // 获取闯关赛广播列表
    PHP_MATCH_CHUANGGUAN_RANK_LIST		= getIndex(), // 获取闯关赛闯关成功人员记录


    PHP_NEWEST_HALL								= getIndex(), //新版大厅

    PHP_MATCH_FIXED_TIME_GET_APPLY_NUM  	  	= getIndex(), //新版比赛大厅-定时赛获取当前报名人数
    PHP_MATCH_NEWEST_GET_MAX_POOL			  	= getIndex(), //新版比赛大厅-获取指定类别比赛最大奖池
    PHP_MATCH_NEWEST_GET_ONLINE_PEOPLE  	 	= getIndex(), //新版比赛大厅-获取指定类别比赛在线人数
    PHP_MATCH_NEWEST_GET_ONLINE_PEOPLE_TOTAL	= getIndex(), //新版比赛大厅-获取比赛总人数
    PHP_MATCH_NEWEST_GET_SUB_GAME_ICON_CONFIG	= getIndex(), //新版比赛大厅-获取指定比赛子游戏选择页
    PHP_MATCH_POINT_GET_POOL_LINE			 	= getIndex(), //新版比赛大厅-获取奖圈线
    PHP_MATCH_NEWEST_GET_MATCH_LIST_UPDATE_TIME = getIndex(), //新版比赛大厅-获取保存时间
    PHP_MATCH_NEWEST_GET_ACTIVITY				= getIndex(), //新版比赛大厅-获取活动

    //社区赛使用兑换码
    PHP_MATCH_COMMUNITY_EXCHANGE 				= getIndex(), //使用兑换码
    PHP_MATCH_COMMUNITY_INQUIRE_EXCHANGE_STATE	= getIndex(), //查询兑换状态和剩余次数	

    PHP_CONTINUE_MATCH_INFO						= getIndex(), //获取保存了进度的比赛信息

    PHP_ADD_BANK_ACCOUNT 						= getIndex(),	//增加賬號
    PHP_GET_BANK_ACCOUNT 						= getIndex(),	//獲取銀行賬號信息
    PHP_ADD_BANK_APPLY 							= getIndex(),		//現金提取

    PHP_MATCH_THEME 							= getIndex(),	//获取系列主题配置
    PHP_MATCH_THEME_GET_RANK_ID_LIST			= getIndex(),	//获取系列赛排行ID数组
    PHP_MATCH_THEME_GET_RANK_LIST				= getIndex(),	//获取系列赛排行数组

    PHP_SAVE_TICKET_INFO						= getIndex() ,// 保存門票信息
    PHP_GET_TICKET_INFO							= getIndex() ,// 獲取門票信息
    PHP_CHECK_USER_IS_BIND						= getIndex() ,// 验证玩家是否绑定
    PHP_CHECK_USER_IS_ADMIN					 	= getIndex() ,// 验证玩家是否是管理员
    PHP_GET_OFFLINE_TICKET_POP_LIST				= getIndex() ,// 获取门票强弹配置

    PHP_OFFLINE_LICENCE_COMMIT					= getIndex() ,// 线下赛提交参赛证资料
    PHP_GET_OFFLINE_MATCH_STATUS				= getIndex() ,// 查询线下赛状态

    PHP_MATCH_GET_HONOR_LIST					= getIndex(),
    PHP_SEND_TICKET								= getIndex() ,// 贈送門票

    PHP_OFFLINE_IMPLICIT_PROP 					= getIndex() ,// 获取隐式道具
    PHP_OFFLINE_RELIVE							= getIndex() ,// 复活

    PHP_GET_MATCH_ALBUM							= getIndex() ,// 请求主相册
    PHP_GET_SUB_ALBUM							= getIndex() ,// 请求子相册
    PHP_MATCH_GET_SPONSOR_LIST					= getIndex() ,// 赞助赛配置单独刷新接口
    PHP_GET_MATCH_BROADCAST						= getIndex() ,// 比赛场广播
    PHP_MATCH_GET_SPONSORAWARD_RECORD			= getIndex() ,// 福利賽获奖详情
    PHP_MATCH_GET_ENDSPONSORMATCH				= getIndex() ,// 福利赛已经结束的比赛

    PHP_ADPOS_GET_CONFIG						= getIndex() ,// 獲取廣告位配置
    PHP_ADPOS_GET_BY_POS						= getIndex() ,// 獲取制定posid的廣告配置
    PHP_MATCH_CAN_AD_SIGN						= getIndex() ,// 該類型比賽剩餘的看廣告免費報名次數
    PHP_ADWATCH_REPORT							= getIndex() ,// 看广告数据上报，1是点击广告 2是实际看完广告
    PHP_ACTADWATCH_REPORT						= getIndex() ,// 活动中心看完广告数据上报
    PHP_AD_LOSE_GIFT                            = getIndex() ,// 看广告免损失
    PHP_AD_DOUBLE_GIFT                          = getIndex() ,// 看广告双倍 
    PHP_AD_TREE_WATCH                           = getIndex() ,// 摇钱树看广告
    PHP_AD_LOTTERYBOX_WATCH                     = getIndex() ,// 看广告免费开宝箱
    PHP_AD_USE_COUNT_CARD                       = getIndex() ,// 使用记牌器
    PHP_AD_LOTTERYBOX_TICKET                    = getIndex() ,// 夺宝券看广告
    PHP_AD_GET_LEFT_TIMES                       = getIndex() ,// 查询广告剩余次数
    PHP_EXT_AD_CHECK                            = getIndex() ,// 检测是否有额外广告
    PHP_EXT_AD_AWARD							= getIndex() ,// 额外广告的奖励
    PHP_EXT_AD_REFUSE							= getIndex() ,// 额外广告的放棄

    PHP_AD_POP_CHECK                            = getIndex() ,// 浮窗广告触发
    PHP_AD_POP_AWARD                            = getIndex() ,// 浮窗广告奖励
    PHP_AD_POP_ACT                              = getIndex() ,// 浮窗广告操作
    PHP_AD_POP_RECORD                           = getIndex() ,// 浮窗广告记录
    PHP_AD_POP_SHOW_REPORT                      = getIndex() ,// 浮窗广告展示上报
    PHP_AD_POP_CHECK_V2              			= getIndex() ,// 浮窗广告触发v2
    PHP_AD_POP_ACT_V2              			    = getIndex() ,// 浮窗广告操作v2

    PHP_AD_CAMP_WATCH_AWARD                     = getIndex() ,// 广告专区看广告奖励
    PHP_AD_CAMP_BUY                     		= getIndex() ,// 广告专区兑换奖励
    PHP_AD_CAMP_RECORD                     		= getIndex() ,// 广告专区兑换记录（自己）
    PHP_AD_CAMP_LAST_RECORD                     = getIndex() ,// 广告专区最近的兑换记录 30条

    PHP_GET_DAILY_AWARD_GIFT_CONFIG				= getIndex() ,// 获取周期性返回卡配置
    PHP_GET_DAILY_AWARD_GIFT 					= getIndex() ,// 领取周期性返回卡奖励

    PHP_GET_IM_IP_AND_PORT						= getIndex() ,// 获取im服务器地址和端口

    PHP_GET_NOBLE_INFO							= getIndex() ,// 获取贵族相关信息

    PHP_GET_NOBLE_TURNTABLE_INFO				= getIndex() ,// 转盘相关协议

    PHP_GET_NOBLE_TURNTABLE_LOTTERY				= getIndex() ,// 转盘抽奖协议

    PHP_GET_NOBLE_MALL_INFO						= getIndex() ,// 星享会员商城

    PHP_GET_NOBLE_YEAR_GIFT						= getIndex() ,// 领取周年礼包奖励
    PHP_GET_NOBLE_SUBMIT_GIFT				    = getIndex() ,// 领取资料礼包奖励
    PHP_GET_NOBLE_SEND_CODE					    = getIndex() ,// 发送短信验证码
    PHP_GET_NOBLE_EDIT_INFO						= getIndex() ,// 提交/修改資料

    PHP_GET_PRODUCT_IDS							= getIndex() ,// 获取所有商品的商品id

    PHP_GET_BANKRUPT_GIFTPACKAGE				= getIndex() ,// 获取破产礼包信息

    PHP_GET_LOTTERY_BOX_CONFIG					= getIndex(),	// 获取宝箱配置
    PHP_GET_LOTTERY_BOX_BUY						= getIndex(),	// 购买宝箱
    PHP_GET_LOTTERY_BOX_RECORD_LIST				= getIndex(),	// 获取宝箱记录列表

    PHP_GET_INVITE_CONFIG						= getIndex(),	// 获取宝箱配置
    PHP_GET_INVITE_INVITEBIND					= getIndex(),	// 获取宝箱配置
    PHP_GET_INVITE_AWARD						= getIndex(),	// 获取宝箱配置
    PHP_GET_INVITE_INVITECODE					= getIndex(),	// 获取宝箱配置

    PHP_GET_NEWCOMER_QUESTIONNAIRE_CONFIG		= getIndex(),  // 获取问卷配置
    PHP_GET_NEWCOMER_QUESTIONNAIRE_SUBMIT		= getIndex(),  // 提交问卷
    PHP_GET_NEWCOMER_GET_AWARD					= getIndex(),  // 领取奖励

    PHP_MATCH_FIGHT_RANK_LIST					= getIndex(),  //斗神争霸赛排行榜
    PHP_MATCH_FIGHT_SCORE_LIST					= getIndex(),  //斗神争霸赛排名榜
    PHP_MATCH_FIGHT_RULE						= getIndex(),  //斗神争霸赛排名榜规则
    PHP_MATCH_FIGHT_MYRANK						= getIndex(),  //斗神争霸赛自己当前排名
    PHP_MATCH_FIGHT_HONOR                       = getIndex(),  //荣誉勋章佩戴
    PHP_MATCH_FIGHT_HONOR_FRAME                 = getIndex(),  //荣誉名片框佩戴
    PHP_MATCH_FIGHT_HONOR_LIST 				    = getIndex(),  //公会战勋章基础配置
    PHP_MATCH_FIGHT_HONOR_CONFIG 				= getIndex(),  //公会战勋章config
    PHP_HONOR_PROGRESS							= getIndex(),  //荣誉殿堂任务进度

    PHP_MATCH_SNG_GET_STATE						= getIndex(),	// 获取玩家当前比赛状态
    PHP_MATCH_SNG_GET_RECOMMEND_MATCH			= getIndex(),	// 获取普通场推荐比赛的信息
    PHP_MATCH_SNG_GET_SIGNINO					= getIndex(),	// 获取比赛当前进度

    PHP_FORTUNE_CONFIG							= getIndex(),   // 招财聚宝配置
    PHP_FORTUNE_INFO							= getIndex(),   // 招财聚宝信息
    PHP_FORTUNE_WATCH_AD						= getIndex(),   // 招财聚宝观看视频广告
    PHP_FORTUNE_GET_AWARD						= getIndex(),   // 招财聚宝获取奖励
    PHP_FORTUNE_INVITE_LIST						= getIndex(),   // 招财聚宝获取邀请列表
    PHP_FORTUNE_INVITE_CODE						= getIndex(),   // 招财聚宝填写邀请码
    PHP_FORTUNE_INVITE_CODE_NEW                 = getIndex(),   // 老用户填新用户邀请码
    PHP_FORTUNE_INVITE_BIND						= getIndex(),   // 招财聚宝查询绑定
    PHP_FORTUNE_LUCKYCAT_PROCESS				= getIndex(),	// 招财猫进度信息
    PHP_FORTUNE_LUCKYCAT_SEND					= getIndex(),	// 招财猫赠送
    PHP_FORTUNE_LUCKYCAT_LOTTERY				= getIndex(),	// 招财猫抽奖
    PHP_FORTUNE_LUCKYCAT_CALL					= getIndex(),	// 招財貓召喚
    PHP_FORTUNE_PET_PAY					        = getIndex(),	// 宠物充值
    PHP_FORTUNE_PET_PAY_RANK_HIDE				= getIndex(),	// 宠物充值榜隐藏



    PHP_GET_BANKRUPT_PREROGATIVE_LIST			= getIndex(),   // 获取破产特权列表


    PHP_GET_MY_ASSET_INFO						= getIndex(),
    PHP_GET_SYSTEMICON_INFO						= getIndex(),
    PHP_GET_SYSTEMICON_UPLOAD				 	= getIndex(),
    PHP_SERVICE_CHECK                           = getIndex(),
    PHP_USER_OTHER_INFO 						= getIndex(), //个人认证模版数据
    PHP_USER_CERTIFYLIST						= getIndex(), //认证信息列表

    PHP_MINIGAME_DICE_INIT                      = getIndex(),   // 骰宝配置
    PHP_MINIGAME_DICE_BET_ON                    = getIndex(),   // 骰宝下注
    PHP_DICE_GETDICERECORD						= getIndex(),	// 骰宝，获取开奖记录
    PHP_DICE_GETWINRECORD						= getIndex(),	// 骰宝，获取中奖记录
    PHP_DICE_GETAWARDLIST						= getIndex(),	// 骰寶，獲取盈榜
    PHP_DICE_TREND                              = getIndex(),	// 骰寶走势
    PHP_DICE_BROADCAST_LIST						= getIndex(),	// 骰寶廣播列表
    PHP_MINIGAME_GAMES                          = getIndex(),   // 小游戏开关、大厅背景、小游戏列表
    PHP_MINIGAME_LAST_BROADCAST                 = getIndex(),   // 获取小游戏最近广播

    PHP_THREEKINGDOMS_CONFIG					= getIndex(),	// 获取三国老虎机配置
    PHP_THREEKINGDOMS_SLOTMACHINE_BET			= getIndex(),	// 进行三国老虎机下注
    PHP_THREEKINGDOMS_SLOTMACHINE_RECORD		= getIndex(),	// 获取三国老虎机记录
    PHP_THREEKINGDOMS_SLOTMACHINE_RANK_LIST 	= getIndex(),	// 获取三国老虎机盈利榜
    PHP_THREEKINGDOMS_BONUSPOOL_INFO			= getIndex(),	// 获取三国老虎机彩池信息
    PHP_THREEKINGDOMS_BONUSPOOL_RANK_LIST		= getIndex(),	// 获取三国老虎机彩池排行榜
    PHP_THREEKINGDOMS_BONUSPOOL_ROLL_DICE		= getIndex(),	// 进行三国老虎机彩池摇奖
    PHP_THREEKINGDOMS_BONUSPOOL_RECORD			= getIndex(),	// 获取三国老虎机摇奖记录
    PHP_THREEKINGDOMS_REGISTER_PUSH				= getIndex(),	// 注册三国老虎机主动推送
    PHP_THREEKINGDOMS_UNREGISTER_PUSH			= getIndex(),	// 注销三国老虎机主动推送
    PHP_THREEKINGDOMS_BROADCAST_LIST 			= getIndex(),	// 获取三国老虎机广播列表
    PHP_THREEKINGDOMS_GET_HONOR_LIST			= getIndex(),	// 获取三国老虎机勋章列表
    PHP_THREEKINGDOMS_BUY_DICE_NUM              = getIndex(),   // 购买摇骰次数
    PHP_THREEKINGDOMS_GETUPCARD_INFO			= getIndex(),	// 获取加速卡信息
    PHP_THREEKINGDOMS_BUYUPCARD					= getIndex(),	// 购买加速卡
    PHP_THREEKINGDOMS_GET_HERO_POWERINFO		= getIndex(),	// 英雄之力
    PHP_THREEKINGDOMS_CHECK_OPEN		        = getIndex(),	// mini老虎机开启
    PHP_THREEKINGDOMS_GET_DICE_RECORD			= getIndex(),	// 获取骰宝记录
    PHP_THREEKINGDOMS_GET_RAPID_BONUS_INFO		= getIndex(),   // 获取几个奖池的数据

    PHP_ADGAME_CONFIG							= getIndex(),	//获取免费看视频抽奖配置
    PHP_ADGAME_TURN								= getIndex(),	//获取抽奖结果
    PHP_ADGAME_RECORDLIST						= getIndex(),	//获取抽奖记录
    PHP_ADGAME_DEBRIS_REFRESH					= getIndex(), 	//刷新广告碎片

    PHP_ADGAME_SHOP_CONFIG						= getIndex(),	//获取积分商城配置
    PHP_ADGAME_SHOP_BUY						    = getIndex(),	//积分商城兑换
    PHP_ADGAME_SHOP_DETAIL						= getIndex(),	//积分商城兑换明细

    PHP_PRIVATEROOMHK_CONFIG 					= getIndex(),	//私人房配置
    PHP_PRIVATEROOMHK_CASEACT 					= getIndex(), //私人房方案操作：1新增 2编辑 3是替换 4删除
    PHP_PRIVATEROOMHK_CASELIST 					= getIndex(), //私人房方案列表
    PHP_PRIVATEROOMHK_ROOMLIST					= getIndex(), //新私人房列表，含旁观

    PHP_GIFT_SHOP_CONFIG                        = getIndex(),   //获取礼包配置（礼包商店）
    PHP_GIFT_SHOP_BUY_SECRET                    = getIndex(),   //购买神秘商店物品
    PHP_GIFT_SHOP_REFRESH                       = getIndex(),   //刷新礼包
    PHP_GIFT_SHOP_GET_PAY_USERS                 = getIndex(),   //获取最近支付人数
    PHP_GIFT_SHOP_GET_LUCKYBAG					= getIndex(),	//幸运神宝箱
    PHP_GIFT_PAY_PAYBTNCLICKREPORT				= getIndex(),	//美金礼包购买上报
    PHP_GIFT_SHOP_GET_SAVING_POT_PAY_USERS      = getIndex(),   //存錢罐支付人數
    PHP_GIFT_SHOP_GET_SAVING_POT_INFO           = getIndex(),   //存錢罐数据
    PHP_GIFT_SHOP_GET_TURNINFO					= getIndex(),	//充值轉盤配置
    PHP_GIFT_SHOP_GET_TURNUSERS					= getIndex(),	//充值轉盤記錄
    PHP_GIFT_SHOP_TURN_CLICKREPORT				= getIndex(),	//充值轉盤上報
    PHP_GIFT_SHOP_TURN_SHARE					= getIndex(),	//充值转盘分享成功
    PHP_GIFT_SHOP_GET_SUPERSTOREINFO			= getIndex(),	//超级商城
    PHP_GIFT_SHOP_SUPERSTOREEXCHANGE			= getIndex(),	//超级商城兑换商品
    PHP_GIFT_SHOP_WATCH_AD						= getIndex(),	//神秘商店看广告
    PHP_GIFT_GET_LIKE_GIFT_IN_7DAYS				= getIndex(),	//7天内購買次數最多的禮包類型
    PHP_GIFT_GET_LADDER_GIFT_INFO				= getIndex(),   //获取阶梯礼包信息
    PHP_GIFT_GET_LADDER_GIFT_REFRESH			= getIndex(),   //获取阶梯礼包信息
    PHP_GIFT_GET_LADDER_GIFT_GRID_REWARD		= getIndex(),   //领取阶梯礼包格子奖励
    PHP_GIFT_GET_LADDER_GIFT_POWER_REWARD		= getIndex(),   //领取阶梯礼包能量奖励
    PHP_GIFT_GET_LADDER_GIFT_BROADCAST_LIST		= getIndex(),   //领取阶梯礼包广播列表
    PHP_GIFT_GET_ACTIVITY_GIFTINFO				= getIndex(),	//活动礼包
    PHP_GIFT_FREE_CHOICE_INFO					= getIndex(),	//自選禮包活動信息
    PHP_GIFT_FREE_CHOICE_RECORD					= getIndex(),	//自選禮包購買記錄

    PHP_FORBID_CONFIG                           = getIndex(),   //获取禁言配置

    PHP_PROPS_CHECKSUPERVIP						= getIndex(),	//SVIP
    PHP_SIGNINAWARD_RECOVERDAYS					= getIndex(),	//簽到恢復

    PHP_USER_ONLYNAME							= getIndex(),	//改名卡

    PHP_UNION_GET_ICON_LIST                     = getIndex(), // 获取公会图标列表
    PHP_UNION_GET_UNION_LIST                    = getIndex(), // 获取公会列表
    PHP_UNION_APPLY_UNION                       = getIndex(), // 申请加入/退出公会
    PHP_UNION_CREATE_UNION                      = getIndex(), // 创建公会
    PHP_UNION_GET_UNION_INFO                    = getIndex(), // 获取公会信息
    PHP_UNION_MODIFY_UNION_INFO                 = getIndex(), // 修改公会信息
    PHP_UNION_GET_TASK_LIST                     = getIndex(), // 拉取工会任务
    PHP_UNION_GET_TASK_REFRESH                  = getIndex(), // 公会任务刷新
    PHP_UNION_TO_DONATE                         = getIndex(), // 向公会捐赠资金
    PHP_UNION_TO_BUYACTIVE						= getIndex(), // 购买活跃
    PHP_UNION_TO_UPLEVEL                        = getIndex(), // 公会升级
    PHP_UNION_GET_RANK_LIST                     = getIndex(), // 公会排行榜
    PHP_UNION_GET_REQ_LIST                      = getIndex(), // 公会申请列表
    PHP_UNION_TO_REVIEW_REQ                     = getIndex(), // 审核申请
    PHP_UNION_TO_DEAL_MEMBER                    = getIndex(), // 操作会员
    PHP_UNION_GET_DUTY_SETS                     = getIndex(), // 公会职务分布
    PHP_UNION_TO_RELEASE_NOTICE                 = getIndex(), // 发布公告
    PHP_UNION_GET_NOTICE_LIST                   = getIndex(), // 获取公会的公告列表
    PHP_UNION_GET_MEMBER_LIST                   = getIndex(), // 查看会员列表	
    PHP_UNION_GET_LAST_LIST                     = getIndex(), // 查看会员上周活跃列表
    PHP_UNION_PAY_ICON                          = getIndex(), // 购买公会图标
    PHP_UNION_DEAL_WEEK_GIFT                    = getIndex(), // 分配公会礼包
    PHP_UNION_GET_MONEY_GIFT                    = getIndex(), // 领取钱币礼包（除会长外）
    PHP_UNION_GET_WEEK_GIFT                     = getIndex(), // 领取礼包（会长）
    PHP_UNION_IGNORE_ALL_REQUEST                = getIndex(), // 一鍵忽略申請列表
    PHP_UNION_CONFIG                            = getIndex(), // 公会配置
    PHP_UNION_WATCHAD							= getIndex(), // 公会任务：广告
    PHP_UNION_BONUS_DETAIL					    = getIndex(), // 分配奖励详情（按活跃分配）
    PHP_UNION_AWARD_RECORD                      = getIndex(), // 领取奖励记录
    PHP_UNION_FIX_RED							= getIndex(), // 公会定时红包
    PHP_UNION_FIX_RED_RECORD					= getIndex(), // 公会生效列表
    PHP_UNION_VOTE_LIST							= getIndex(), // 公會審批列表
    PHP_UNION_VOTE_DETAILS						= getIndex(), // 公會審批詳情
    PHP_UNION_VOTE								= getIndex(), // 公會審批
    PHP_UNION_CREATE_CHECK						= getIndex(), // 創建公會檢測
    PHP_UNION_RED_BACK							= getIndex(), // 公会红包撤回

    PHP_UNION_AUCTION_RANKLIST 					= getIndex(),
    PHP_UNION_AUCTION_CONFIG					= getIndex(),
    PHP_UNION_AUCTION_BID_MAP					= getIndex(),
    PHP_UNION_MAP_AWARD 						= getIndex(),
    PHP_UNION_AUCTION_SIGNIN					= getIndex(), // 大富翁地圖報名
    PHP_UNION_ACTION_MAPUPDETAIL				= getIndex(), // 拉取试炼结束后的每个地图的晋级详情
    PHP_UNION_GETUNIONSHOP						= getIndex(), //工会商城配置
    PHP_UNION_SHOPBUY							= getIndex(), //工会商城购买
    PHP_UNION_GETUNIONSHOPV2	     		  	= getIndex(), //公会商城配置v2
    PHP_UNION_SHOPBUYV2							= getIndex(), //公会商城购买v2

    PHP_UNION_GETUNION_TURNINFO					= getIndex(), //公会转盘配置
    PHP_UNION_RECORDLIST				  		= getIndex(), //公会转盘记录
    PHP_UNION_TURNSTART				 			= getIndex(), //公会转盘转动
    PHP_UNION_TURNBUYTIMES				  		= getIndex(), //公会转盘购买次数

    PHP_UNION_GETMEMBERACTSUMRANKLIST	  		= getIndex(), //获取公會周排行榜列表
    PHP_UNION_GETMEMBERACTSUMRANKAWARD 			= getIndex(), //获取公會周排行榜獎勵
    PHP_UNION_HONOR_RECORD                      = getIndex(), //获取公会荣誉

    PHP_UNION_WAR_RANK                      	= getIndex(), //公会战赏金榜
    PHP_UNION_WAR_INFO                      	= getIndex(), //公会战配置


    PHP_UNION_WAR_UNION_RANK                    = getIndex(), //公会排行
    PHP_UNION_WAR_LEAGUE_RANK                   = getIndex(), //联盟排行
    PHP_UNION_WAR_UNION_RANK_HISTORY            = getIndex(), //公会上周排行
    PHP_UNION_WAR_BOSS_INFO						= getIndex(), //获取公会战BOSS数据

    PHP_UNION_LUCKY_BAG_CFG         			= getIndex(), //公会福袋配置
    PHP_UNION_LUCKY_BAG_SEND         			= getIndex(), //发公会福袋
    PHP_UNION_LUCKY_BAG_SIGNIN         			= getIndex(), //参与公会福袋
    PHP_UNION_LUCKY_BAG_CHECK         			= getIndex(), //公会福袋详情
    PHP_UNION_LUCKY_BAG_LIST         			= getIndex(), //公会福袋列表

    PHP_UNION_RELEASE_NOTICE_CHAT         		= getIndex(), //发布/编辑 群/联盟公告
    PHP_UNION_GET_NOTICE_CHAT         			= getIndex(), //拉取群/联盟公告

    PHP_UNION_GET_TREASURE_INFO				  	= getIndex(), //公会宝库信息
    PHP_UNION_GET_TREASURE_RECORD				= getIndex(), //公会宝库物品获取、消耗记录

    PHP_BRNN_GET_USERS_INFO						= getIndex(), // 根据UID获取用户信息

    INVISIBLE_GET_INVISIBLE						= getIndex(), //獲取隱身設定
    INVISIBLE_SET_INVISIBLE						= getIndex(), //設定隱身

    PHP_SUPERLOTTERY_CONFIG						= getIndex(), // 超級樂透配置
    PHP_SUPERLOTTERY_INFO						= getIndex(), // 当前进度信息
    PHP_SUPERLOTTERY_BUY					  	= getIndex(), // 超級樂透參與
    PHP_SUPERLOTTERY_RECORDLIST					= getIndex(), // 超級樂透記錄
    PHP_SUPERLOTTERY_GETLATESTTEN				= getIndex(), // 最近10條記錄

    PHP_NEWUSERAWARD_CONFIG						= getIndex(),
    PHP_NEWUSERAWARD_TURN						= getIndex(),

    PHP_MATCHFIGHT_GETHONOURFRAMEINFO			= getIndex(),
    PHP_MATCHFIGHT_GETHEADFRAMEINFO             = getIndex(), // 获取头像框信息
    PHP_MATCHFIGHT_SET_HEAD_FRAME               = getIndex(), // 设置头像框

    PHP_CALLBACK_SUPERIZECONFIG 				= getIndex(), //回歸禮包配置
    PHP_CALLBACK_CALLBIND 				  	    = getIndex(), //綁定接口
    PHP_CALLBACK_GETSUPERIZEAWARD 			    = getIndex(), //領取獎勵

    PHP_CALLBACK_VISITCONFIG 				  	= getIndex(), //回歸禮包配置
    PHP_CALLBACK_FRESHFRIENDS 				  	= getIndex(), //綁定接口
    PHP_CALLBACK_GETCALLBACKRECORD 			  	= getIndex(), //領取獎勵
    PHP_CALLBACK_GETAWARD 			  		  	= getIndex(), //領取獎勵

    PHP_PARTY_CONFIG                            = getIndex(), // 派对配置
    PHP_PARTY_INFO 								= getIndex(), // 派对数据
    PHP_PARTY_GET_AWARD 						= getIndex(), // 获得派对奖励
    PHP_PARTY_EXCHANGE_GOODS 					= getIndex(), // 兑换派对中的道具
    PHP_PARTY_RECORD 							= getIndex(), // 派对记录
    PHP_PARTY_AD                                = getIndex(), // 广告奖励

    PHP_SYSTEM_GETONLINEPEOPLEMERGE				= getIndex(), // 人数展示

    PHP_MSG_CENTER_EXTRA_GET_FRIEND_INFO		= getIndex(), // 获取IM好友额外信息
    PHP_MSG_CENTER_EXTRA_GET_FRIEND_INFO_LIST	= getIndex(), // 获取IM好友额外信息列表

    PHP_CLOSE_ACCOUNT_CONFIG                    = getIndex(), // 获取删除账号配置
    PHP_CLOSE_ACCOUNT_CHECK                     = getIndex(), // 删除账号账号检测
    PHP_CLOSE_ACCOUNT_COMMIT_OFF                = getIndex(), // 删除账号账号问卷提交
    PHP_CLOSE_ACCOUNT_CANCEL_OFF                = getIndex(), // 撤销账号删除申请
    PHP_CLOSE_ACCOUNT_CODE_EDIT                 = getIndex(), // 编辑授权码
    PHP_CLOSE_ACCOUNT_CODE_DEL                  = getIndex(), // 删除授权码

    PHP_ACTCENTERV2_CONFIG						= getIndex(), // 获取活动中心配置
    PHP_ACTCENTERV2_JUMP						= getIndex(), // 活动中心跳转
    PHP_ACTCENTERV2_CODE						= getIndex(), // 活动中心兑换码
    PHP_ACTCENTERV2_QUERY						= getIndex(), // 活动中心查询游戏状态
    PHP_ACTCENTERV2_PLAY						= getIndex(), // 活动中心更新游戏状态
    PHP_ACTCENTERV2_LOTTERY						= getIndex(), // 活动中心抽奖
    PHP_ACTCENTERV2_AWARD						= getIndex(), // 活动中心领奖
    PHP_ACTCENTERV2_RECORD						= getIndex(), // 活动中心记录
    PHP_ACTCENTERV2_ACCESS_REPORT				= getIndex(), // 活动中心上报访问信息
    PHP_ACTCENTERV2_JUMP_REPORT					= getIndex(), // 活动中心上报跳转信息
    PHP_ACTCENTERV2_REFRESH 			        = getIndex(), // 活动中心看广告刷新牌
    PHP_ACTCENTERV2_HALLINFO 			        = getIndex(), // 活动中心检测是否有领奖
    PHP_MATCH_CAMPAWARD							= getIndex(), //宝箱领取
    PHP_MATCH_CAMPUNLOCK 						= getIndex(), //鑰匙解鎖寶箱
    PHP_MATCH_CAMPFINISHTASK					= getIndex(), //某些特殊任务需要调用
    PHP_MATCH_CAMPBROADCAST						= getIndex(), //广播
    PHP_GAME_PAY_CHECK                          = getIndex(), //支付前检测
    PHP_SYSTEM_GETGAME_CLASSIFY					= getIndex(), //子游戏分类
    PHP_SYSTEM_GETGAME_CLASSIFY_NEW				= getIndex(), //新子游戏分类
    PHP_SHOP_CRYSTAL_EXCHANGETO_MONEY			= getIndex(), // 金条兑换银币
    PHP_AUCTIONHOUSE_INFO 						= getIndex(), // 拍卖行主接口
    PHP_AUCTIONHOUSE_SHOWPRICE 					= getIndex(), //拍卖行出价
    PHP_AUCTIONHOUSE_NEWAUCTION 				= getIndex(), //拍卖行上架物品

    PHP_UNION_WAR_LEAGUE_CHAT 					= getIndex(), //公会战联盟

    PHP_MATCH_MATCHSTATICCFG 					= getIndex(), //私信领取需要上报的配置
    PHP_MATCH_MATCHSTATIC 						= getIndex(), //上报接口

}

export let PrefabPath = {

	[PhpSocketCmd.PHP_CORE_LOGIN]						: "core.login",	// 登陆
	[PhpSocketCmd.PHP_CORE_INIT]						: "core.init",	// 登陆后初始化的配置信息
	[PhpSocketCmd.PHP_UPDATE]							: "system.update",	// 版本更新配置
	[PhpSocketCmd.PHP_CITIES]							: "system.cities",	// 城市配置
	[PhpSocketCmd.PHP_GETAPPRESOURCE]					: "system.getAppResource",	// 获取对应省份的城市资源
	[PhpSocketCmd.PHP_GETCITY_DIFFERENCE]				: "system.getWechatAccount",	//  获取获取地区的差异化配置
	[PhpSocketCmd.PHP_HALLVIEW_CONFIG]					: "system.gamesposCfg",	// 游戏位配置
	[PhpSocketCmd.PHP_HALLVIEW_CONFIG_SORT]				: "system.gamesposIds",	// 游戏位对应的game的id
	[PhpSocketCmd.PHP_HALLVIEW_GET_SLIDE_INFO] 			: "system.getSlideInfo", //新游戏选择页推荐位信息
	[PhpSocketCmd.PHP_GET_HALL_EVENT_INFO]              : "match.activityRecomm", //大厅活动入口配置
	[PhpSocketCmd.PHP_MODULELIST_CONFIG]				: "system.modules",	// 大厅支持的模块的配置，代理商等模块
	[PhpSocketCmd.PHP_LEVEL_MEDEL_CONFIG]				: "core.getLevelConfig",	// 等级配置信息
	[PhpSocketCmd.PHP_NOTICE]							: "notices.getList",	// 获取公告列表
	[PhpSocketCmd.PHP_UPDATE_USERINFO]					: "user.setuinfo",	// 更新用户信息，个人设置界面，修改昵称、头像、性别
	[PhpSocketCmd.PHP_GET_USERINFO]						: "user.getuinfo",	// 获取用户信息，可指定需要获取的参数内容
	[PhpSocketCmd.PHP_SEND_PAYMENT_ORDER]				: "order.create",	// 创建订单
	[PhpSocketCmd.PHP_SEND_PAYMENT_ORDER_TEST]			: "order.auditCreate",	// 联运版本下单
	[PhpSocketCmd.PHP_SEND_PAY_ORDER]					: "order.repost",	// IOS支付回调支付中心
	[PhpSocketCmd.PHP_ACTIVITY_NUMBER]					: "activity.number",	// 请求当前活动数量
	[PhpSocketCmd.PHP_TASK_GETWEICHATINFO]				: "tasks.getsharetopic",	// 获取微信分享中的内容（标题、链接、主题文字）

	[PhpSocketCmd.PHP_REPORT_IDFA_OR_GAID] 				: "idfareport.report", //上报广告id 等
	[PhpSocketCmd.PHP_ADFLAGREPORT_REPORT] 				: "adflagreport.report",
	
	// [PhpSocketCmd.PHP_H5_GAMESCONFIG] 				    : "system.h5GamesConfig", //子游戏配置接口
	// [PhpSocketCmd.PHP_H5_MAHJONG] 				        : "system.h5LevelInfoByGame",//子游戏场次信息

	[PhpSocketCmd.PHP_GET_RANK_LIST]				    : "rank.getranklist",	// 获取排行列表
	[PhpSocketCmd.PHP_GET_RANK_INFO]					: "rank.getrank",		// 获取某个用户排行信息
	[PhpSocketCmd.PHP_GET_RANK_GROUP]					: "rank.getrankgroup",	// 获取一组用户排行信息
	[PhpSocketCmd.PHP_GET_RANK_COUNT]					: "rank.getrankcount",	// 获取排行列表数量
	[PhpSocketCmd.PHP_REFRESH_RANK]						: "rank.refreshRank",	// 刷新排行榜

	[PhpSocketCmd.PHP_GET_RANK_TAB]						: "rank.tabs",	// 获取排行榜tab
	[PhpSocketCmd.PHP_KEEPALIVE]						: "user.keepalive",	// php心跳消息
	[PhpSocketCmd.PHP_GAME_PLAY_INFO]					: "user.playinfo",	// 请求php获取用户某个游戏的信息，比如战绩信息
	[PhpSocketCmd.PHP_GAME_PLAY_INFO_NEW] 				: "user.playinfo2",
	[PhpSocketCmd.PHP_ROOM_PAY_SEND_ORDER]				: "order.creat_order_stat",	// 下单完成后，上报订单信息
	[PhpSocketCmd.PHP_GET_MSGCODE]						: "system.msgcode",	// 注册时获取运营商电话号码
	[PhpSocketCmd.PHP_MSGUPCHECK]						: "system.msgupcheck",	// 注册，短信上行检测接口
	[PhpSocketCmd.PHP_LEVEL_PLAYER_NUM]					: "system.statLevelPlayersByGame",	// 短信上行检测接口
	[PhpSocketCmd.PHP_LOGIN_sendResetToken]				: "passport.sendResetToken",	// 注册登陆时，获取验证码
	[PhpSocketCmd.PHP_LOGIN_resetPwd]					: "passport.resetPwd",	// 通行证手机|邮箱账号重置密码
	[PhpSocketCmd.PHP_LOGIN_checkReg]					: "passport.checkReg",	// 检查账号是否注册
	[PhpSocketCmd.PHP_LOGIN_LOGIC_checkReg]				: "passport.checkReg",	// 	// 检查手机是否注册
	[PhpSocketCmd.PHP_IDIOM_FRESH]						: "wordcaptchas.refresh",	// 防作弊成语验证码刷新
	[PhpSocketCmd.PHP_REGISTER_GETCODE]					: "passport.regToken",	// 获取注册验证码
	[PhpSocketCmd.PHP_REGISTER_GETCODE_BY_VOICE]		: "passport.voiceToken",	// 语音验证获取注册验证码
	[PhpSocketCmd.PHP_LOGIN_bindPhone]					: "passport.reg",	// 通行证手机绑定
	[PhpSocketCmd.PHP_VERIFY_DEVICE]					: "userdevices.verify",	// 重置常用设备验证码
	[PhpSocketCmd.PHP_LOGIN_GETCODE] 	   				: "passport.loginToken",
	[PhpSocketCmd.PHP_SEND_GETUI_ID]					: "user.setPushToken",	// 上报个推id
	[PhpSocketCmd.PHP_FILLINFO_CONFIG]					: "user.awardSetUinfoCfg",	// 首次设置资料奖励配置
	[PhpSocketCmd.PHP_REGISTER_FILLINFO]				: "user.awardSetUinfo",	// 首次设置资料奖励领取
	[PhpSocketCmd.PHP_UPDATE_SAFEBOX]					: "user.updatesafebox",	// 更新保险箱资产，存取款
	[PhpSocketCmd.PHP_GET_SAFEBOX_CONFIG]				: "system.safeboxConfig",	// 获取保险箱配置
	[PhpSocketCmd.PHP_GET_MESSAGE]						: "message.getMess",	// 获取消息
	[PhpSocketCmd.PHP_READ_MESSAGE]						: "message.readNewMessage",	// 阅读消息
	[PhpSocketCmd.PHP_Radio_List]						: "broadcast.getlist",	// 获取广播列表
	[PhpSocketCmd.PHP_Radio_Send]						: "broadcast.send",	// 发送广播
	[PhpSocketCmd.PHP_Radio_Config]						: "broadcast.config", // 配置信息
	[PhpSocketCmd.PHP_Radio_Detail]						: "broadcast.detail", // 玩家广播状态信息
	[PhpSocketCmd.PHP_SHOP_DIAMOND_BUY]					: "diamond.buy",	// 兑换券商品购买物品
	[PhpSocketCmd.PHP_SHOP_DIAMOND_RECORD]				: "diamond.record",	// 兑换券商品购买记录
	[PhpSocketCmd.PHP_GAME_LEVEL_LIST]					: "system.getLevelInfoByGameV2",	// 获取游戏的场次配置
	[PhpSocketCmd.PHP_GAME_LEVEL_LIST_NEW]				: "system.getInfoBySeris",	// 新的获取游戏的场次配置
	[PhpSocketCmd.PHP_GAME_LEVEL_COUNT]					: "system.getLevelCnt",	// 房间列表，每个场次的在线人数
	[PhpSocketCmd.PHP_GAME_LEVELS_GROUP] 				: "system.getLevelsGroup", //根据gameId和level获取相同玩法分类的所有场次信息
	[PhpSocketCmd.PHP_HALL_GAME_PLAYER_NUM]				: "system.statPlayersByGame",	// 每个游戏的在线人数信息
	[PhpSocketCmd.PHP_HALL_GAME_MATCH_CONFIG]			: "system.getSubGameMatch",	// 每个游戏比赛入口可控配置
	[PhpSocketCmd.PHP_DAY_MISSION_GET_LIST]				: "mission.getList",	// 获取每日任务列表
	[PhpSocketCmd.PHP_DAY_MISSION_GET_REWARD]			: "mission.finish",	// 获取每日任务奖励
	[PhpSocketCmd.PHP_DAY_MISSION_GET_REWARD_ALL]		: "mission.finishAll",// 获取每日任务奖励
	[PhpSocketCmd.PHP_DAY_MISSION_SEND_SHARE_FLAG]		: "mission.setShareFlagNew",	// 每日签到广告图 
	[PhpSocketCmd.PHP_DAY_MISSION_WATCH_AD]				: "mission.watchAd",	// 更新广告进度 
	[PhpSocketCmd.PHP_HALL_BOTTOM_BUTTON]				: "system.getclienttoolbar",	// 客户端工具栏配置
	[PhpSocketCmd.PHP_clientMessages]					: "lang.clientMessages",	// 客户端提示语语言包
	[PhpSocketCmd.PHP_FRIENDS_SEND_MSG]					: "chat.send",	// 发送聊天消息
	[PhpSocketCmd.PHP_VIPPROPS]							: "shop.vipprops",	// VIP特权
	[PhpSocketCmd.PHP_IOS_SWITCH_3RDPay]				: "shop.switch3rdpay",	// IOS第三方支付开关
	[PhpSocketCmd.PHP_RANK_AWARD_PERMSG]				: "match.address",	// 排行榜领奖，填写领奖信息
	[PhpSocketCmd.PHP_USER_GETAWARDS]					: "user.getnewawards",	// 领取私信奖励
	[PhpSocketCmd.PHP_DIAMOND_DMDINIT]					: "diamond.dmdtabs",	// 新版兑换商城，获取配置
	[PhpSocketCmd.PHP_DIAMOND_DMDTABGOODS]				: "diamond.dmdtabgoods",	// 获取兑换券商品tab中的详细信息
	[PhpSocketCmd.PHP_MALL_VIP_AD]						: "shop.vipadv",	// 商城底部广告
	[PhpSocketCmd.PHP_GOODS_INFO]						: "shop.info",	// 获取商品列表
	[PhpSocketCmd.PHP_GOODS_PROP_INFO]					: "shop.propInfo", //获取道具商品列表
	[PhpSocketCmd.PHP_MARKET_TABS]						: "shop.tabcfg",	// 商城顶部的tab配置
	[PhpSocketCmd.PHP_VIP_PAYRECORD]          			: "shop.getLast30dayVipList", // 获取最新30天的Vip购买记录
	[PhpSocketCmd.PHP_CRYSTAL_BUY_GOODS]				: "crystal.buy",	// 用金条购买商品
	[PhpSocketCmd.PHP_SIGNINAWARD_SIGNININFO]			: "signinaward.getSigninInfos",	// 获取签到配置信息
	[PhpSocketCmd.PHP_SIGNINAWARD_SIGININ]				: "signinaward.signin",	// 领取签到奖励
	[PhpSocketCmd.PHP_SIGNINAWARD_GETVIDEOAWARD]		: "signinaward.getVideoAward",
	[PhpSocketCmd.PHP_SIGNINAWARD_GETSIGNINCALENDAR]	: "signinaward.getSigninCalendar",	// 获取签到日历
	[PhpSocketCmd.PHP_SIGNINAWARD_PICK] 				: "signinaward.pick", 			// 采摘接口
	[PhpSocketCmd.PHP_SIGNINAWARD_REQUESTCONTINUEAWARD] : "signinaward.requestContinueAward", 			// 连续奖励领取接口

	[PhpSocketCmd.PHP_MONEYTREE_GET_MAX_CONFIG]			    : "signinaward.getMaxConfig",			     //摇钱树树各等级奖励配置接口
	[PhpSocketCmd.PHP_MONEYTREE_GET_CONFIG]					: "tree.config",							 //摇钱树v2 获取配置
	[PhpSocketCmd.PHP_MONEYTREE_GET_INFO]  					: "tree.getInfo", 	  						 //摇钱树v2 获取信息
	[PhpSocketCmd.PHP_MONEYTREE_GET_INFO_LIST]  							: "tree.getInfoList", 						 //摇钱树v2 获取信息列表
	[PhpSocketCmd.PHP_MONEYTREE_GET_FRIEND_MID_LIST]  					: "tree.getFriendMidList",					 //摇钱树v2 获取好友mid数组
	[PhpSocketCmd.PHP_MONEYTREE_TO_WATERING]    							: "tree.toWatering",  						 //摇钱树v2 浇水
	[PhpSocketCmd.PHP_MONEYTREE_TO_PICK]    								: "tree.toPick",      						 //摇钱树v2 采摘
	[PhpSocketCmd.PHP_MONEYTREE_TO_WEEDING]    							: "tree.toWeeding",      					 //摇钱树v2 除草
	[PhpSocketCmd.PHP_MONEYTREE_TO_FERTILIZE] 							: "tree.toFertilize",						 //摇钱树v2 施肥
	[PhpSocketCmd.PHP_MONEYTREE_GET_SUMMARY]    							: "tree.getSummary",   						 //摇钱树v2 统计信息
	[PhpSocketCmd.PHP_MONEYTREE_GET_VISITOR_RECORD_CONFIG]				: "tree.getVisitorRecordConfig",			 //摇钱树v2 访客动态提示语配置
	[PhpSocketCmd.PHP_MONEYTREE_GET_VISITOR_RECORD_LIST]					: "tree.getVisitorRecordList",				 //摇钱树v2 获取访客记录
	[PhpSocketCmd.PHP_MONEYTREE_SET_PUSH_SWITCH]							: "tree.pushSwitch",						 //摇钱树v2 推送开关
	[PhpSocketCmd.PHP_MONEYTREE_GET_RELATIONSHIP_CONFIG]					: "tree.relationshipConfig",				 //摇钱树v2 获取关系配置
	[PhpSocketCmd.PHP_MONEYTREE_RELATIONSHIP_CHECK] 						: "tree.relationshipCheck",					 //摇钱树v2 关系检查
	[PhpSocketCmd.PHP_MONEYTREE_RELATIONSHIP_QUERY]						: "tree.relationshipQuery",					 //摇钱树v2 关系查询
	[PhpSocketCmd.PHP_MONEYTREE_CREATE_RELATIONSHIP_REQUEST_TOKEN] 		: "tree.createRelationshipRequestToken",	 //摇钱树v2 创建关系申请Token
	[PhpSocketCmd.PHP_MONEYTREE_CREATE_RELATIONSHIP_REQUEST_TOKEN_LIST] 	: "tree.createRelationshipRequestTokenList", //摇钱树v2 创建关系申请Token
	[PhpSocketCmd.PHP_MONEYTREE_CONFIRM_RELATIONSHIP_REQUEST]			: "tree.confirmRelationshipRequest",		 //摇钱树v2 确认关系申请
	[PhpSocketCmd.PHP_MONEYTREE_RELATIONSHIP_BROKEN]						: "tree.relationshipBroken",				 //摇钱树v2 解除关系
	[PhpSocketCmd.PHP_MONEYTREE_PET_RENAME]								: "tree.petEdit",						 	 //摇钱树v2 宠物修改昵称
	[PhpSocketCmd.PHP_MONEYTREE_PET_CHANGE_STATUS]						: "tree.petChangeStatus",					 //摇钱树v2 宠物修改状态
	[PhpSocketCmd.PHP_MONEYTREE_GET_REPAY_AND_FEED_LIST]					: "tree.getPetRepayAndFeedList",			 //摇钱树v2 获取打赏和喂食列表
	[PhpSocketCmd.PHP_MONEYTREE_REPAY]									: "tree.repay",								 //摇钱树v2 打赏
	[PhpSocketCmd.PHP_MONEYTREE_ACCEPT_LUCKY_BAG]						: "tree.acceptLuckyBag",					 //摇钱树v2 领取福袋
	[PhpSocketCmd.PHP_MONEYTREE_GET_LOVERS_GIFT_INFO]					: "tree.getLoversGiftInfo",					 //摇钱树v2 获取情侣礼物数据
	[PhpSocketCmd.PHP_MONEYTREE_SEND_LOVERS_GIFT]						: "tree.sendLoversGift",					 //摇钱树v2 赠送情侣道具
	[PhpSocketCmd.PHP_MONEYTREE_GET_LOVERS_GIFT_LIST]					: "tree.getLoversGiftList",					 //摇钱树v2 拉取情侣礼物礼物
	[PhpSocketCmd.PHP_MONEYTREE_ACCEPT_LOVERS_GIFT]						: "tree.acceptLoversGift",					 //摇钱树v2 领取情侣礼物
	[PhpSocketCmd.PHP_MONEYTREE_PET_SHOW]								: "tree.petShow",					 		 //摇钱树v2 控制宠物显示
	[PhpSocketCmd.PHP_MONEYTREE_GET_HELPPICK_RECORD]						: "tree.getLatestHelpPickRecord",
	[PhpSocketCmd.PHP_MONEYTREE_PET_INFO] 								: "tree.petInfo", 							 //摇钱树配置接口宠物数据独立出来
	[PhpSocketCmd.PHP_MONEYTREE_PET_DETAIL] 								: "tree.getPetByType", 						 //摇钱树接口宠物单个数据

	[PhpSocketCmd.PHP_PROPS_INFO]						: "props.propsCoreInfo",	// 请求自己的道具信息
	[PhpSocketCmd.PHP_VIP_LEVEL]							: "props.viplevel",	// 请求自己的VIP等级
	[PhpSocketCmd.PHP_LIMIT_GOODS_INFO]					: "props.getLimitGoodsInfo",
	[PhpSocketCmd.PHP_BUY_MALL_PROP]						: "shop.props",	// 购买道具
	[PhpSocketCmd.PHP_NEW_GOODS_BASE]					: "shop.getgoodsbase",	// 物品配置
	[PhpSocketCmd.PHP_GOODS_DETAIL_INFO]					: "shop.goodsbasedetail",	// 据物品类型请求物品详细信息
	[PhpSocketCmd.PHP_PROPS_VIPINFO]						: "props.vipInfo", //请求自己的vip时效
	[PhpSocketCmd.PHP_PROPS_INTER_CONFIG]			    : "props.interPropsConfig", //互动表情配置

	[PhpSocketCmd.PHP_FRIEND_GIFT_CONFIG]			    : "friendgift.config",	// 好友礼物配置
	[PhpSocketCmd.PHP_FRIEND_GIFT_ASK]					: "friendgift.ask",	    // 好友礼物索要
	[PhpSocketCmd.PHP_FRIEND_GIFT_SEND]					: "friendgift.send",	// 好友礼物赠送
	[PhpSocketCmd.PHP_FRIEND_GIFT_ACCEPT]				: "friendgift.accept",	// 好友礼物接收
	[PhpSocketCmd.PHP_FRIEND_GIFT_TOKEN_CHECK]			: "friendgift.tokenCheck",	// 好友礼物信息状态检索
	[PhpSocketCmd.PHP_FRIEND_GIFT_EXPIRED_CHECK]			: "friendgift.expiredCheck",	// 过期礼物检测
	[PhpSocketCmd.PHP_FRIEND_GIFT_PUSH_SEND_INFO]	    : "friendgift.pushSendInfo",	// 保存赠送信息
	[PhpSocketCmd.PHP_FRIEND_GIFT_GET_SEND_INFO]			: "friendgift.getSendInfoList",	// 拉取赠送信息
	[PhpSocketCmd.PHP_FRIEND_GIFT_CONFIG_SMALL] 			: "friendgift.configSmall", // 特惠礼包礼物配置
	[PhpSocketCmd.PHP_FRIEND_GIFT_SEND_FOR_PROP] 		: "friendgift.sendForProp", // 神秘商店的赠送
	[PhpSocketCmd.PHP_FRIEND_GIFT_CONFIG_DAYGIFT]		: "friendgift.configDaygift", //节日礼包赠送和索要的数据
	[PhpSocketCmd.PHP_FRIEND_GIFT_BACK]					: "friendgift.quickBack", //好友礼物退回



	[PhpSocketCmd.PHP_SHARE_TEMPLE]						: "mission.getShareTopicList",	// 获取分享主题模板
	[PhpSocketCmd.PHP_REQUEST_MATCH_LIST]				: "match.lists",	// php请求比赛列表since15/10/26
	[PhpSocketCmd.PHP_GAME_LABEL_LIST]					: "match.gameLabelList",
	[PhpSocketCmd.PHP_AD_MC_LIST]						: "ad.mclist",	// 比赛广告配置
	[PhpSocketCmd.PHP_REQUEST_MATCH_DETAIL]				: "match.detail",	// 获取某个比赛奖励，描述信息
	[PhpSocketCmd.PHP_REQUEST_MATCH_BASIC]				: "match.basic",	// 获取某个比赛的完整信息，不包括奖励	//
	[PhpSocketCmd.PHP_REQUEST_MATCH_CHAMPIONRANK]		: "match.championrank",	// 获取冠军榜
	[PhpSocketCmd.PHP_REQUEST_MATCH_AD]					: "match.rollImgs",	// 比赛页的广告

	[PhpSocketCmd.PHP_AGENCY_CONFIG]						: "agent.agentConfig",	// 代理商系统配置信息

	[PhpSocketCmd.PHP_BAG_PROP_ABANDON]					: "bag.abandon",	// 丢弃背包内道具
	[PhpSocketCmd.PHP_BAG_PROP_INFO]						: "bag.info",	// 获取背包内道具列表
	[PhpSocketCmd.PHP_USE_PROPS]							: "props.consume",	// 请求使用房间道具


	// [PhpSocketCmd.PHP_SLOT_MACHINE_SWITCH]				: "slot.getSwitch",	// 获取老虎机开关配置
	// [PhpSocketCmd.PHP_SLOT_MACHINE_CONFIG]				: "slot.getConfig",	// 获取老虎机配置
	// [PhpSocketCmd.PHP_SLOT_MACHINE_REWARD]				: "slot.setDraw",	// 老虎机抽奖
	// [PhpSocketCmd.PHP_SLOT_MACHINE_RECORD]				: "slot.getHistory",	// 获取老虎机抽奖记录
	// [PhpSocketCmd.PHP_SLOT_MACHINE_GAME_SWITCH]			: "slot.getGameSwitch",	// 获取小游戏开关配置


	[PhpSocketCmd.PHP_IOS_FILTER_OPEN]					: "system.iosFilterOpen",	// ios审核过滤开关
	[PhpSocketCmd.PHP_ANDROID_FILTER_OPEN]				: "system.andriodFilterOpen",	// android审核过滤开关
	[PhpSocketCmd.PHP_REPORT_PLAYER]						: "jubao.setData",	// 举报

	[PhpSocketCmd.PHP_MARKET_TABS_AD]					: "goodsdocument.getData",	// 商城广告
	[PhpSocketCmd.PHP_REPORT_GAME_VERSION]				: "system.saveGameVer",	// 子游戏版本号上报一次启动只会上报一次
	[PhpSocketCmd.PHP_ROOM_GET_GAME_BG]					: "system.getGameBg",	// 房间背景桌布等配置

	// [PhpSocketCmd.PHP_REQUEST_SILVER_DATA]				: "silver.show",	// 银元场任务
	[PhpSocketCmd.PHP_GET_EXTERNAL_IMDOMAIN]				: "externals.getImdomain",	// 获取消息中心配置网址
	[PhpSocketCmd.PHP_SMS_INVITE_FRIEND]					: "friends.sendInviteMsg",	// 短信邀请好友
	[PhpSocketCmd.PHP_FRIENDS_AD]						: "friends.ad",	// 消息列表广告

	[PhpSocketCmd.PHP_PASSWORD_PUSH_INFO]				: "command.generate",	// 获取口令
	[PhpSocketCmd.PHP_PASSWORD_POP_INFO]					: "command.get",	// 获取口令数据，解析口令
	[PhpSocketCmd.PHP_SMS_INVITE_FRIEND_LIST]			: "friends.tokenInviteMsg",	// 邀请通讯录的好友

	[PhpSocketCmd.PHP_PACKAGE_BAGLIST]					: "bag.boxlist",	// 拉取背包列表
	[PhpSocketCmd.PHP_PACKAGE_USE]						: "bag.boxuse",		// 合成，使用，丢弃等功能都用这个接口
	[PhpSocketCmd.PHP_PACKAGE_SALE]						: "bag.boxsale",    // 物品回收购买
	[PhpSocketCmd.PHP_PACKAGE_SEND]						: "bag.boxsend",	// 赠送
	[PhpSocketCmd.PHP_PACKAGE_SELL]						: "bag.reverse",	// 回兑
	[PhpSocketCmd.PHP_PACKAGE_RECORD]					: "bag.boxRecord",	// 拉取兑换历史记录
	[PhpSocketCmd.PHP_SCAN_SHANGJIA]						: "bag.scanShangjiaGoods",	// 扫描线下商家二维码
	[PhpSocketCmd.PHP_EXCHANGE_APPLY]					: "bag.exchangeApply",	// 线下商家兑换申请
	[PhpSocketCmd.PHP_PACKAGE_REFRESH_PROP]				: "bag.getboxItemIDsInfo",	// 根据物品ID获取玩家对应的该物品信息
	[PhpSocketCmd.PHP_PACKAGE_GET_CONTENT]               : "bag.giftbagContent",  // 星空礼盒开启
	[PhpSocketCmd.PHP_PACKAGE_PET_EXCHANGE]              : "bag.boxExchange",  // 宠物回兑
	[PhpSocketCmd.PHP_PACKAGE_ELECTRONICCODECHECK]		: "bag.electronicCodeCheck", // 赞助赛二维码查看上报

	[PhpSocketCmd.PHP_GET_NEXT_LOOP_MATCH]				: "match.getnextloopmatch",	// 获取循环赛信息

	[PhpSocketCmd.PHP_GET_FLOATBALL_CONFIG]				: "system.getAssistiveBallCfg",	// 拉取浮动球配置信息

	[PhpSocketCmd.PHP_REQUEST_MATCH_TAG_LIST]			: "match.taglist",	// 比赛标签列表
	[PhpSocketCmd.PHP_MATCH_RECOMMEND_LIST]				: "match.getIndexPos",	// 比赛推荐位列表
	[PhpSocketCmd.PHP_HOLIDAYS_BG]						: "system.getHolidaysBg",	// 获取节假日特色背景图
	[PhpSocketCmd.PHP_MATCH_RECORD_STATISTICS]			: "user.matchstats",	// 比赛战绩统计
	[PhpSocketCmd.PHP_MATCH_RECORD_MATCH_LIST] 			: "user.matchrecord", // 比赛战绩列表

	[PhpSocketCmd.PHP_MATCH_RECORD_BREAK_LIST] 			: "matchbreak.recordDetail", // 比赛詳情，


	[PhpSocketCmd.PHP_BINDATOM]							: "agent.binda2m",	// 代理商V2.0-客户端扫码绑定代理商
	[PhpSocketCmd.PHP_BINDATOMBYCOOKIE]					: "agent.bindA2mByCookie",	// 客户端通过Cookie来进行绑定
	[PhpSocketCmd.PHP_BINDATOMH5INFO]					: "agentlua.h5CookieBand",	// 绑定代理商H5信息

	[PhpSocketCmd.PHP_GOLDBAR_CONFIG]					: "crystal.moneyExchangeConfig",	// 获取金条兑换的配置
	[PhpSocketCmd.PHP_GOLDBAR_EXCHANGE]					: "crystal.moneyExchange",	// 兑换金条

	[PhpSocketCmd.PHP_PRIVATE_ROOM_CONFIG]				: "system.privateroom",	// 私人房配置
	[PhpSocketCmd.PHP_PRIVATE_ROOM_RECORD_LIST]			: "privateroom.records",	// 私人房战绩
	[PhpSocketCmd.PHP_PRIVATE_ROOM_RECORD_DETAIL]		: "privateroom.detail",	// 私人房战绩详情
	[PhpSocketCmd.PHP_PRIVATE_ROOM_SUMMARY]				: "privateroom.summary",	// 私人房信息(本月战绩，轮播图配置)
	[PhpSocketCmd.PHP_PRIVATE_ROOM_REPLAY_DATA]          : "privateroom.replayinfo", // 私人房回放数据请求
	[PhpSocketCmd.PHP_PRIVATE_ROOM_TIMECONFIG]			: "privateroom.timeConfig", //私人房記錄篩選日期配置
	[PhpSocketCmd.PHP_PRIVATE_ROOM_SUMMARY_PRO]			: "privateroom.summaryNew", //按日期區間拉取戰績匯總
	[PhpSocketCmd.PHP_PRIVATE_ROOM_RECORD_LIST_PRO]		: "privateroom.recordsNew", //按日期區間拉取戰績
	[PhpSocketCmd.PHP_PRIVATE_ROOM_FEED_BACK]			: "privateroom.feedback", //私人房大厅界面提交反馈
	[PhpSocketCmd.PHP_PRIVATE_ROOM_RECENT_PLAY] 			: "privateroom.nearPlay", //私人房最近一起玩過牌的玩家信息

	[PhpSocketCmd.PHP_REDENVELOPE_CONFIG]				: "lucky.getLuckyConf",	// 红包配置
	[PhpSocketCmd.PHP_REDENVELOPE_SEND]					: "lucky.shareLuckyMoney",	// 发送红包
	[PhpSocketCmd.PHP_REDENVELOPE_SEND_LIST]				: "lucky.shareLuckyList",	// 红包发送历史记录
	[PhpSocketCmd.PHP_REDENVELOPE_DETAIL]				: "lucky.getLuckyDetail",	// 红包领取详情

	[PhpSocketCmd.PHP_INVITATIONAL_MY_APPLY_LISTS]		: "matchinvite.myApplyLists",	// 我报名的列表

	[PhpSocketCmd.PHP_SHARE_REPORT]						: "report.shareSend",	// 分享上报

	[PhpSocketCmd.PHP_SEND_APK_COMMENTS]					: "agentlua.mapIpkey",	// apk分包上报
	[PhpSocketCmd.PHP_PREVENTCHEAT_UPLOAD]				: "simulator.upInfo",	// 上传数据
	[PhpSocketCmd.PHP_PREVENTCHEAT_CHECK]				: "simulator.isSimulator",	// 过滤数据配置
	[PhpSocketCmd.PHP_PREVENTCHEAT_CONFIG]				: "simulator.getConfig",	// 请求检查是否为模拟器
	// [PhpSocketCmd.PHP_DIAMOND_GETEXCHANGEDROPCFG]		: "diamond.getExchangedropCfg",	// 获取牌局内的掉落任务
	// [PhpSocketCmd.PHP_DIAMOND_TAKEEXCHANGEDROP]			: "diamond.takeExchangedrop",	// 领取牌局任务的奖励
	[PhpSocketCmd.PHP_MATCH_LIMIT_REPORT]				: "report.quickrecom",	// 比赛上报
	// [PhpSocketCmd.PHP_LADDER_CONFIG]						: "game.ladderGrade",	// 天梯系统配置
    [PhpSocketCmd.LUA_TEAHOUSE_CONFIG] 					: "teaconfig.getConfig",

    [PhpSocketCmd.PHP_DEBITSNOTICE_FORWARDNOTICE] 		: "debitsnotice.forwardnotice",
    [PhpSocketCmd.PHP_DEBITSNOTICE_FORWARDNOTICE_HMS]	: "order.forwardnoticeHMS",
    [PhpSocketCmd.PHP_LOGIN_userBind] 					: "userbind.userBind",
    [PhpSocketCmd.PHP_LOGIN_sendCode]      				: "userbind.sendCode",
    [PhpSocketCmd.PHP_GGL_TICKET_USER] 					: "login.useBagShangJiaItem",//台灣地推刮刮樂

    //////////////////////////////////////////-邮箱登录专用////////////////////////////////////////-
    [PhpSocketCmd.PHP_LOGIN_EAMIL_checkReg] 			: "passport.checkRegEmail",
	[PhpSocketCmd.PHP_LOGIN_EAMIL_sendResetToken] 	    : "passport.sendTokenEmail",
	[PhpSocketCmd.PHP_LOGIN_EAMIL_resetPwd] 	   		: "passport.sendResetEmailToken",
	[PhpSocketCmd.PHP_LOGIN_EAMIL_bindEmail]      	    : "passport.bindEmail",
	[PhpSocketCmd.PHP_REGISTER_EAMIL_GETCODE] 	   	    : "passport.sendTokenEmail",

	[PhpSocketCmd.PHP_LOGIN_SENDEMAILCODE]	        : "passport.sendEmailCode",
	[PhpSocketCmd.PHP_LOGIN_EMAILREG]                : "passport.emailReg",

	//////////////////////////////////////////-邮箱登录专用////////////////////////////////////////-

    [PhpSocketCmd.PHP_SIGN_LIST_UPGRADE] : "match.getPassMatchPreInfo",

    [PhpSocketCmd.PHP_SJ_BIND] : "sjbindmid.bindSecondSj",
    [PhpSocketCmd.PHP_SJ_BIND_PLAYER] : "sjbindmid.bindmid",
    [PhpSocketCmd.PHP_RECEIVE_TICKET] : "login.getRewardInfo",
    [PhpSocketCmd.PHP_HAS_EXCHANGE_TICKET] : "login.checkExchangeStatus",
    [PhpSocketCmd.PHP_REPORT_DIALOG] : "login.sendClientMessageLog",
    [PhpSocketCmd.PHP_FBLOGIN_PARAM_REPORT] : "report.reportClientFB",
    [PhpSocketCmd.PHP_TICKET_TRANSFER] : "login.ticketTransfer",

    //////////////////////////////////////////-排名赛start////////////////////////////////////////-
    // 排名赛奖池
    [PhpSocketCmd.PHP_MATCH_POINT_PRIZENUM]		: "matchpoint.getPrizenum",
    // 排名赛奖券信息
    [PhpSocketCmd.PHP_MATCH_POINT_PROPSINFO] 	: "matchpoint.getPropsInfo",
    // 排名赛列表
    [PhpSocketCmd.PHP_MATCH_POINT_RANK_LIST] 	: "matchpoint.getMatchRank",
    // 比赛报名玩家列表（头像和数量）
    [PhpSocketCmd.PHP_MATCH_POINT_PLAYER_LIST] 	: "matchpoint.getPlayerList",
    // 排名赛战绩排名列表
    [PhpSocketCmd.PHP_MATCH_POINT_RECORD_RANK_LIST] : "matchpoint.getPointScoreRank",

    //////////////////////////////////////////-排名赛end////////////////////////////////////////-

    //////////////////////////////////////////-闯关赛start////////////////////////////////////////-
    // 闯关赛列表
    [PhpSocketCmd.PHP_MATCH_CHUANGGUAN_RANK_LIST] 	: "matchbreak.getWinnerRecord",

    // 排名赛战绩排名列表
    // [PHP_MATCH_POINT_RECORD_RANK_LIST] : "matchpoint.getPointScoreRank",
    //////////////////////////////////////////-排名赛end////////////////////////////////////////-

	//////////////////////////////香港手机登录start//////////////////////////////
	//檢測手機號注冊情況
	[PhpSocketCmd.PHP_REGISTER_CHECK_PHONE_NUM]		: "userbind.checkPhoneNum",
	// 手机注册
	[PhpSocketCmd.PHP_REGISTER_REG_PHONE] 			: "userbind.regPhone",
	// 手机发送验证码
	[PhpSocketCmd.PHP_REGISTER_SEND_PHONE_CODE] 		: "userbind.sendPhoneCode",
	// 校验手机号是否注册
	[PhpSocketCmd.PHP_LOGIN_PHONE_CHECK_REG_PHONE] 	: "userbind.checkRegPhone",
	// 重置/找回密码
	[PhpSocketCmd.PHP_LOGIN_PHONE_RESET_TOKEN] 		: "userbind.sendResetPhoneToken",
	// 邮箱账号升级手机账号
	[PhpSocketCmd.PHP_LOGIN_EMAIL_BIND_PHONE] 		: "userbind.emailBindPhone",
	// 获取区号
	[PhpSocketCmd.PHP_LOGIN_GET_ZONE] 				: "userbind.getZone",

	//換綁時間限制
	[PhpSocketCmd.PHP_PHONE_CHANGELIMIT] 			: "userbind.phoneChangeLimit",
	//验证旧的手机号码
	[PhpSocketCmd.PHP_PHONE_CHECKOLD] 				: "userbind.phoneCheckOld",
	//绑定新的手机号码
	[PhpSocketCmd.PHP_PHONE_CHANGE] 					: "userbind.phoneChange",
	//第三方账号升级
	[PhpSocketCmd.PHP_PHONE_UPDATEACCOUNT] 			: "userbind.updateAccount",
	//////////////////////////////香港手机登录end//////////////////////////////

	//////////////////////////////香港刮刮乐start(大厅同步)//////////////////////////////
	// 获取刮刮乐幸运数字奖项
	[PhpSocketCmd.PHP_SCRATCHCARD_GET_LUCKY] 			: "scratchcard.getLucky",
	// 获取招财进宝奖项
	[PhpSocketCmd.PHP_SCRATCHCARD_GET_FORTUNES] 			: "scratchcard.getFortunes",
	// 幸运数字兑奖
	[PhpSocketCmd.PHP_SCRATCHCARD_CASH_LUCK_PRIZE] 	 	: "scratchcard.cashLuckyPrize",
	// 招财进宝兑奖
	[PhpSocketCmd.PHP_SCRATCHCARD_CASH_FORTUNES_PRIZE] 	: "scratchcard.cashFortunesPrize",
	// 购买刮刮卡
	[PhpSocketCmd.PHP_SCRATCHCARD_BUY_CARD] 				: "scratchcard.buyCard",
	// 刮刮乐游戏列表
	[PhpSocketCmd.PHP_SCRATCHCARD_GET_CARD_LIST] 		: "scratchcard.getCardList",
	//////////////////////////////香港手机登录end//////////////////////////////

	//////////////////////////////闯关赛//////////////////////////////
	[PhpSocketCmd.PHP_MATCH_CHUANGGUAN_PRIZENUM]		 	: "matchbreak.getPrizenum",
	[PhpSocketCmd.PHP_MATCH_CHUANGGUAN_LAST_POOLNUM]		: "matchbreak.getLastPrizenum",//上期奖池
	[PhpSocketCmd.PHP_MATCH_CHUANGGUAN_BROADCAST_LIST]	: "matchbreak.getBroadcastList",

	//////////////////////////////新版大厅//////////////////////////////
	[PhpSocketCmd.PHP_NEWEST_HALL]						: "match.newestHall",
	[PhpSocketCmd.PHP_MATCH_FIXED_TIME_GET_APPLY_NUM] 	: "matchfixed.getApplyNum",
	[PhpSocketCmd.PHP_MATCH_NEWEST_GET_MAX_POOL]			: "match.getMaxPool",
	[PhpSocketCmd.PHP_MATCH_NEWEST_GET_ONLINE_PEOPLE]	: "match.getOnlinePeople",
	[PhpSocketCmd.PHP_MATCH_NEWEST_GET_ONLINE_PEOPLE_TOTAL]	: "match.getMatchPeople",
	[PhpSocketCmd.PHP_MATCH_NEWEST_GET_SUB_GAME_ICON_CONFIG] : "match.getSubGameIconConfig",
	[PhpSocketCmd.PHP_MATCH_POINT_GET_POOL_LINE]			: "matchpoint.getPoolLine",
	[PhpSocketCmd.PHP_MATCH_NEWEST_GET_MATCH_LIST_UPDATE_TIME] : "match.getMatchListUpdateTime",
	[PhpSocketCmd.PHP_MATCH_NEWEST_GET_ACTIVITY] 		: "match.activity",
	//////////////////////////////新版大厅end//////////////////////////////

	//////////////////////////////社区赛//////////////////////////////
	[PhpSocketCmd.PHP_MATCH_COMMUNITY_EXCHANGE]			: "matchcommunity.exchange",
	[PhpSocketCmd.PHP_MATCH_COMMUNITY_INQUIRE_EXCHANGE_STATE] : "matchcommunity.inquireExchangeState",
	//////////////////////////////社区赛end//////////////////////////////

	[PhpSocketCmd.PHP_CONTINUE_MATCH_INFO] 				: "match.continueMatch",

	//////////////////////////////現金提取//////////////////////////////
	[PhpSocketCmd.PHP_ADD_BANK_ACCOUNT] 				: "match.addAccount",	//增加賬號
	[PhpSocketCmd.PHP_GET_BANK_ACCOUNT] 				: "match.getAccount",	//獲取銀行賬號信息
	[PhpSocketCmd.PHP_ADD_BANK_APPLY] 				: "match.addApply",		//現金提取
    //////////////////////////////現金提取end//////////////////////////////

   	////////////////////////////-主题赛//////////////////////////////
    [PhpSocketCmd.PHP_MATCH_THEME]					: "match.theme",
    [PhpSocketCmd.PHP_MATCH_THEME_GET_RANK_ID_LIST]	: "match.getThemeRankIdList",
    [PhpSocketCmd.PHP_MATCH_THEME_GET_RANK_LIST]		: "match.getThemeRankList",
    ////////////////////////////-主题赛end//////////////////////////////


    //////////////////////////////线下赛//////////////////////////////////
    [PhpSocketCmd.PHP_SAVE_TICKET_INFO] : "match.saveTicketInfo",
    [PhpSocketCmd.PHP_GET_TICKET_INFO]  : "match.getTicketInfo",
    [PhpSocketCmd.PHP_OFFLINE_LICENCE_COMMIT] : "match.editUserInfo",
    [PhpSocketCmd.PHP_CHECK_USER_IS_BIND] : "match.checkUserIsBind",
    [PhpSocketCmd.PHP_CHECK_USER_IS_ADMIN] : "match.checkIsAdminUser",
    [PhpSocketCmd.PHP_GET_OFFLINE_TICKET_POP_LIST] : "match.getOfflineTicketPopList",
    [PhpSocketCmd.PHP_GET_OFFLINE_MATCH_STATUS] : "match.getOfflineMatchStatus",
    [PhpSocketCmd.PHP_MATCH_GET_HONOR_LIST] : "match.getHonorList",
    [PhpSocketCmd.PHP_SEND_TICKET]	: "match.sendTicket",
    [PhpSocketCmd.PHP_OFFLINE_IMPLICIT_PROP] : "match.offlineImplicitProp",
    [PhpSocketCmd.PHP_OFFLINE_RELIVE] : "match.offlineRelive",
    [PhpSocketCmd.PHP_GET_MATCH_ALBUM] : "match.getAlbum",
    [PhpSocketCmd.PHP_GET_SUB_ALBUM] : "match.getSubAlbum",
	[PhpSocketCmd.PHP_MATCH_GET_SPONSOR_LIST] : "match.getSponsorList", // 赞助赛配置单独刷新接口
	[PhpSocketCmd.PHP_GET_MATCH_BROADCAST] : "match.getMatchBroadcast", // 比赛大厅广播
    [PhpSocketCmd.PHP_MATCH_GET_SPONSORAWARD_RECORD] : "match.getSponsorAwardRecord",// // 福利賽获奖详情
	[PhpSocketCmd.PHP_MATCH_GET_ENDSPONSORMATCH] : "match.getEndSponsorMatch", ////福利赛已经结束的比赛

    //////////////////////////////广告////////////////////////////////////////
    [PhpSocketCmd.PHP_ADPOS_GET_CONFIG]                      : "adpos.getConfig",
    [PhpSocketCmd.PHP_ADPOS_GET_BY_POS]                      : "adpos.getByPos",
    [PhpSocketCmd.PHP_MATCH_CAN_AD_SIGN]                     : "adpos.matchCanAdSign",
    [PhpSocketCmd.PHP_ADWATCH_REPORT]	                    : "adpos.adWatchReport",
    [PhpSocketCmd.PHP_ACTADWATCH_REPORT]	                    : "adpos.actAdReport",
    [PhpSocketCmd.PHP_AD_LOSE_GIFT]	                        : "adpos.loseGiftSend",     // 看广告免损失
    [PhpSocketCmd.PHP_AD_DOUBLE_GIFT]	                    : "adpos.doubleGiftSend",     // 看广告双倍
    
    [PhpSocketCmd.PHP_AD_TREE_WATCH]	                        : "tree.treeWatchAd",     // 摇钱树看广告
    [PhpSocketCmd.PHP_AD_LOTTERYBOX_WATCH]	                : "lotteryboxnew.watchAd",     // 看广告免费开宝箱
    [PhpSocketCmd.PHP_AD_USE_COUNT_CARD]	                    : "adpos.countCardSend",     // 使用记牌器
    [PhpSocketCmd.PHP_AD_LOTTERYBOX_TICKET]	                : "lotteryboxnew.watchAdForTicket",     // 看广告免费开宝箱
    [PhpSocketCmd.PHP_AD_GET_LEFT_TIMES]                     : "adpos.getLeftAdTimes",  // 查询广告剩余次数 传posid
    [PhpSocketCmd.PHP_EXT_AD_CHECK]                          : "adpos.extAdCheck",  // 检测是否有额外广告
    [PhpSocketCmd.PHP_EXT_AD_AWARD]                          : "adpos.extAdAward",  // 额外广告的奖励
    [PhpSocketCmd.PHP_EXT_AD_REFUSE]                         : "adpos.extAdRefuse",  // 额外广告的放棄

    [PhpSocketCmd.PHP_AD_POP_CHECK]                          : "adpos.popAdBtnTouch",  // 浮窗广告触发
    [PhpSocketCmd.PHP_AD_POP_AWARD]                          : "adpos.popAdReq",  // 浮窗广告奖励
    [PhpSocketCmd.PHP_AD_POP_ACT]                            : "adpos.popAdAct",  // 浮窗广告操作
    [PhpSocketCmd.PHP_AD_POP_RECORD]                         : "adpos.getAdAwardRecord",  // 浮窗广告记录
    [PhpSocketCmd.PHP_AD_POP_SHOW_REPORT]                    : "adpos.adShowReport", // 浮窗广告展示上报
    [PhpSocketCmd.PHP_AD_POP_CHECK_V2]                       : "adpos.popAdBtnTouchV2",  // 浮窗广告触发V2
    [PhpSocketCmd.PHP_AD_POP_ACT_V2]                         : "adpos.popAdActV2",  // 浮窗广告操作V2

    [PhpSocketCmd.PHP_AD_CAMP_WATCH_AWARD]                   : "match.videoAreaWatchAd",  // 广告专区看广告奖励
    [PhpSocketCmd.PHP_AD_CAMP_BUY]                     		: "match.videoAreaBuy",  // 广告专区兑换奖励
    [PhpSocketCmd.PHP_AD_CAMP_RECORD]                     	: "match.getVideoAreaBuyRecord",  // 广告专区兑换记录（自己）
    [PhpSocketCmd.PHP_AD_CAMP_LAST_RECORD]                   : "match.getVideoAreaBcList",  // 广告专区最近的兑换记录 30条

    //////////////////////////////周期性返回卡//////////////////////////////////
    [PhpSocketCmd.PHP_GET_DAILY_AWARD_GIFT_CONFIG]			: "props.getDailyAwardGiftConfig",  // 获取周期性返回卡配置
	[PhpSocketCmd.PHP_GET_DAILY_AWARD_GIFT] 					: "props.getDailyAwardGift",  // 领取周期性返回卡奖励
	[PhpSocketCmd.PHP_GET_IM_IP_AND_PORT] 					: "externals.getImIpAndPort",

	[PhpSocketCmd.PHP_GET_NOBLE_INFO] 						: "shop.noble",
	[PhpSocketCmd.PHP_GET_NOBLE_TURNTABLE_INFO] 				: "shop.nobleTurntable",
	[PhpSocketCmd.PHP_GET_NOBLE_TURNTABLE_LOTTERY] 			: "shop.nobleTurntableLottery",
	[PhpSocketCmd.PHP_GET_NOBLE_MALL_INFO]					: "shop.nobleMall",
	[PhpSocketCmd.PHP_GET_BANKRUPT_GIFTPACKAGE]				: "shop.bankruptGiftPackage",

	[PhpSocketCmd.PHP_GET_NOBLE_YEAR_GIFT]					: "shop.getYearGift",
	[PhpSocketCmd.PHP_GET_NOBLE_SUBMIT_GIFT]					: "shop.getSubmitGift",
	[PhpSocketCmd.PHP_GET_NOBLE_SEND_CODE]					: "shop.sendCode",
	[PhpSocketCmd.PHP_GET_NOBLE_EDIT_INFO]					: "shop.editInfo",
	[PhpSocketCmd.PHP_GET_PRODUCT_IDS] 						: "shop.getProductIds",

	//////////////////////////////宝箱//////////////////////////////////
	[PhpSocketCmd.PHP_GET_LOTTERY_BOX_CONFIG]				: "lotteryboxnew.config",		// 获取宝箱配置
	[PhpSocketCmd.PHP_GET_LOTTERY_BOX_BUY]					: "lotteryboxnew.buy",			// 购买宝箱
	[PhpSocketCmd.PHP_GET_LOTTERY_BOX_RECORD_LIST]			: "lotteryboxnew.recordList",	// 获取宝箱记录列表

	//////////////////////////////泰语新用户邀请//////////////////////////////////
	[PhpSocketCmd.PHP_GET_INVITE_CONFIG]						: "invitetask.config",		// 获取配置
	[PhpSocketCmd.PHP_GET_INVITE_INVITEBIND]					: "invitetask.inviteBind",	// 邀请绑定(查询)
	[PhpSocketCmd.PHP_GET_INVITE_AWARD]						: "invitetask.award",	    // 领奖
	[PhpSocketCmd.PHP_GET_INVITE_INVITECODE]					: "invitetask.inviteCode",	// 填写邀请码 (手动绑定)

	//////////////////////////////迎新//////////////////////////////////
	[PhpSocketCmd.PHP_GET_NEWCOMER_QUESTIONNAIRE_CONFIG]		: "questionnaire.config",  // 获取问卷配置
	[PhpSocketCmd.PHP_GET_NEWCOMER_QUESTIONNAIRE_SUBMIT]		: "questionnaire.submit",  // 提交问卷
	[PhpSocketCmd.PHP_GET_NEWCOMER_GET_AWARD]				: "signinaward.getNewCommerAward",  // 领取奖励

	////////////////////////////斗神争霸赛////////////////////////////
	[PhpSocketCmd.PHP_MATCH_FIGHT_RANK_LIST]					: "matchfight.getWinnerRecord",			//获取荣誉榜
	[PhpSocketCmd.PHP_MATCH_FIGHT_SCORE_LIST]				: "matchfight.getScoreInfo",			//获取排名榜
	[PhpSocketCmd.PHP_MATCH_FIGHT_RULE]						: "matchfight.getRule",			        //获取排名榜规则
	[PhpSocketCmd.PHP_MATCH_FIGHT_MYRANK]					: "matchfight.getMyRank",				//获取自己当前排名
	[PhpSocketCmd.PHP_MATCH_FIGHT_HONOR]                     : "matchfight.setHonourOpen",           //佩戴勋章
	[PhpSocketCmd.PHP_MATCH_FIGHT_HONOR_FRAME]               : "matchfight.setHonourFrameOpen",      //佩戴名片框
	[PhpSocketCmd.PHP_MATCH_FIGHT_HONOR_LIST]                : "matchfight.getHouourList",      		//公会战勋章基础配置 包括图片描述名称等
	[PhpSocketCmd.PHP_MATCH_FIGHT_HONOR_CONFIG]              : "matchfight.getHouourCfg",
	[PhpSocketCmd.PHP_HONOR_PROGRESS]               			: "sgame.getHonorProgress",      		//荣誉殿堂任务进度
	[PhpSocketCmd.PHP_MATCH_SNG_GET_STATE]					: "matchsng.getState",
	[PhpSocketCmd.PHP_MATCH_SNG_GET_RECOMMEND_MATCH]			: "matchsng.getRecommendMatch",
	[PhpSocketCmd.PHP_MATCH_SNG_GET_SIGNINO]					: "matchsng.getSignInfo",

	////////////////////////////招财聚宝////////////////////////////
	[PhpSocketCmd.PHP_FORTUNE_CONFIG]						: "moneytask.config",  					// 获取配置
	[PhpSocketCmd.PHP_FORTUNE_INFO]							: "moneytask.info",  					// 获取进度信息
	[PhpSocketCmd.PHP_FORTUNE_WATCH_AD]						: "moneytask.watchAd",					// 观看视频广告
	[PhpSocketCmd.PHP_FORTUNE_GET_AWARD]						: "moneytask.getAward",					// 获取奖励
	[PhpSocketCmd.PHP_FORTUNE_INVITE_LIST]					: "moneytask.inviteList",				// 获取邀请列表
	[PhpSocketCmd.PHP_FORTUNE_INVITE_CODE]					: "moneytask.inviteCode",				// 填写邀请码 
	[PhpSocketCmd.PHP_FORTUNE_INVITE_CODE_NEW]				: "moneytask.inviteCodeNew",			// 填写新用户的邀请码 
	[PhpSocketCmd.PHP_FORTUNE_INVITE_BIND]					: "moneytask.inviteBind",				// 查询绑定
	[PhpSocketCmd.PHP_FORTUNE_LUCKYCAT_PROCESS]				: "moneytask.luckyCatProcess",		 	// 招财猫赠送
	[PhpSocketCmd.PHP_FORTUNE_LUCKYCAT_SEND]					: "moneytask.luckyCatSend",				// 招财猫赠送
	[PhpSocketCmd.PHP_FORTUNE_LUCKYCAT_LOTTERY]				: "moneytask.luckyCatLottery",			// 招财猫抽奖
	[PhpSocketCmd.PHP_FORTUNE_LUCKYCAT_CALL]					: "moneytask.luckyCatCall",				// 招财猫召喚
	[PhpSocketCmd.PHP_FORTUNE_PET_PAY]					    : "payrank.config",				        // 宠物充值
	[PhpSocketCmd.PHP_FORTUNE_PET_PAY_RANK_HIDE]				: "payrank.setHidden",				    // 宠物充值榜是否隐藏

	[PhpSocketCmd.PHP_GET_BANKRUPT_PREROGATIVE_LIST]			: "special.getBankruptPrerogativeList",		// 获取破产特权数组

	[PhpSocketCmd.PHP_GET_MY_ASSET_INFO]						: "user.moneyInfo", //获取自己身上携带的银币、金条数量
	[PhpSocketCmd.PHP_GET_SYSTEMICON_INFO]					: "user.getSystemIcons", //获取系统头像
	[PhpSocketCmd.PHP_GET_SYSTEMICON_UPLOAD]					: "user.upSystemIcon", //穿戴系统头像
	[PhpSocketCmd.PHP_SERVICE_CHECK]                         : "user.getFeedbackInfo", //检测是否是客服黑名单

	[PhpSocketCmd.PHP_USER_OTHER_INFO] 						: "user.getOtherInfo", 						 //个人认证模版数据
	[PhpSocketCmd.PHP_USER_CERTIFYLIST] 						: "user.getCertifyList", 					 //个人认证信息汇总
	//////////////////////////////小游戏//////////////////////////////////-
	[PhpSocketCmd.PHP_MINIGAME_DICE_INIT]                    : "dicefun.init",   //获取筹码配，上局详情、下注区赔率配置
	[PhpSocketCmd.PHP_MINIGAME_DICE_BET_ON]                  : "dicefun.dice",   //下注
	[PhpSocketCmd.PHP_MINIGAME_GAMES]                        : "sgame.config",   //小游戏开关、大厅背景、小游戏列表
	[PhpSocketCmd.PHP_MINIGAME_LAST_BROADCAST]               : "sgame.getLastBroadcast",   //获取小游戏最近广播

	[PhpSocketCmd.PHP_DICE_GETDICERECORD]					: "dicefun.getDiceRecord",	//获取开奖记录
	[PhpSocketCmd.PHP_DICE_GETWINRECORD]						: "dicefun.getWinRecord",	//获取中奖记录
	[PhpSocketCmd.PHP_DICE_GETAWARDLIST]						: "dicefun.getAwardList",	//获取盈利榜
	[PhpSocketCmd.PHP_DICE_BROADCAST_LIST]					: "dicefun.getBroadcastText",	//骰寶廣播列表
	[PhpSocketCmd.PHP_DICE_TREND]						    : "dicefun.getLatestRecord",	//骰宝走势

	[PhpSocketCmd.PHP_THREEKINGDOMS_CONFIG]					: "threekingdoms.config",					// 获取三国老虎机配置
	[PhpSocketCmd.PHP_THREEKINGDOMS_SLOTMACHINE_BET]			: "threekingdoms.slotMachineBet",			// 进行三国老虎机下注
	[PhpSocketCmd.PHP_THREEKINGDOMS_SLOTMACHINE_RECORD]		: "threekingdoms.slotMachineRecord",		// 获取三国老虎机记录
	[PhpSocketCmd.PHP_THREEKINGDOMS_SLOTMACHINE_RANK_LIST] 	: "threekingdoms.getAwardList",				// 获取三国老虎机盈利榜
	[PhpSocketCmd.PHP_THREEKINGDOMS_BONUSPOOL_INFO]			: "threekingdoms.curBonusPoolInfo",			// 获取三国老虎机彩池信息
	[PhpSocketCmd.PHP_THREEKINGDOMS_BONUSPOOL_RANK_LIST]		: "threekingdoms.getBonusPoolRankList",		// 获取三国老虎机彩池排行榜
	[PhpSocketCmd.PHP_THREEKINGDOMS_BONUSPOOL_ROLL_DICE]		: "threekingdoms.rollBonusPoolDice",		// 进行三国老虎机彩池摇奖
	[PhpSocketCmd.PHP_THREEKINGDOMS_BONUSPOOL_RECORD]		: "threekingdoms.curBonusPoolRecord",		// 获取三国老虎机摇奖记录
	[PhpSocketCmd.PHP_THREEKINGDOMS_REGISTER_PUSH]			: "threekingdoms.registerPush",				// 注册三国老虎机主动推送
	[PhpSocketCmd.PHP_THREEKINGDOMS_UNREGISTER_PUSH]			: "threekingdoms.unregisterPush",			// 注销三国老虎机主动推送
	[PhpSocketCmd.PHP_THREEKINGDOMS_BROADCAST_LIST]			: "threekingdoms.getBroadcastText",			// 获取三国老虎机广播列表
	[PhpSocketCmd.PHP_THREEKINGDOMS_GET_HONOR_LIST]			: "threekingdoms.getHonorList",				// 获取勋章列表
	[PhpSocketCmd.PHP_THREEKINGDOMS_BUY_DICE_NUM]			: "threekingdoms.buyDiceNum",			    // 购买摇骰次数
	[PhpSocketCmd.PHP_THREEKINGDOMS_GETUPCARD_INFO] 			: "threekingdoms.getUpCardInfo",			// 获取加速卡信息
	[PhpSocketCmd.PHP_THREEKINGDOMS_BUYUPCARD] 				: "threekingdoms.buyUpCard", 				// 加速卡购买
	[PhpSocketCmd.PHP_THREEKINGDOMS_GET_HERO_POWERINFO] 		: "threekingdoms.getHeroPowerInfo",			// 英雄之力
	[PhpSocketCmd.PHP_THREEKINGDOMS_CHECK_OPEN] 		        : "threekingdoms.checkOpen",			    // mini老虎机开启
	[PhpSocketCmd.PHP_THREEKINGDOMS_GET_DICE_RECORD]			: "threekingdoms.getDiceRecord",			// 获取骰宝记录
	[PhpSocketCmd.PHP_THREEKINGDOMS_GET_RAPID_BONUS_INFO]	: "threekingdoms.rapidPoolInfo",			// 获取几个奖池的数据

	////////////////////////////视频免费抽奖//////////////////////////////////////
	[PhpSocketCmd.PHP_ADGAME_CONFIG] 						: "adgame.config",
	[PhpSocketCmd.PHP_ADGAME_TURN] 							: "adgame.turnNew",
	[PhpSocketCmd.PHP_ADGAME_RECORDLIST] 					: "adgame.recordList",	
	[PhpSocketCmd.PHP_ADGAME_DEBRIS_REFRESH]					: "adgame.debrisRefresh",	   // 刷新广告碎片
	[PhpSocketCmd.PHP_ADGAME_SHOP_CONFIG] 					: "adgame.getShopConfig",	   // 积分商城配置
	[PhpSocketCmd.PHP_ADGAME_SHOP_BUY] 					    : "adgame.scoreBuy",	       // 积分兑换商品
	[PhpSocketCmd.PHP_ADGAME_SHOP_DETAIL] 					: "adgame.getShopDetail",	   // 积分兑换明细

	//////////////////////////////-私人房////////////////////-
	[PhpSocketCmd.PHP_PRIVATEROOMHK_CONFIG] : "privateroomhk.config",
	[PhpSocketCmd.PHP_PRIVATEROOMHK_CASEACT] : "privateroomhk.caseAct", //私人房方案操作：1新增 2编辑 3是替换 4删除
	[PhpSocketCmd.PHP_PRIVATEROOMHK_CASELIST] : "privateroomhk.caseList", //私人房方案列表
	[PhpSocketCmd.PHP_PRIVATEROOMHK_ROOMLIST] : "privateroomhk.roomList", //私人房列表（含旁观标记）

	////////////////////////////////-礼包商店////////////////////////////////////-
	[PhpSocketCmd.PHP_GIFT_SHOP_CONFIG]                       : "paygift.getConfig",          // 礼包配置
	[PhpSocketCmd.PHP_GIFT_SHOP_BUY_SECRET]                   : "paygift.buySecretGift",      // 购买神秘礼包
	[PhpSocketCmd.PHP_GIFT_SHOP_REFRESH]                      : "paygift.refreshGift",        // 刷新礼包
	[PhpSocketCmd.PHP_GIFT_SHOP_GET_PAY_USERS]                : "paygift.getPayUsers",        // 获取支付人数
	[PhpSocketCmd.PHP_GIFT_SHOP_GET_LUCKYBAG]           		 : "paygift.getLuckyBag",        // 幸运神打开宝箱
	[PhpSocketCmd.PHP_GIFT_PAY_PAYBTNCLICKREPORT]             : "paygift.payBtnClickReport",  // 各个美金购买礼包上报
	[PhpSocketCmd.PHP_GIFT_SHOP_GET_SAVING_POT_PAY_USERS]     : "paygift.getPigUsers",        // 获取购买存钱罐人数
	[PhpSocketCmd.PHP_GIFT_SHOP_GET_SAVING_POT_INFO]          : "paygift.getPigInfo",         // 获取存钱罐数据
	[PhpSocketCmd.PHP_GIFT_SHOP_GET_TURNINFO] 				 : "paygift.getTurnInfo", 		 // 充值轉盤配置信息
	[PhpSocketCmd.PHP_GIFT_SHOP_GET_TURNUSERS] 				 : "paygift.getTurnUsers",		 // 充值轉盤記錄
	[PhpSocketCmd.PHP_GIFT_SHOP_TURN_CLICKREPORT]			 : "paygift.turnClickReport",	 // 充值轉盤購買按鈕上報
	[PhpSocketCmd.PHP_GIFT_SHOP_TURN_SHARE] 					 : "paygift.turnShare",			 // 充值转盘分享成功
	[PhpSocketCmd.PHP_GIFT_SHOP_GET_SUPERSTOREINFO] 			 : "paygift.getSuperStoreInfo",	 // 超级商城信息
	[PhpSocketCmd.PHP_GIFT_SHOP_SUPERSTOREEXCHANGE] 			 : "paygift.superStoreExchange", // 超级商城兑换商品
	[PhpSocketCmd.PHP_GIFT_SHOP_WATCH_AD]					 : "paygift.watchAd",            // 神秘商店看广告
	[PhpSocketCmd.PHP_GIFT_GET_LIKE_GIFT_IN_7DAYS] 			 : "paygift.getLikeGiftIn7Days", // 7天内購買次數最多的禮包類型
	[PhpSocketCmd.PHP_GIFT_GET_LADDER_GIFT_INFO]              : "paygift.getLadderGiftInfo",  		 // 获取阶梯礼包信息
	[PhpSocketCmd.PHP_GIFT_GET_LADDER_GIFT_REFRESH]           : "paygift.getLadderGiftRefresh",  	 // 获取阶梯礼包刷新
	[PhpSocketCmd.PHP_GIFT_GET_LADDER_GIFT_GRID_REWARD]       : "paygift.getLadderGiftGridReward",    // 领取阶梯礼包格子奖励
	[PhpSocketCmd.PHP_GIFT_GET_LADDER_GIFT_POWER_REWARD]      : "paygift.getLadderGiftPowerReward",   // 领取阶梯礼包能量奖励
	[PhpSocketCmd.PHP_GIFT_GET_LADDER_GIFT_BROADCAST_LIST]    : "paygift.getLadderGiftBroadcastList", // 领取阶梯礼包广播列表

	//////////////////////////////////禁言(妞妞)////////////////////////////////////////////
	[PhpSocketCmd.PHP_FORBID_CONFIG]                       : "niuniuforbid.getConfig",          // 礼包配置

	////////////////////////////////-年费VIP//////////////////
	[PhpSocketCmd.PHP_PROPS_CHECKSUPERVIP] 					: "props.checkSuperVip"	,		//判断用户是否为年费VIP

	////////////////連續簽到////////////////////////////////////////////////
	[PhpSocketCmd.PHP_SIGNINAWARD_RECOVERDAYS] 				: "signinaward.recoverDays",	//恢復連續簽到天數

	//////////////////////////////-改名卡//////////////////////////-
	[PhpSocketCmd.PHP_USER_ONLYNAME]							: "user.onlyName",

	//////////////////////////////////公会////////////////////////////////////////////
	[PhpSocketCmd.PHP_UNION_GET_ICON_LIST]                     : "union.getIconList",     // 获取公会图标列表
	[PhpSocketCmd.PHP_UNION_GET_UNION_LIST]                    : "union.getUnionList",    // 获取公会列表
	[PhpSocketCmd.PHP_UNION_APPLY_UNION]                       : "union.requestUnion",    // 申请加入/退出公会
	[PhpSocketCmd.PHP_UNION_CREATE_UNION]                      : "union.createUnion",     // 创建公会
	[PhpSocketCmd.PHP_UNION_GET_UNION_INFO]                    : "union.getUnionInfo",    // 获取公会信息
	[PhpSocketCmd.PHP_UNION_MODIFY_UNION_INFO]                 : "union.modifyUnionInfo", // 修改公会信息
	[PhpSocketCmd.PHP_UNION_GET_TASK_LIST]                     : "union.getUnionTask",	 // 拉取工会任务
	[PhpSocketCmd.PHP_UNION_GET_TASK_REFRESH]                  : "union.challengeTaskRefresh", // 公会任务刷新
	[PhpSocketCmd.PHP_UNION_TO_DONATE]                         : "union.donate",			 // 向公会捐赠资金
	[PhpSocketCmd.PHP_UNION_TO_BUYACTIVE]                      : "union.buyActive",		 // 购买公会活跃
	[PhpSocketCmd.PHP_UNION_TO_UPLEVEL]                        : "union.upLevel",		 // 公会升级
	[PhpSocketCmd.PHP_UNION_GET_RANK_LIST]                     : "union.rankList",		 // 公会排行榜
	[PhpSocketCmd.PHP_UNION_GET_REQ_LIST]                      : "union.getReqList",		 // 公会申请列表
	[PhpSocketCmd.PHP_UNION_TO_REVIEW_REQ]                     : "union.reviewReq",		 // 审核申请
	[PhpSocketCmd.PHP_UNION_TO_DEAL_MEMBER]                    : "union.dealMember",		 // 操作会员
	[PhpSocketCmd.PHP_UNION_GET_DUTY_SETS]                     : "union.dutySets",		 // 公会职务分布
	[PhpSocketCmd.PHP_UNION_TO_RELEASE_NOTICE]                 : "union.releaseNotice",	 // 发布公告
	[PhpSocketCmd.PHP_UNION_GET_NOTICE_LIST]                   : "union.getNoticeList",	 // 获取公会的公告列表
	[PhpSocketCmd.PHP_UNION_GET_MEMBER_LIST]                   : "union.getMemberList",	 // 查看会员列表
	[PhpSocketCmd.PHP_UNION_GET_LAST_LIST]                     : "union.getLastWeekRank", // 查看会员上周活跃列表
	[PhpSocketCmd.PHP_UNION_PAY_ICON]                          : "union.buyPayIcon",	     // 购买公会图标
	[PhpSocketCmd.PHP_UNION_DEAL_WEEK_GIFT]                    : "union.dealWeekGift",	 // 分配公会礼包
	[PhpSocketCmd.PHP_UNION_GET_MONEY_GIFT]                    : "union.getMoneyGift",	 // 领取钱币礼包（除会长外）
	[PhpSocketCmd.PHP_UNION_GET_WEEK_GIFT]                     : "union.getWeekGift",	 // 领取礼包(会长)
	[PhpSocketCmd.PHP_UNION_IGNORE_ALL_REQUEST]                : "union.oneKeyIgnoreRequest",     // 一鍵忽略申請列表
	[PhpSocketCmd.PHP_UNION_CONFIG]                            : "union.config",          // 公会配置
	[PhpSocketCmd.PHP_UNION_WATCHAD] 						  : "union.watchAd",		 //视频广告任务
	[PhpSocketCmd.PHP_UNION_BONUS_DETAIL] 					  : "union.getAllocList",		 //分配奖励详情（按活跃分配）
	[PhpSocketCmd.PHP_UNION_AWARD_RECORD]                      : "union.getWeekGiftRecord", //领取奖励记录
	[PhpSocketCmd.PHP_UNION_FIX_RED]                      	  : "union.sendFixRed", 	 //公会红包
	[PhpSocketCmd.PHP_UNION_FIX_RED_RECORD]                    : "union.getRedRecord",    // 公會定時紅包生效列表
	[PhpSocketCmd.PHP_UNION_VOTE_LIST]					  	  : "union.getVoteList",	// 公会审批投票列表
	[PhpSocketCmd.PHP_UNION_VOTE_DETAILS]					  : "union.getVoteDetails",	// 某个审批的详情
	[PhpSocketCmd.PHP_UNION_VOTE]							  : "union.vote",			//进行投票
	[PhpSocketCmd.PHP_UNION_CREATE_CHECK]					  : "union.checkCreateStatus", // 創建公會檢測
	[PhpSocketCmd.PHP_UNION_RED_BACK]					  	  : "union.setRedBack", // 公会红包撤回

	[PhpSocketCmd.PHP_UNION_AUCTION_RANKLIST] : "union.auctionRankList", //竞拍排名
	[PhpSocketCmd.PHP_UNION_AUCTION_CONFIG] : "union.auctionConfig", //大富翁配置信息
	[PhpSocketCmd.PHP_UNION_AUCTION_BID_MAP] : "union.auction", //竞拍
	[PhpSocketCmd.PHP_UNION_MAP_AWARD] : "union.mapAward", //地图奖励

	[PhpSocketCmd.PHP_UNION_GETUNIONSHOP] 					  : "union.getUnionShop",	//工会商城配置
	[PhpSocketCmd.PHP_UNION_SHOPBUY] 						  : "union.shopBuy", 		//工会商城购买
	[PhpSocketCmd.PHP_UNION_GETUNION_TURNINFO] 				  : "union.getUnionTurnInfo", //公会转盘配置
	[PhpSocketCmd.PHP_UNION_RECORDLIST] 				  		  : "union.recordList", 	  //公会转盘记录
	[PhpSocketCmd.PHP_UNION_TURNSTART] 				 		  : "union.turnStart", 		  //公会转盘转动
	[PhpSocketCmd.PHP_UNION_TURNBUYTIMES] 				  	  : "union.turnBuyTimes",	  //公会转盘购买次数

	[PhpSocketCmd.PHP_UNION_GETMEMBERACTSUMRANKLIST] 		  : "union.getMemberActSumRankList", //获取公會周排行榜列表
	[PhpSocketCmd.PHP_UNION_GETMEMBERACTSUMRANKAWARD] 		  : "union.getMemberActSumRankAward", //获取获取排行榜奖励

	[PhpSocketCmd.PHP_UNION_HONOR_RECORD]                      : "union.getHonorRecord",  // 获取公会荣誉数据

	[PhpSocketCmd.PHP_UNION_WAR_RANK]                      	  : "union.WarUnionFightRank",  // 公会战赏金排名
	[PhpSocketCmd.PHP_UNION_WAR_INFO]                      	  : "union.unionWarInfo",  // 公会战配置
	[PhpSocketCmd.PHP_UNION_WAR_LEAGUE_CHAT]                   : "union.leagueInfo",  // 公会联盟聊天信息


	[PhpSocketCmd.PHP_UNION_WAR_UNION_RANK] 					  : "bigrichermap.WarUnionRank",
	[PhpSocketCmd.PHP_UNION_WAR_LEAGUE_RANK] 				  : "bigrichermap.WarUnionRankLeague",
	[PhpSocketCmd.PHP_UNION_WAR_UNION_RANK_HISTORY] 			  : "bigrichermap.WarUnionRankHistoryList",

	//-公会福袋
	[PhpSocketCmd.PHP_UNION_LUCKY_BAG_CFG]         			  : "union.happyBagCfg", //公会福袋配置
	[PhpSocketCmd.PHP_UNION_LUCKY_BAG_SEND]         			  : "union.sendHappyBag", //发公会福袋
	[PhpSocketCmd.PHP_UNION_LUCKY_BAG_SIGNIN]         		  : "union.signInHappyBag", //参与公会福袋
	[PhpSocketCmd.PHP_UNION_LUCKY_BAG_CHECK]         		  : "union.checkHappyBag", //公会福袋详情
	[PhpSocketCmd.PHP_UNION_LUCKY_BAG_LIST]         			  : "union.getHappyBagList", //公会福袋列表

	[PhpSocketCmd.PHP_UNION_RELEASE_NOTICE_CHAT]         	  : "union.releaseNoticeChat", //发布/编辑 群/联盟公告
	[PhpSocketCmd.PHP_UNION_GET_NOTICE_CHAT]         		  : "union.getNoticeChat", //拉取群/联盟公告

	//////////////-
	[PhpSocketCmd.PHP_BRNN_GET_USERS_INFO] 					  : "niuniured.getUsersInfo",	//根据UID获取用户信息

	//////////////-星享會員設定隱身////////-
	[PhpSocketCmd.INVISIBLE_GET_INVISIBLE]					  : "invisible.getInvisible",	//獲取隱身設定
	[PhpSocketCmd.INVISIBLE_SET_INVISIBLE]					  : "invisible.setInvisible", 	//設定隱身

	//////////////福利中心，超級樂透//////////-
	[PhpSocketCmd.PHP_SUPERLOTTERY_CONFIG]					  : "superlottery.config",		// 超級樂透配置
	[PhpSocketCmd.PHP_SUPERLOTTERY_INFO]					  	  : "superlottery.info",		// 超級樂透当前进度信息
	[PhpSocketCmd.PHP_SUPERLOTTERY_BUY]						  : "superlottery.buy",			// 超級樂透參與
	[PhpSocketCmd.PHP_SUPERLOTTERY_RECORDLIST]				  : "superlottery.recordList",	// 超級樂透記錄
	[PhpSocketCmd.PHP_SUPERLOTTERY_GETLATESTTEN] 			  : "superlottery.getLatestTen",// 獲取最近10條中獎記錄

	//////////////泰语迎新//////////////////////-
	[PhpSocketCmd.PHP_NEWUSERAWARD_CONFIG] 					  : "newuseraward.config", //配置
	[PhpSocketCmd.PHP_NEWUSERAWARD_TURN] 					  : "newuseraward.turn", //抽奖


	////////////////名片框////////////////////
	[PhpSocketCmd.PHP_MATCHFIGHT_GETHONOURFRAMEINFO] 		  : "matchfight.getHonourFrameInfo", //獲取名片框信息

	////////////////头像框////////////////////
	[PhpSocketCmd.PHP_MATCHFIGHT_GETHEADFRAMEINFO] 		      : "matchfight.getHeadFrameInfo", //獲取头像框信息
	[PhpSocketCmd.PHP_MATCHFIGHT_SET_HEAD_FRAME]               : "matchfight.setHeadFrameOpen", //设置头像框

	//////////////-回歸驚喜////////////////////
	[PhpSocketCmd.PHP_CALLBACK_SUPERIZECONFIG] 				  : "callback.superizeConfig",	 //回歸禮包配置
	[PhpSocketCmd.PHP_CALLBACK_CALLBIND] 				  	  : "callback.callBind",		 //綁定接口
	[PhpSocketCmd.PHP_CALLBACK_GETSUPERIZEAWARD] 			  : "callback.getSuperizeAward", //領取獎勵

	////////////-好友召回//////////////////////
	[PhpSocketCmd.PHP_CALLBACK_VISITCONFIG] 				  	  : "callback.visitConfig",	 //回歸禮包配置
	[PhpSocketCmd.PHP_CALLBACK_FRESHFRIENDS] 				  : "callback.freshFriends",		 //綁定接口
	[PhpSocketCmd.PHP_CALLBACK_GETCALLBACKRECORD] 			  : "callback.getCallbackRecord", //召回记录
	[PhpSocketCmd.PHP_CALLBACK_GETAWARD] 			  		  : "callback.getAward", //領取獎勵

	////////////////派对协议////////////////////
	[PhpSocketCmd.PHP_PARTY_CONFIG]                            : "generalact.config",   // 派对配置
	[PhpSocketCmd.PHP_PARTY_INFO] 							  : "generalact.info",     // 派对数据
	[PhpSocketCmd.PHP_PARTY_GET_AWARD] 						  : "generalact.getAward", // 获得派对奖励
	[PhpSocketCmd.PHP_PARTY_EXCHANGE_GOODS] 					  : "generalact.exchange", // 兑换派对中的道具
	[PhpSocketCmd.PHP_PARTY_RECORD] 							  : "generalact.record",   // 派对记录
	[PhpSocketCmd.PHP_PARTY_AD]                                : "generalact.watchAd",  // 广告的

	[PhpSocketCmd.PHP_SYSTEM_GETONLINEPEOPLEMERGE] 			  : "system.getOnlinePeopleMerge", //大厅各个入口人数展示

	[PhpSocketCmd.PHP_MSG_CENTER_EXTRA_GET_FRIEND_INFO]	  	  : "msgcenterextra.getFriendExtraInfo", 	 // 获取IM好友额外信息
	[PhpSocketCmd.PHP_MSG_CENTER_EXTRA_GET_FRIEND_INFO_LIST]	  : "msgcenterextra.getFriendExtraInfoList", // 获取IM好友额外信息列表

	//////////////-删除账号////////////////////////////////-
	[PhpSocketCmd.PHP_CLOSE_ACCOUNT_CONFIG]                    : "accountoff.config",  // 获取删除账号配置
	[PhpSocketCmd.PHP_CLOSE_ACCOUNT_CHECK]                     : "accountoff.checkAccount",  // 删除账号账号检测
	[PhpSocketCmd.PHP_CLOSE_ACCOUNT_COMMIT_OFF]                : "accountoff.commitOff",  // 删除账号账号问卷提交
	[PhpSocketCmd.PHP_CLOSE_ACCOUNT_CANCEL_OFF]                : "accountoff.reqCancelOff", // 撤销删除账号申请
	[PhpSocketCmd.PHP_CLOSE_ACCOUNT_CODE_EDIT]                 : "accountoff.authorCodeEdit", // 编辑授权码
	[PhpSocketCmd.PHP_CLOSE_ACCOUNT_CODE_DEL]                  : "accountoff.authorCodeDel", // 删除授权码


	//////////////-活动中心//////////////////
	[PhpSocketCmd.PHP_ACTCENTERV2_CONFIG]					  : "actcenterv2.config",  		 // 获取活动中心配置
	[PhpSocketCmd.PHP_ACTCENTERV2_CODE]					  	  : "actcenterv2.code",    		 // 获取活动中心兑换码
	[PhpSocketCmd.PHP_ACTCENTERV2_QUERY]					  	  : "actcenterv2.query",   		 // 活动中心查询游戏状态
	[PhpSocketCmd.PHP_ACTCENTERV2_PLAY]					  	  : "actcenterv2.play",    		 // 活动中心更新优化状态
	[PhpSocketCmd.PHP_ACTCENTERV2_LOTTERY]					  : "actcenterv2.lottery", 		 // 活动中心抽奖
	[PhpSocketCmd.PHP_ACTCENTERV2_AWARD]					  	  : "actcenterv2.award",   		 // 活动中心领奖
	[PhpSocketCmd.PHP_ACTCENTERV2_RECORD]					  : "actcenterv2.record", 		 // 活动中心记录
	[PhpSocketCmd.PHP_ACTCENTERV2_ACCESS_REPORT]				  : "actcenterv2.accessReport",  // 活动中心上报访问信息
	[PhpSocketCmd.PHP_ACTCENTERV2_JUMP_REPORT]				  : "actcenterv2.jumpReport",    // 活动中心上报访问信息
	[PhpSocketCmd.PHP_ACTCENTERV2_REFRESH]			  		  : "actcenterv2.refreshVideoLottery",   // 活动中心看广告翻牌刷新牌
	[PhpSocketCmd.PHP_ACTCENTERV2_HALLINFO]					  : "actcenterv2.hallInfo",   // 活动中心是否可以领奖

	////////////////萌新訓練營////////////////-
	[PhpSocketCmd.PHP_MATCH_CAMPAWARD] 						  : "match.campAward" ,	//宝箱领取
	[PhpSocketCmd.PHP_MATCH_CAMPUNLOCK] 						  : "match.campUnlock",	//鑰匙解鎖寶箱
	[PhpSocketCmd.PHP_MATCH_CAMPFINISHTASK] 					  : "match.campFinishTask",	//某些特殊任务需要调用
	[PhpSocketCmd.PHP_MATCH_CAMPBROADCAST] 					  : "match.campBroadcast", //广播

	// 支付请求前检测
	[PhpSocketCmd.PHP_GAME_PAY_CHECK] 					      : "user.checkDayPay", //支付请求前检测

	//////////////快速开始子游戏选框游戏分类////////////////-
	[PhpSocketCmd.PHP_SYSTEM_GETGAME_CLASSIFY] : "system.getGameClassify", //分类
	[PhpSocketCmd.PHP_SYSTEM_GETGAME_CLASSIFY_NEW] : "system.getGameClassifyNew", //分类(新界面)

	//////////////金条兑换银币//////////////////- 2023.04.03添加
	[PhpSocketCmd.PHP_SHOP_CRYSTAL_EXCHANGETO_MONEY] 		  : "shop.crystalExchangeToMoney", // 金条兑换银币

	////////////////拍卖行////////////////////-
	[PhpSocketCmd.PHP_AUCTIONHOUSE_INFO] : "auctionhouse.info", // 拍卖行主接口
	[PhpSocketCmd.PHP_AUCTIONHOUSE_SHOWPRICE] : "auctionhouse.showprice", //拍卖行出价
	[PhpSocketCmd.PHP_AUCTIONHOUSE_NEWAUCTION] : "auctionhouse.newauction", //拍卖行上架物品

	////////////赞助赛上报//////////////////////-
	[PhpSocketCmd.PHP_MATCH_MATCHSTATICCFG] : "match.matchStaticCfg", //私信领取需要上报的配置
	[PhpSocketCmd.PHP_MATCH_MATCHSTATIC] : "match.matchStatic", //上报接口
}
export enum MatchSocketCmd {
    CLIENT_COMMAND_HEART = 0x2008, //客户端发送心跳

	//-------------------------------- 比赛相关指令--------------------------------------
	MATCH_DINGJU_RQUEST_SIGHUP 					= 0x0B61,//报名
	MATCH_DINGJU_RESPONSE_SIGHUP 				= 0x0B07,//报名成功,进入赛前等待界面
	MATCH_XIANSHI_RESPONSE_SIGHUP 				= 0x0B43,//报名成功,未到等待进入时间,不进入赛前等待界面
	MATCH_DINGJU_RESPONSE_SIGHUP_FAIL 			= 0x0B05,//报名失败
	
	MATCH_DINGJU_MATCH_UPDATEPEOPLE_REQUEST 		= 0x0B03,//点击报名后,弹出对话框信息，人数需要实时刷新
	MATCH_DINGJU_MATCH_UPDATEPEOPLE_RESPONSE 	= 0x0B04,//服务器回应报名信息
	
	MATCH_DINGJU_MATCH_START_RESPONSE 			= 0x0B11,//比赛开始
	BROADCAST_PLAYER_SCORE 	 					= 0x0B66,//广播桌用户积分
	BROADCAST_MATCH_STAGE_INFO 					= 0x0B68,// --广播赛制晋级信息
	
	MATCH_DINGJU_MATCH_WITHDRAW_REQUEST 			= 0x0B62,//玩家退赛
	MATCH_DINGJU_MATCH_WITHDRAW_RESPONSE 		= 0x0B08,//退赛成功
	MATCH_DINGJU_MATCH_WITHDRAW_ERROR_RESPONSE 	= 0x0B06,//退赛错误
	CLIENT_CMD_USER_LOGOUT_MATCH                 = 0x0B02,//玩家退出等待开赛界面不取消报名
	
	MATCH_DINGJU_MATCH_RECONNECT_RESPONSE 		= 0x0B09,//比赛重连成功
	
	MATCH_DINGJU_MATCH_OVER_RESPONSE 			= 0x0B12,//比赛结束--只有所有比赛结束的时候才会收到，中途被淘汰的人直接收到0x0b18
	MATCH_DINGJU_ROUND_OVER_RESPONSE 			= 0x0B13,//轮结束，通知其他桌子还在比赛
	MATCH_DINGJU_ROUND_OVER_OUT_EXIT_REQUEST		= 0x0B0B,//轮结束淘汰的人请求退出
	
	MATCH_DINGJU_ROOM_INFO_RESPONSE 				= 0x0B16,//通知客户端本桌信息
	
	MATCH_DINGJU_MATCH_CONTINUE_RESPONSE 		= 0x0B17,//比赛继续进行 --指令读取和处理与B11比赛开始一致
	MATCH_DINGJU_MATCH_OVER_REWARD 				= 0x0B18,//比赛结束的发奖，会在比赛结束指令之后发
	
	SERVER_CMD_LONG_TIME_NOT_START_KICK_USER 	= 0x0B0C,//超时踢出定局赛
	
	CLIENT_CMD_SEND_CHAT_MSG 					= 0x0B54,// 玩家发送聊天消息(报名后比赛开始前进行等待时) requestParam = { userName = "", msgInfo = ""}
	SERVER_CMD_SEND_CHAT_MSG 					= 0x0B55,// 服务器广播聊天信息 responseParam = {flag = 1(系统) or 2(玩家), userName = "", msgInfo = "", time = ""}
	TIME_TO_ENTER_MATCH 	 						= 0x0B56,// 比赛前15分钟广播
	
	CLIENT_CMD_MATCH_CHAT_COMPLAINT 				= 0x0B57,//比赛等待界面举报。
	SERVER_CMD_USER_SHUTUP 						= 0x0B58,//比赛等待聊天禁言
	
	//---------------- 定局赛比赛场指令结束 -----------------------------------
	
	//----------------- 定时赛 ------------------------------------------------
	MATCH_DINGSHI_ROOM_BROADCAST_TABLE_INFO     = 0x0B47,// 服务器推送排名信息(当有用户完成结算时)
	MATCH_DINGSHI_ROOM_BROADCAST_STAGE_INFO     = 0x0B48,// 服务器推送阶段消息(某个阶段的开始或结束)
	MATCH_DINGSHI_ROOM_BROADCAST_WAIT_TABLE     = 0x0B49,// 等待配桌
	MATCH_DINGSHI_ROOM_BROADCAST_BASE_INFO      = 0x0B50,// 服务器推送底注增长信息
	MATCH_DINGSHI_ROOM_USER_PROMOTION           = 0x0B51,// 玩家晋级(进入赛间等待界面)
	
	//------------------ 复活赛 -----------------------------------------------
	MATCH_REVIVE_NOTIFY = 0x0B79,// 通知复活
	MATCH_REVIVE_REQUEST = 0x0B72,// 请求复活
	MATCH_REVIVE_RESPONSE = 0x0B80,// server响应复活
	//------------------ 复活赛 -----------------------------------------------
	
	MATCH_RANK_DETAIL_REQUEST = 0xB7A,//请求排名详情
	MATCH_RANK_DETAIL_RESPONSE = 0x0B7B,//服务器回应排名详情
	
	MATCH_RULE_REQUEST = 0x0B77,//请求赛制
	MATCH_RULE_RESPONSE = 0x0B78,//服务器回应赛制
	
	S_BROADCAST_ENTER_ONLOOKER = 0x0B19,//服务器通知进入比赛围观
	
	MATCH_GROUP_INFO_REQUEST = 0x0B81,// 请求比赛分组信息 sss
	MATCH_GROUP_INFO_RESPONSE = 0x0B82,// 服务器回复分组信息
	
	//------------------- 奖励选择 -------------------------------------------
	MATCH_REWARD_CHOOSE_REQUEST = 0xB7C,// 请求选择奖励
	
	//------------------- JJ模式 -------------------------------------------
	BROADCAST_MATCH_STAGE_INFO_JJ = 0xBA0,// 服务器广播比赛阶段信息
	BROADCAST_MATCH_TABLE_INFO_JJ = 0xBA1,// 服务器广播比赛桌子信息
	MATCH_USER_PROMOTION_JJ = 0xBA2,// 服务器通知晋级结果
	MATCH_INNINGS_REWARD_JJ = 0xBA3,// 服务器通知每局奖励
	MATCH_START_JJ = 0xB30,// 服务器通知比赛开始
	
	//------------------- JJ模式复活 -------------------------------------------
	MATCH_REVIVE_NOTIFY_JJ = 0x0B7D,// 通知复活
	MATCH_REVIVE_RESPONSE_JJ = 0x0B7E,// server响应复活
	
	//------------------- 投金赛 -------------------------------------------
	BROADCAST_MATCH_TABLE_INFO_BET = 0xBB1,// 服务器广播比赛桌子信息
	MATCH_NOTIFY_BET_SELECT = 0xBB3,// 通知下注
	MATCH_BET_SELECT = 0xBB4,// 选择下注
	MATCH_REWARD_BET = 0xBB2,// 投金赛发奖
	MATCH_REWARD_CHOOSE_BET = 0xBB5,// 选择奖励
	MATCH_BROADCAST_USER_COUNT_BET = 0xBB6,// 通知人数
	
	//------------------- 逆袭赛 -------------------------------------------
	MATCH_NOTIFY_MULTIPLE_SELECT = 0xBB9,// 通知选择加倍
	MATCH_SELECT_MULTIPLE = 0xBB7,// 选择加倍
	BROADCAST_MATCH_MULTIPLE_SELECT = 0xBB8,// 广播选择加倍
	MATCH_MULTIPLE_RANK_CHANGE = 0xBBA,// 逆袭赛排名变化
	
	
	//------------------- 晋级赛 -------------------------------------------
	C_PASS_SERIAL_INFO 		= 0xBC1,// 获取晋级赛系列信息
	S_PASS_SERIAL_INFO 		= 0xBC2,
	C_PASS_SIGN_LIST 		= 0xBC3,// 获取晋级赛所有在玩和报名玩家列表
	S_PASS_SIGN_LIST 		= 0xBC4,
	S_NOTIFY_TABLE_SETTLE    = 0xBCA,//每桌结算
	S_NOTIFY_PLAY_OFF		= 0xBC6,// 晋级赛加赛通知
	
	//------------------- 排名赛 -------------------------------------------
	S_FINISH_SETTLE			= 0xBE3,//排名赛（积分赛）结算通知
	S_SELECT_MULTIPLE 		= 0xBE1,//通知客户端选择加倍
	C_SELECT_MULTIPLE 		= 0xBE2,//客户端选择加倍
	S_NOTIFY_BASECHIP_AND_MULTIPLE = 0xBE4,//排名赛的比赛配置
	S_NOTIFY_NEARLY_END 		= 0xBE5,//比赛快结束
	S_NOTIFY_FINISH_RANK_LIST= 0xBE6,//比赛结束后排名信息
	S_NOTIFY_FINISH_AWARD 	= 0xBE7,//比赛结束后奖励信息
	
	//------------------- 闯关赛 -------------------------------------------
	
	SERVER_CMD_BROADCAST_ROUND_BREAK_WINNER		= 0x0BE8,//广播闯关信息 
	S_FINISH_SETTLE_BREAK						= 0x0BE9,//闯关赛结算
	SERVER_CMD_NOTIFY_BREAK_RESULT				= 0x0BEA,//广播是否闯关成功
	
	
	C_REQUEST_SAVE_MATCH = 0xBD3,//客户端通知server需要保存进度
	S_SAVE_MATCH_RESULT = 0xBD4,//server通知保存进度情况
	C_CMD_REVIVAL = 0xBD5,	          //客户端通知server复活结果
	S_CMD_NOTIFY_REVIVAL = 0xBD6,		  //server通知可以复活
	
	//-------------------線下赛----------------------------
	C_COMMIT_OFFLINE_INFO = 0x0BD7,// 	--客户端提交线下赛资料
	C_REQUEST_ENTER_TABLE = 0x0BD8,//	--客户端发送要进入桌子
	S_RESPONSE_ENTER_TABLE = 0x0BD9,//	--server通知进入结果
	S_OFFLINE_PLAY_STATUS = 0x0BDA,//	--通知当前状态和桌子id
	S_OFFLINE_RANK_INFO = 0x0BDB,//		--排行榜信息
	S_NOTICE_MODIFY_PLAYER_INFO = 0x0BDC,//	--通知修改参赛证信息
	S_TABLE_PLAYERS_INFO = 0x0BDD,//    --桌子玩家信息
	S_OFFLINE_ROUND_RESULT = 0x0BDE,//  --线下赛每轮结算
	S_OFFLINE_MATCH_OVER = 0x0BDF,//    --线下赛最终结算
	
	S_OFFLINE_STAGE_INFO = 0x0BF1,//	--綫下賽階段信息
	S_OFFLINE_REVIVE_INFO = 0x0BF4,//	--线下赛通知复活信息
	
	C_REQUEST_OFFLINE_TABLE_DETAIL = 0x0BF8,// --请求線下赛一桌选手信息
	S_RESPONSE_OFFLINE_TABLE_DETAIL = 0x0BF9,// --線下赛一桌选手信息
	S_NOTIFY_INNING_START = 0x0BFA,//每局开始
	
	S_NOTIFY_OFFLINE_MATCH_ONLOOKER_TABLE = 0x0BFB,//更新围观单桌状态;
	S_NOTIFY_OFFLINE_MATCH_ONLOOKER_TABLE_LIST = 0x0BFC,//更新围观桌子列表状态;
	S_NOTIFY_OFFLINE_PROGRESS = 0x0BFD,//更新线下赛进度;
	
	C_REQUEST_MATCH_REPLAY_DATA = 0x0BFE,//
	S_RESPONSE_MATCH_REPLAY_DATA = 0x0BFF,//
	
	S_RESPONSE_MATCH_ONLOOK_STATUS = 0x0C00,//
	C_REQUEST_MATCH_REPLAY_DATA2   = 0x0C01,//	--client请求牌局回放数据
	
	S_NOTIFY_QUIT_PROMPT = 0x1105,// --退賽提示
	
	S_NOTIFY_MATCH_TIME = 0x0B9B,// --开局倒计时
	SC_CMD_GET_PLAY_RECORD = 0x0B9C,// --获取上局出牌情况
	SC_CMD_GET_PLAY_RECORD_LIST = 0xB9D,// --获取简报
	S_NOTIFY_MATCH_TIME_2 = 0xB9E,// --通知倒計時
	SERVER_CMD_NOTIFY_MATCH_DELAY_ENTER_TIME = 0x0B9F,// --延迟进场的时间通知
	SERVER_CMD_NOTIFY_MATCH_PROCESS_CONFIG = 0x0BA4,//	 -- 比赛进度配置
	SERVER_CMD_NOTIFY_MATCH_PLAYER_CHANGE  = 0xBA5,//    --报名mid变化
	SERVER_CMD_REQUEST_MATCH_PLAYER_INFO   = 0x0BA6,//   -- 请求个人信
	SC_CMD_MATCH_CIRCUSEE_LOGIN   = 0x0BA7,//   -- 围观用户登录
}
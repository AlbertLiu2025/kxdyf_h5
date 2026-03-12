import exp from "constants"

interface ICards{
	cards?:number[],//牌
    card?:number,//牌
	ostatus?:number,//牌是否被碰杠吃走了，如果为1则是被碰杠吃走了，不应该显示在自己的牌堆里。
}

export interface IOpGroup{
    opCode?:number,//操作码
    cardsList?:ICards[],//牌列表
}

//吃碰杠信息
export interface IChiPengGangGroup{
    opCode:number,//是吃、碰、杠
    cards:number[],//牌列表
    extern?:string,//预留字段
}


//番信息
interface IFanInfo
{
	type:number,//番类型(code)
	fan:number,//番数
	bei:number,//倍数
}

//结算钱数
interface ISettleMoney
{
	name:string,//类型，名字
	totalMoney:number,//钱数
	p2pMoney:number[],//跟各个玩家之间的结算
	isShow:number,//是否显示该结算(0，1)
}


//结算信息
interface ISettleInfo{
	fan:number ,//总番数
	bei:number ,//总倍数
	bWin:number ,//是否是胡牌的人(0，1)
	fanInfo:IFanInfo[] ,//番信息
	turnExp:number ,//本局获得经验
	winMoney:number ,//本局获得钱(未扣台费)
	turnMoney:number ,//本局获得钱(已扣台费)
	moneyItemList: ISettleMoney[] ,//各种类型结算的钱
	isBroked:number ,//是否破产(0，1)
	isLessWin:number ,//是否触发以小博大(0，1)
}


export interface IPlayerInfo{
    seatId:number,//座位号
    userId:number,//userId
    isReady:number,//是否准备(0，1)
    isAi:number,//是否托管(0，1)
    tingOpcode:number,//听牌操作码(0表示未听牌)
    tryTingOpcode:number,//点击了哪种听的按钮(0表示未点击)
    isOnline:number,////是否在线(0，1)
    userInfo:string,//信息
    money:number,//钱
    cardCount:number,//手牌数量
    handCards:number[],//手牌
    groups:IChiPengGangGroup[],//吃碰杠牌的信息(有序)
    outCards:ICards[],//所出的牌
    settle:ISettleInfo,////结算信息
	exp:number,//当前总经验
	status:number,//玩家状态(0:未胡牌，1:已胡牌，2:已认输)
	totalFan:number,//已胡玩家胡的番数
	totalBei:number,//已胡玩家胡的倍数
	isBaoPai:number,//是否包牌(0不包,1包)
	isExit:number,//是否离开
}

export interface ITimerInfo{
    timerId:number,//id
    timeout:number,//时长
}

export interface IHuInfo{
    card?:number,//能胡的牌
	huType?:number,//胡的类型
	remain?:number,//剩余张数
	totalFan?:number,//番数
	totalBei?:number,//倍数
	fanInfo?:IFanInfo,//番信息
}

export interface ITingInfo{
    card:number,//能听的牌(打出此牌后可以胡)
    info:IHuInfo[],//听牌后的胡牌信息(听一张牌可以胡多张)
    isMore?:number,//是否展示多(客户端添加的熟悉服务的不返回)
}

export interface IBuHua{
	seatId:number,//座位号
	huaCards:number[],//玩家当前摆出的所有花牌
	newCards:number[],//此次替换花牌的新抓的普通牌
	newHuaCards:number[],//此次新抓的花牌
}

//房间信息
interface IRoomInfo{
	tai:number, //台费
	di:number, //底注
	bankSeatId:number, //座位号
	dice1:number, //骰子1
	dice2:number, //骰子2
	remainCardCount:number, //剩余麻将数
	roomLevel:number,//场次level
	timerInfoList:ITimerInfo[],//客户端需要的定时器信息
	gangUserNum:number, //已开杠的玩家数量
	gangNum:number, //杠的数量
	isHuang:number, //是否黄庄(1,0)
	extendInfo:string,//扩展字段
}

interface ISettleRecordData{

}

export interface IUserReconnect{
    roomInfo:IRoomInfo,//房间信息
	players:IPlayerInfo[],//玩家(包括自己)
	timePass:number, //剩余操作时间
	feedBack:number, //为 0 的时候，表示客户端有操作没有响应，应该弹出操作面板。
	opGroups:IOpGroup[],//自己可以的操作组合
	tingInfos:ITingInfo[],//听牌信息(如果轮到玩家出牌，并且可以听牌)
	opCard:number,
	mySeatId:number,//自己的座位号
	seatIdList:number[],//操作，出牌，选杠玩家的座位号列表
	currStatus:number,//当前处于哪种状态(1:出牌，2:操作，3:选杠)
	extendInfo:string,//扩展字段(跑钱，定缺，宝牌)
	settleData:ISettleRecordData,//结算记录,血战的时候会用到
	version:string,//server版本号 
	bloodOpen:number,//是否血战
	isZimoMode:number,//自摸场标志
	tingEnable:number,//是否可以使用听牌自动摸打
	isWildCardMode:number,//红中鬼牌
	isPrivateRoom:number,//是否私人房
	privateRoomParam:string,//私人房自定义参数json
	getOutCountdown:number,//请离房间倒计时
	isBugMode:number,//一赖到底标志
}


//登录(进桌)
export interface IUserLoginRoom{
    tai:number,//台费
    di:number,//底
    mySeatId:number,//我的座位号
    myMoney:number,//我的钱
    players:IPlayerInfo[],//玩家(其他)
    room_level:number,//场次level
    timerInfoList:ITimerInfo[],////客户端需要的定时器信息
    extendInfo:string,//扩展字段
    version:string,//server版本号
    bloodOpen:number,//是否血战
    isZimoMode:number,//自摸场标志
    isWildCardMode:number,//红中鬼牌
    isPrivateRoom:number,//是否私人房
    privateRoomParam:string,//私人房自定义参数json
    getOutCountdown:number,//请离房间倒计时
    isBugMode:number,//一赖到底标志
}



export interface IHandCards{
    cards:number,//牌
}


export interface IDealCard{
    cards:number[],//各家手牌
    cardsCount:number[],//各个玩家的牌的数量
}

export interface IGrapCard{
    seatId:number,//座位号
    userId:number,//userid
    card:number,//牌
    opGroups:IOpGroup[],//操作组(包含操作码)
    tingInfos:ITingInfo[],//听牌信息
}

interface IOnceSettleMoney{
	seatId:number,//座位号
	userId:number,//userId
	money:number,//本次结算后该玩家当前的钱数
	winMoney:number,//本次结算该玩家获得的钱数(+赢钱-输钱)
	p2pMoney:number[],//本次结算该玩家跟各个玩家之间的结算明细
	isBroked:number,//是否破产(0，1)
	isLessWin:number,//是否触发以小博大(0，1)
	fan:number,//总番数(查叫，查花猪，胡牌的时候会赋值)
	bei:number,//总倍数(查叫，查花猪，胡牌的时候会赋值)
	fanInfo:IFanInfo[],//番信息(查叫，胡牌的时候会赋值)
	name:string,//结算类型，名字
}

interface ISettle{
    settleMoney:IOnceSettleMoney[],//本次结算相关玩家的结算明细
	opCode:number,//此次结算属于什么操作
}

export interface IDoubleCards{
    banker:number,
    doubleCards:number[],
    winners:number[],
    zhongmaCards:number[],
    nBlood:number,
}

//游戏结束
export interface IGameOver{
	players:IPlayerInfo[],//各个玩家信息和结算信息
	endType:number, //结束类型(黄:0,放炮:1,自摸:2,抢杠:3)
	paoSeatId:number, //放炮的座位号
	allSettles:ISettle,//牌局内所有的结算信息(血战血流用)
}



export interface IOutCard{
    seatId?:number,//座位号
    userId?:number, //userid
    card?:number,//牌
    opGroups?:IOpGroup[],//操作组(包含操作码)
    opCode?:number,//操作码(用户提交的操作吗)
    opCards?:number,//操作的牌的组合(比如名楼把手牌全部广播出去)
    tingEnable?:number,//是否可以使用听牌自动摸打 0不可 1可以 2当前使用中
    outLaizi?:number,//該玩家打出的赖子数
    hadLaizi?:number,//該玩家拥有的赖子数
    cardNode?:any,//最后一张牌  保存方便删除 只有在客户端有用
}

export interface IGang{
    seatId:number,
    userId:number,
    opCode:number,
    cardSeatId:number,//牌的拥有者座位号
    cardUserId:number,//牌的拥有者userid
    gangMoney:number[],//跟各个玩家之间的杠钱
}

//操作(用户提交操作也用此消息，只有 3 4 5 三个字段)
export interface IOperation{
	seatId?:number, //座位号
	userId?:number, //userid
	opCode?:number,//操作码
	opCard?:number,//操作的牌(比如碰了三万:0x03)
	opCards?:number[],//操作的牌的组合(比如碰了三万:{0x03,0x03,0x03})
	cardSeatId?:number, //牌的拥有者座位号
	cardUserId?:number, //牌的拥有者userid
	opGroups?:IOpGroup[],//收到此包者自己可以的操作组合
	tingInfos?:ITingInfo[],//听牌信息(比如碰了三万,可以听牌)
	seatIdList?:number[], //执行此操作的座位号列表(多人提交相同此字段会赋值，如一炮多响)
	settleInfo?:ISettleInfo,
	cardUserOpCode?:number,//操作的牌，是哪里来的：玩家出的牌为0，玩家吃碰杠的牌填写操作码
	cardUserOpCards?:number[],//操作的牌的组合(比如碰了三万:{0x03,0x03,0x03})
}


export interface IPlayerReady{
    userId:number,//userid
    getOutCountdown:number,
}

export interface IPlayerLogin{
    mid?:number,//
    seatId?:number,//
    isReady?:number,//
    userInfo?:any,//
    money?:number,//
    hp?:number,//
}

export interface IGameStart{
	bankSeatId:number, //座位号
	dice1:number, //骰子1
	dice2:number, //骰子2
	cardCount:number, //麻将总数
	dice3:number, //骰子3
	dice4:number, //骰子4
	moneys:number,//各个玩家的钱(血战血流要扣除台费)
	dices:number,//扩展不固定骰子数量玩法
}

export interface IPlayerLogout{
    mid?:number,//userid
    userId?:number
}


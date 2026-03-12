export interface IHuInfo {
    card?: number; // 能胡的牌
    huType?: number; // 胡的类型
    remain?: number; // 剩余张数
    totalFan?: number; // 番数
    totalBei?: number; // 倍数
    fanInfo?: IFanInfo[]; // 番信息
}

export interface ITingInfo {
    card?: number; // 能听的牌(打出此牌后可以胡)
    info?: IHuInfo[]; // 听牌后的胡牌信息(听一张牌可以胡多张)
}

export interface IFanInfo {
    type?: string; // 番类型(code)
    fan?: number; // 番数
    bei?: number; // 倍数
}

export interface ISettleInfo {
    fan?: number; // 总番数
    bei?: number; // 总倍数
    bWin?: number; // 是否是胡牌的人(0，1)
    fanInfo?: IFanInfo[]; // 番信息
    turnExp?: number; // 本局获得经验
    winMoney?: number; // 本局获得钱(未扣台费)
    turnMoney?: number; // 本局获得钱(已扣台费)
    moneyItemList?: ISettleMoney[]; // 各种类型结算的钱
    isBroked?: number; // 是否破产(0，1)
    isLessWin?: number; // 是否触发以小博大(0，1)
    isTing?: number; // 是否听牌(0，1)
    totalFan?: number; // 总番
    fengDingFan?: number; // 封顶番
}

export interface ISettleMoney {
    name?: string; // 类型，名字
    totalMoney?: number; // 钱数
    p2pMoney?: number[]; // 跟各个玩家之间的结算
    isShow?: number; // 是否显示该结算(0，1)
}

export interface ICard {
    card?: number; // 牌
    status?: number; // 牌是否被碰杠吃走了，如果为1则是被碰杠吃走了，不应该显示在自己的牌堆里。
}

export interface ICards {
    cards?: number[]; // 牌
}

export interface IHandOpGroup {
    opCode?: number; // 是吃、碰、杠
    opCards?: number[]; // 牌列表
}

export interface IOpGroup {
    opCode?: number; // 操作码
    cardsList?: ICards[]; // 牌列表
}

export interface IPlayerInfo {
    seatId?: number; // 座位号
    userId?: number; // userId
    isReady?: number; // 是否准备(0，1)
    isAi?: number; // 是否托管(0，1)
    strUserInfo?: string; // 信息
    money?: number; // 钱
    tingOpcode?: number; // 听牌操作码(0表示未听牌)
    tryTingOpcode?: number; // 点击了哪种听的按钮(0表示未点击)
    cardCount?: number; // 手牌数量
    handCards?: number[]; // 手牌
    opGroups?: IHandOpGroup[]; // 操作的信息(有序)
    outCards?: ICard[]; // 所出的牌
    status?: number; // 玩家状态(0:未胡牌，1:已胡牌，2:已认输)
    huCard?: number; // 胡牌玩家胡的牌
    opExtend?: string; // 操作扩展字段
    huInfoList?: string; // 血流胡牌信息列表
    isHu?: number; // 玩家是否胡牌(0，1)
}

export interface ITimerInfo {
    timerId?: number; // 定时器id
    timeout?: number; // 定时器时长
}

export interface IRoomCfg {
    baseChip?: number; // 底注
    level?: number; // 场次
    fee?: number; // 台费
    baseChipDi?: number; // 底钱
    gameMode?: number; // 游戏玩法类型：0:普通 1:血战(暂无) 2:血流
    bugMode?: number; // 0:普通 1:花牌癞子
}

export interface IGameInfo {
    bankSeatId?: number; // 庄家座位号
    dices?: number[]; // 色子数组
    remainCardCount?: number; // 剩余麻将数
    timerInfoList?: ITimerInfo[]; // 客户端需要的定时器信息
    mySeatId?: number; // 我的座位号
    totalCardCount?: number; // 总的麻将子数
    fanGangPai?: number[]; // 翻杠牌数据
    extendInfo?: string; // 扩展信息（通过json转换）
}

export interface IRoomInfo {
    roomCfg?: IRoomCfg; // 房间配置信息
    gameInfo?: IGameInfo; // 游戏数据
}

export interface IOnceSettleMoney {
    seatId?: number; // 座位号
    userId?: number; // userId
    money?: number; // 本次结算后该玩家当前的钱数
    winMoney?: number; // 本次结算该玩家获得的钱数(+赢钱-输钱)
    p2pMoney?: number[]; // 本次结算该玩家跟各个玩家之间的结算明细
    isBroked?: number; // 是否破产(0，1)
    isLessWin?: number; // 是否触发以小博大(0，1)
    fan?: number; // 总番数(查叫，查花猪，胡牌的时候会赋值)
    bei?: number; // 总倍数(查叫，查花猪，胡牌的时候会赋值)
    fanInfo?: IFanInfo[]; // 番信息(查叫，胡牌的时候会赋值)
    name?: string; // 结算类型，名字
    isTing?: number; // 是否听牌(0，1)
}

export interface IGameState {
    state?: number; // 游戏状态
    yongPaiData?: number[]; // 游戏用牌数据
}

export interface IHuSeatInfo {
    paoSeatId?: number; // 点炮玩家座位号
    huSeatList?: number[]; // 胡牌玩家座位号
}





//------------------------------------------------------------------------------------------------------------
// 登录(进桌)
export interface IUserLoginRoom {
    roomInfo?: IRoomInfo; // 台费
    playerList?: IPlayerInfo[]; // 玩家(其他)
}

// 定庄
export interface IFixBanker {
    bankSeatId?: number; // 座位号
    remainCardNum?: number; // 剩余牌数量
    fengStatus?: number; // 庄家的风位
    sequenceBanker?: number; // 连庄数
}

// 定分：圈风和门风
export interface IQuanfengInfo {
    quan?: number;
    ju?: number;
}

// 掷骰子信息
export interface ISubDiceInfo {
    seatId?: number; // 座位号
    dices?: number[]; // 骰子
    totlePoint?: number; // 骰子总和
}

// 掷骰
export interface IRollDice {
    diceInfo?: ISubDiceInfo[]; // 骰子信息
}

// 发牌
export interface IDealCard {
    cards?: number[]; // 牌列表
    cardsCount?: number[]; // 各个玩家的牌的数量
    remainCardsCount?: number; // 桌子上剩余的麻将子数目
}

// 抓牌
export interface IGrabCard {
    seatId?: number; // 座位号
    userId?: number; // userid
    card?: number; // 牌
    extendInfo?: string; // 扩展信息
    remainCardNum?: number; // 剩余牌数量
}

// 手牌信息
export interface IHandCard {
    handCards?: number[]; // 手牌
    opGroups?: IHandOpGroup[]; // 操作的group
    huCard?: number; // 胡的牌
    tingCard?: number; // 听的牌
    isUnTing?: number; // 是否未听牌(0，1)
    customData?: string; // 分张数据
}

// 广播操作结果(用户提交操作也用此消息)
export interface IOperationResult {
    seatId?: number; // 座位号
    userId?: number; // userid
    opCode?: number; // 操作码
    opCard?: number; // 操作的牌(比如碰了三万:0x03)
    opCards?: number[]; // 操作的牌的组合(比如碰了三万:{0x03,0x03,0x03})
    cardSeatId?: number; // 牌的拥有者座位号
    cardUserId?: number; // 牌的拥有者userid
    handCard?: IHandCard; // 胡牌的时候,发送手牌信息
    huNum?: number;
    huInfo?: IHuSeatInfo; // 胡牌信息
    tingInfos?: IHuInfo[]; // 胡牌信息(可以胡多张)
    CustomData?: string; // 牌的状态
    extendInfo?: string; // 前端特殊显示信息
}

// 广播操作结果(用户提交操作也用此消息)
export interface IGangOperationResult {
    seatId?: number; // 座位号
    userId?: number; // userid
    gangNum?: number; // 玩家操作特殊杠得到的结果
    gangType?: string; // 执行的杠的类型
}

// 广播玩家可以有的操作，(操作之前)
export interface IOperation {
    seatId?: number; // 座位号
    userId?: number; // userid
    cardSeatId?: number; // 牌的拥有者座位号
    cardUserId?: number; // 牌的拥有者userid
    opGroups?: IOpGroup[]; // 收到此包者自己可以的操作组合
    tingInfos?: ITingInfo[]; // 听牌信息(比如碰了三万,可以听牌)
    extendInfo?: string; // 前端特殊显示信息
}

// 结算记录数据
export interface ISettleRecordData {
    huType?: number; // 胡牌类型,DGameConst.HU_TYPE
    huCard?: number; // 胡牌牌值
    losers?: number[]; // 输家的userId数组,自摸的时候,出现多个;
    paoSeatId?: number; // 放炮玩家的座位id
    winners?: number[]; // 赢家的userId数组,一炮多响的时候,出现多个
}

// 实时结算(单独发结算信息，如血流，血战)
export interface ISettle {
    settleMoney?: IOnceSettleMoney[]; // 本次结算相关玩家的结算明细
    opCode?: number; // 此次结算属于什么操作
}

// 用户所取消的操作码
export interface IUserCancel {
    code?: number; // 操作码
}

// 服务器收到包的回包
export interface IPackageAck {
    cmd?: number; // 服务器收到的包的cmd
    result?: number; // 包处理结果 1成功， -1失败
    msg?: string; // 错误描述
}

// 用户等待操作(吃要等碰，只发给需要等待的人)
export interface IUserWaitOperate {
    opCard?: number; // 等待的牌
}

// 通知玩家,哪个玩家在选择杠牌(只填1，2字段)
// 玩家选择的哪种待选杠牌(只填3字段)
export interface ISelectGangCard {
    seatId?: number; // 座位号
    userId?: number; // userid
    card?: number; // 玩家所选杠牌
    cards?: number[]; // 可供玩家选择的杠牌
}

// 通知玩家可供选择的杠牌有哪几张
export interface IGangCards {
    cards?: number[]; // 杠牌
}

// 杠时，发送的飘杠数据
export interface IGang {
    seatId?: number; // 座位号
    userId?: number; // userid
    opCode?: number; // 操作码
    cardSeatId?: number; // 牌的拥有者座位号
    cardUserId?: number; // 牌的拥有者userid
    gangMoney?: number[]; // 跟各个玩家之间的杠钱
}

// 分张
export interface IFenZhang {
    seatId?: number; // 座位号
    userId?: number; // userid
    cards?: number[]; // 分张各个玩家获得的牌，座位号对应
    opGroups?: IOpGroup[]; // 收到此包者自己可以的操作组合(只有自摸)
}

// 玩家提交跑钱; 广播玩家跑钱结果
export interface IUserPaoQian {
    seatId?: number; // 座位号
    userId?: number; // userid
    option?: number; // 玩家所选择的倍数
}

// 广播跑钱选项
export interface IPaoQianOption {
    options?: number[]; // 跑钱的倍数选项
    limit?: number[]; // 跑钱上次的选项
}

// 玩家提交定缺; 广播玩家定缺结果
export interface IUserDingQue {
    seatId?: number; // 座位号
    userId?: number; // userid
    option?: number; // 玩家所选择的缺张
    selectFeiQue?: number; // 玩家选择的是缺牌还是非缺牌
}

export interface IDingQueResult {
    queData?: IUserDingQue[]; // 查缺结果
}

// 广播定缺选项
export interface IDingQueOption {
    options?: number[]; // 定缺的牌面选项(0,1,2:万,条,筒)
    suggestion?: number[]; // 各个玩家的建议选项(0,1,2:万,条,筒)
}

// 广播翻屁股结果
export interface IFanPiGuOption {
    cards?: number[]; // 翻屁股出来的牌
}

// 广播癞子
export interface IFixLaizi {
    bankSeatId?: number; // 庄家位置
    dices?: number[]; // 骰子
    fanCard?: number[]; // 翻出的牌
    laizi?: number[]; // 癞子
    laiziA?: number[]; // 癞子A
    laiziB?: number[]; // 癞子B
}

// 广播凑庄成功
export interface ICouZhuang {
    card?: number; // 凑庄成功的牌
}

// 广播弃牌
export interface IFoldCard {
    cards?: number[]; // 弃掉的牌table
    seatId?: number; // 弃牌玩家位置
}

// 广播抽奖
export interface IChouJiangCards {
    cards?: number[]; // 弃掉的牌table
}

// 补花操作
export interface IBuHua {
    seatId?: number; // 座位号
    huaCards?: number[]; // 玩家当前摆出的所有花牌
    newCards?: number[]; // 此次替换花牌的新抓的普通牌
    newHuaCards?: number[]; // 此次新抓的花牌
    isHuang?: number; // 用于荒庄状态,抓到此花牌后,后续还会不会补牌:0,补;1,不会补
}

// 广播换三张选项
export interface IExChangeCardOption {
    cardList?: number[]; // 推荐给玩家能够换三张的牌
}

// 玩家提交换三张
export interface IUserExChangeCard {
    seatId?: number; // 座位号
    userId?: number; // userid
    cardList?: number[]; // 玩家所选择的牌
}

// 摔枪
export interface IShuaiQiang {
    seatId?: number; // 座位号
    userId?: number; // userid
    card?: number; // 牌
    cardList?: number[]; // 牌
    huang?: number; // 荒庄标志位 0:荒庄, 1:不荒庄
}

// 地听 or 报叫
export interface IDiTing {
    seatId?: number; // 座位号
    userId?: number; // userid
    timePass?: number; // 等待时间
    opGroups?: IOpGroup[]; // 操作组(包含操作码)
}

// 等待一些时间再抓牌
export interface IWaitSomeTime {
    seatId?: number; // 座位号
    userId?: number; // userid
    timePass?: number; // 等待时间
}

// 广播买断门玩家
export interface IMaiDuanMenUser {
    seatId?: number; // 座位号
    dices?: number[]; // 骰子列表
}

// 玩家提交买断门; 广播玩家买断门结果
export interface IMaiDuanMenResult {
    seatId?: number; // 座位号
    option?: number; // 断门的牌面选项:0为不买;1买
}

// 广播下注选项
export interface IXiaZhuOption {
    type?: number; // 下注的类型
    options?: number[]; // 下注的倍数选项
    limit?: number[]; // 下注限制
    limitType?: number; // 下注限制类型（0:<= limit; 1:>= limit）
}

// 玩家提交下注; 广播玩家下注结果
export interface IUserXiaZhu {
    seatId?: number; // 座位号
    option?: number; // 玩家所选择的倍数
    theSeatId?: number; // 被拉牌玩家的座位号
    type?: number; // 下注的类型
}

// 广播玩家冲锋责任鸡型
export interface IPlayingJiType {
    type?: number; // 类型 1为冲锋鸡，2为责任鸡
    cardSeatId?: number; // 出该牌的玩家
    doSeatId?: number; // 该鸡型的玩家
    card?: number; // 牌
    jiType?: number; // 鸡类型 1为冲锋鸡，2为责任鸡 5为冲锋乌骨，6为责任乌骨
}

// 广播查缺结果
export interface IUserChaQue {
    options?: IQueOption[]; // 查缺结果
}

export interface IQueOption {
    isQue?: number; // 查缺结果
    seatId?: number; // 玩家座位号
}

// 翻开牌的数据
export interface IfanCardData {
    card?: number; // 翻开的牌
    shangCard?: number; // 上鸡牌（翻牌顺位+1）
    xiaCard?: number; // 下鸡牌（翻牌顺位-1）
    jiTypeName?: string; // 鸡型名
}

// 各鸡型数据
export interface IjiCardData {
    cards?: number[]; // 鸡型对应的鸡牌
    settleType?: string; // 鸡型结算类型
}

// 广播翻牌后捉鸡动画信息
export interface IZhuoJi {
    fanCardData?: IfanCardData; // 翻开牌的数据
    jiCardData?: IjiCardData[]; // 各鸡型数据
}

// Lua错误信息
export interface ILuaError {
    errCode?: number;
    msg?: string;
}

// 等待一些时间再抓牌
export interface ITest {
    cmd?: number; // 座位号
}

// 番信息
export interface IIFanInfo {
    type?: number; // 番类型(code)
    fan?: string; // 番数
    fanName?: string; // 番型显示名称
    paixingId?: string; // 牌型id
    isBigAnim?: number; // 是否是大牌型 1:true, 0:false
    isTitle?: number; // 是否显示标题 1:true, 0:false
    time?: number; // 番型加番次数
    fanInt?: number; // 番数-int类型
    paixingIdInt?: number; // 牌型id-int类型
}

// S2C：印章统一数据
export interface IStampInfo {
    stampName?: string; // 印章名称
    isStamp?: boolean; // 是否印章
}

// 结算统计信息
export interface ITotalInfo {
    turnExp?: number; // 本局获得经验
    winMoney?: number; // 本局获得钱(未扣台费)
    turnMoney?: number; // 本局获得钱(已扣台费)
    isBroked?: number; // 是否破产(0，1)
    isLessWin?: number; // 是否触发以小博大(0，1)
    nMoney?: number; // 玩家剩余的钱
    strUserInfo?: string; // 玩家基础信息,只有结算才发
    totalFan?: number; // 单个人的总番
    totalBei?: number; // 单个人总倍数,番转化成倍数的总和
    bWin?: number; // 最后总结算包才有,1是赢,0是输
    userId?: number; // 该玩家对应的UserId
    stampInfo?: IStampInfo[]; // 本局印章信息
    totalFanStr?: string; // 单个人的总番,字符串类型
    isYouJiao?: number; // 玩家是否有叫
}

// 番钱计算扩展信息
export interface ISettleFanExtendInfo {
    fanInfo?: IIFanInfo[]; // 番信息
    totalFan?: number; // 总番
    fengDingFan?: number; // 封顶番
    totalFanStr?: string; // 总番,字符串类型
}

// 结算moneyItem
export interface ISettleMoneyItem {
    name?: string; // 类型，名字:gang, fan, cha_jiao, hua_zhu
    p2pMoney?: number[]; // 跟各个玩家之间的结算
    fanExtendInfo?: ISettleFanExtendInfo[]; // 番钱计算扩展信息
    winSeatId?: number; // 胡牌的玩家的座位或者当前是根据这个玩家来计算的
    paoSeatId?: number; // 点炮玩家的座位
    opcode?: number; // 当前做的操作码
    extendInfo?: string; // 结算项扩展信息
    huCard?: number;
    LessWinList?: number[]; // 以小博大列表
    BrokedList?: number[]; // 破产列表
}

// 结算数据
export interface ISettleModel {
    moneyItemList?: ISettleMoneyItem[]; // moneyItem数组
    totalInfo?: ITotalInfo[]; // 结算统计信息
}

// 一次结算的信息
export interface ISettleItem {
    settleType?: string; // 结算类型:huang_zhuang\common_hu\zi_mo\gang_settle
    settleModel?: ISettleModel; // 结算数据
    isShowGameOver?: number; // 1.显示结算框，其他则不弹
    isBaoSanJia?: boolean; // 显示是否包三家
    jiesuanCustomData?: string;
}

// 玩家手牌信息
export interface IHandCards {
    handCards?: IHandCard[]; // 玩家的手牌
    huInfo?: IHuSeatInfo[]; // 胡牌信息
}

// 奖牌信息
export interface IZhongJiangInfo {
    cardList?: number[]; // 每个玩家奖牌
    seatId?: number; // 座位号
    jiangValue?: number; // 奖注值
}

// 抽奖信息
export interface IChouJiang {
    tableCards?: number[]; // 翻出牌墙的牌
    doubleCards?: number[]; // 抽奖抽中的牌
    jiangValue?: number; // 奖注值
    jiangInfo?: IZhongJiangInfo[]; // 抽奖抽中的牌信息
}

// 重连
export interface IUserReconnect {
    roomInfo?: IRoomInfo; // 房间信息
    players?: IPlayerInfo[]; // 玩家(包括自己)
    settleItems?: ISettleItem[]; // 结算数据
    customJson?: string; // 游戏自定义数据 如跑钱，买点 不同的游戏对应的数据不同 {curInfo,historyInfo}
    operation?: IOperation; // 打牌信息
    timePass?: number; // 等待时间
}

// 更新玩家金币
export interface IUpdatePlayerMoney {
    moneys?: number[]; // 玩家金币, 下标为 seatId
}

// 更新翻杠牌
export interface IUpdateFanGangPai {
    cards?: number[]; // 翻开的杠牌
    remainCardCount?: number; // 剩余牌数
    gangCount?: number; // 当前杠的次数
}

// 选择的翻杠牌
export interface ISelectFanGangPai {
    card?: number; // 选择的杠牌
}

// C2S 用户提交牌型测试请求
export interface IPaiXingTestRequest {
    indexs?: number[]; // 用户提交的索引
    request?: number; // 请求码
}

// 牌型测试拓展信息
export interface IPaiXingInfo {
    id?: number; // 牌型对应规则码
    displayName?: string; // 对应显示的名称
}

// S2C 发送给用户的牌型测试信息
export interface IPaiXingTestResult {
    paiXing?: IPaiXingInfo[]; // 传给用户的信息
    result?: number; // 结果码
    paiXingIndex?: number; // 当前配牌索引
}

// 上局荒庄
export interface ILastTimeHuangZhuang {
    isHuang?: number; // 上局是否荒庄
    huangNum?: number; // 本局荒庄积累倍数
}

// 广播更新剩余的牌数
export interface IUpdateLeftCards {
    leftCards?: number; // 牌桌剩余的牌数
}

// 广播翻杠的牌
export interface IFanGangPai {
    cards?: number[]; // 翻开的杠牌
}

// S2C:广播所有玩家最终拉牌结果
export interface IXiaZhuResults {
    options?: number[]; // 下注的倍数选项: 1拉牌；0不拉；-2不进行拉牌
}

// S2C:广播玩家完成吃三口
export interface IChiSanKouResult {
    isChiSanKou?: boolean; // 是否完成吃三口
    seat?: number; // 完成吃三口玩家的座位号
}

// S2C:广播等待认输或取钱
export interface IToWaitGiveup {
    seatIdList?: number[]; // 执行此操作的座位号列表
}

// S2C,C2S:继续游戏还是认输
export interface IUserGiveUpOption {
    seatId?: number; // 座位号
    userId?: number; // userid
    isGiveUp?: number; // 是否认输(1:认输，0:继续，-1:未决定)
}

// S2C : 广播买马信息
export interface IMaiMaResult {
    zhuangSeatId?: number;  // 庄家seatId
    options?: IHorseInfo[]; // 买马详情
}

export interface IHorseInfo {
    horseSeatId?: number; // 座位号
    horseCard?: number;    // 马牌
}

// S2C : 广播买马结果
export interface IMaiMaSettle {
    options?: number[]; // 买中的牌 {0x01,0x02,...}
    monenys?: number[];  // 结算的钱 {-1000,2000,-1000,0}
}

export interface IDiTingStatus {
    status?: number; // 状态
}

export interface IUpdatePaoCard {
    langQiSeatId?: number;     // 廊起玩家的座位号
    paoCardTBytes?: number[];  // 所有炮牌tByte值
    newPaoCardTBytes?: number[]; // 新增的炮牌tByte值
}

// S2C ：关死
export interface IGuanSi {
    seatId?: number; // 关死玩家的seatId
}

// S2C ：鸡枪信息
export interface IJiQiangResult {
    cardList?: number[]; // 鸡枪牌
}

// S2C ：斗地主
export interface IDouDiZhu {
    seatId?: number; // 斗地主玩家的seatId
}

// S2C : 换三张
export interface IHuanSanZhang {
    seatId?: number;
    cards?: number[]; // 换三张的牌
}

// S2C : 包胡信息
export interface IBaoHuInfo {
    baoHuInfo?: number[]; // 包胡信息
}

// S2C : 补花后抓牌
export interface IBuHuaZhaPai {
    seatId?: number;       // 座位号
    cards?: number[];      // 牌
    isBanker?: boolean;     // 是否为庄家
    remainCardNum?: number; // 剩余牌数
}

// S2C:宝牌
export interface IBaoPai {
    seatId?: number;            // 座位号
    tingSeatId?: number[];       // 听牌玩家
    cards?: number[];           // 宝牌
    status?: number;            // 状态
    showType?: number;          // -1.牌背  1.牌面
    curSeat?: number;           // 当前听牌玩家座位
}

// S2C:换宝
export interface IHuanBao {
    seatId?: number;      // 座位号
    curSeat?: number;      // 当前听牌玩家座位
    new_cards?: number;    // 旧宝牌
    old_cards?: number[];  // 新宝牌
    status?: number;       // 状态
    showType?: number;     // -1.牌背  1.牌面
    remainCardCount?: number; // 剩余牌数
}

export interface IKeGroupInfo {
    groupList?: ICards[]; // 牌列表
}

// C2S :玩家提交选刻信息
export interface IUserChoseGroups {
    chosenGroups?: IKeGroupInfo; // 选刻信息
    seatId?: number;            // 座位号
}

// C2S :玩家提交赌自摸结果
export interface IUserDuResult {
    isDu?: number;
    seatId?: number; // 座位号
}

// S2C :恢复玩家原来的调牌
export interface IRestoreDiao {
    seatId?: number;      // 座位号
    laiZiCard?: number;   // 被调的癞子牌
    nativeCard?: number;  // 要调的本牌
    handCard?: IHandCard; // 玩家的手牌
}

// S2C 广播下个操作的玩家
export interface INextOperationUser {
    seatId?: number;    // 座位号
    customStr?: string;  // 额外数据
}

// S2C 版本检测结果
export interface ICheckVersionResult {
    result?: string;  // 结果
    msg?: string;     // 提示信息
    customStr?: string;  // 额外数据
}

// C2S 客户端提交版本信息
export interface ICheckVersion {
    version?: string;  // 版本信息
    customStr?: string;  // 额外数据
}

// S2C:广播立牌信息
export interface IDingLiPai {
    liPaiCards?: string; // 立牌
}

// S2C:广播游金状态
export interface IYouJinStatus {
    seatId?: number;     // 座位号
    youJinStatus?: number; // 游金状态
}

// S2C 请求rulesconfig结果
export interface IResRulesConfig {
    result?: string;       // 结果
    rulesConfig?: string;  // rulesConfig信息
    customStr?: string;    // 额外数据
}

// C2S 客户端请求rulesconfig
export interface IReqRulesConfig {
    md5?: string;         // md5信息
    customStr?: string;    // 额外数据
}

// S2C 服务器发送驱动客户端数据
export interface IDriverClientVars {
    vars?: string; // 额外数据
}

// S2C,C2S:
export interface IPropInfo {
    propType?: number;  // 道具id
    propNum?: number;   // 道具数量
}

// C2S:同步道具，暂时只支持银币
export interface IUserUpdateProp {
    propType?: number[];  // 道具id(0:银币)
}

// S2C:
export interface IUserUpdatePropResult {
    seatId?: number;     // 座位号
    userId?: number;      // userid
    propInfo?: IPropInfo[];  // 道具id
}


export interface IPlayerReady {
    userId: number,//userid
    getOutCountdown: number,
}

export interface IPlayerLogout {
    mid?: number,//userid
    userId?: number
}

export interface IUserInfo {
    userId: number,
    winCount: number;
    exp: number;
    money: number;
    diamond: number;
    loseCount: number;
    nickName: string;
    safeBoxMoney: number;
    middle: string; // 假设这个字段是字符串类型，如果它有特定的用途或类型，请根据需要更改
    sex: number; // 假设sex是数字类型，1可能表示男性，0表示女性，如果需要更明确，可以定义一个枚举类型
    medals: any[]; // 假设medals数组包含未知类型的对象，如果知道具体类型，请替换any为具体类型
    level: number;
    icon: string;
    big: string;
    avatar_s: string;
    avatar_b: string;
    avatar_m: string;
    drawCount: number;
}
export enum ESignUpCode{
    FATAL_ERROR = 0,          //服务器内部异常
    MATCH_NOT_EXSITS = 1, //比赛信息错误
    NOT_ENOUGH_ENTRY_FEE = 2, //银币小于报名费用
    MATH_IS_PLAYING = 3,      //比赛已经开始且不属于重连
    ALREADY_SIGN_UP = 4,      //玩家已經報名
    NOT_REACH_TIME = 5, // 没到时间
    SIGN_UP_ERROR = 6, // 收到该错误码时，啥都不用处理
    MATCH_OVER_MAX_USER = 7, // 超过比赛报名最大人数
    MATCH_STAGE_ALREADY_SIGN_UP = 13,  //已处于晋级后报名状态(晋级赛晋级后报名)
    MATCH_IS_ON_MATCHING = 14, //处于比赛过程中的匹配状态
    MATCH_LOGIN_NOACCESS = 15, //正赛没有报名资格
    NOT_ENTER_MATCH = 16, //无法进入比赛
}

//比赛开始
export interface IMatchStart {
    matchId: number,//比赛id
    waitTime: number//等待时间
}

//用户积分
export interface IPlayerScore {
    mid: number,//用户id
    score: number,//用户积分
    nick: string,//用户昵称
    userInfo?: any,//用户信息
}


interface IProp {
    prop_type?: number;
    need_count?: number;
}

//人數更新
export interface IUpdatePeopple {
    matchpartitions: number;
    num: number;
    totalNum: number
}


export interface IplayerChange {
    changeType: number, // 0, 刷新(刚进来拉取所有) 1, 新增, 2, 退出
    list: Array<{ uid: number, sex: number, avatar_m: string }>, // 玩家列表
}


export interface IRoomMsgInfo {
    cid: string; // 房间id
    expidx: string; // 经验索引
    mid: string; // 用户id
    msgInfo: string; // 消息内容
    sendFlag: string; // 发送标志
    sex: string; // 性别
    time: string; // 发送时间
    userName: string; // 用户名
}





export interface IJoinDingjusai {
    freeTimes: number,
    matchId: number,
    matchpartitions: number,
    num: number,
    remainDiscountNum: number,
    totalDiamond: number,
    totalMoney: number,
    totalNum: number,
    turnMoney: number,
    useTimes: number,
    userInfo: any,
}

//广播赛制信息
export interface IMatchStageInfo {
    max_count?: number;
    time?: number;
    index?: number;
    rank?: number;
    score?: number;
    prop_list?: IProp[];
    IsHw?: number;
    revive?: any;
    url?: string;
    cmd?: number;
}

export interface IPropItem{
    prop_type: number;
    need_count: number;
}

export interface IReviveNotify{
    max_count: number;
    time: number;
    index: number;
    rank: number;
    score: number;
    prop_list: IPropItem[];
    IsHw?: number;
    revive?: any;
    url?: string;
    cmd?: number;
}

export interface IReviveInfo {
    ret: number;
    stage: number;
    rank: number;
    score: number;
    total: number;
    limit: number;
    now: number;
    prop_type: number;
    prop_list:IPropItem[];
  }

//底注增长信息
export interface IDingshiBaseInfo {
    baseScore: number,
    weedOutScore: number,
    isShow: number
}

//排名信息
export interface IDingshiTableInfo {
    curPos: number,
    totalNum: number,
}

//阶段消息
export interface IDingshiStageInfo {
    stage: number,
    act: number,
}

//房间信息
export interface IMatchDingJuInfo {
    bureauNum: number; // 当前局数
    roundNum: number; // 当前轮数
    totalPersonNum: number; // 参赛总人数
    myRankPos: number; // 本桌排名
    tablePersonCount: number; // 本桌人数
    userList: Array<{
      mid: number; // 用户ID
      score: number; // 用户分数
      nick: string; // 用户昵称
      userInfo?: any; // 用户信息，
    }>;
    bureauCount: number; // 总局数
    roundCount: number; // 总轮数
    stage: number; // 阶段 1:打立出局 2:定局移位 3:定局积分 5:瑞士轮
    curPos: number; // 当前排名
    totalNum: number; // 当前剩余总人数
    promotionPerTable: number; // 定局阶段每桌晋级人数
    stageTurnType: number; // //0 不启用 1 初赛 2 复赛 3 决赛 5 瑞士輪
    winCount?: number; // 瑞士轮胜多少局可直接晋级下一轮
    loseCount?: number; // 瑞士轮负局数，
    promotionNum?: number; // 晋级人数，
    roundDesc?: string; // 瑞士轮描述，
    stageDesc?: string; // 瑞士轮阶段名称，
    vctordef?: any; // 地主胜负算几胜几负
    curQuan?: number; // 当前轮圈数，
    nTotalQuan?: number; // 本轮总圈数，
    nQuanInning?: number; // 本圈总局数，
    nInning?: number; // 本圈xx局(如果為0,則本局不在桌上,比如輪空)
}

//比赛进度配置里的信息
export interface IRoundListInfo {
    delay?: number;
    delayWin?: number;
    dynamic?: number;
    playNumber?: number;
    promotionNumber?: number;
    revive?: number;
    reviveWin?: number;
    roundCount?: number;
    roundDesc?: string;
    roundName?: string;
}

export interface INotifyMatchTime {
    stage: number;//阶段
    timeType: number;//倒计时类型: 1 局的倒计时 2 轮的倒计时
    timeOut: number;//时间
    data: string;//-可擴展json參數
}

export interface IMatchDingJuMatchOverReward {
    // 游戏ID
    gameId: number;
    // 是否有奖励，1 表示有奖励
    isReward: boolean;
    // 我的排名位置
    myRankPos: number;

    // 总人数
    totalPersonNum: number;

    // 奖励列表，每个奖励包含类型和数量，只有当 isReward 为 true 时才会填充
    reward: Array<{
        rewardType: number; // 奖励类型
        rewardNum: number;   // 奖励数量，根据类型可能是 int 或 long
    }>;

    // 道具数量，用作更新道具数量
    propCount: number;

    // 道具列表，每个道具包含类型和数量
    propList: Array<{
        type: number;  // 道具类型
        count: number; // 道具数量
    }>;

    // 新道具数量，用作道具奖励
    propCountNew: number;

    // 新道具列表，每个新道具包含类型和数量
    propListNew: Array<{
        propType: number; // 奖励道具类型
        propNum: number;  // 奖励道具数量
    }>;

    // 比赛配置ID
    matchConfigId: string;

    // 主奖励信息，数组形式，每个元素包含新类型和新值
    rewardInfo: Array<{
        new_type: number; // 新类型
        new_value: number; // 新值
    }>;

    // 替代奖励信息
    rewardInfoReplace: Array<{
        new_type: number;
        new_value: number;
    }>;

    // 加赠奖励信息
    rewardInfoPresent: Array<{
        new_type: number;
        new_value: number;
    }>;

    // 奖励选择时间
    rewardChooseTime: number; // 奖励选择时间

    // 每局奖励信息
    rewardInfoRounds: Array<{
        new_type: number;
        new_value: number;
    }>;

    // 多少局奖励
    rewardRounds: number;
    // 比赛详细类型，打通赛
    matchDetailType: number;

    unitMatch:number;//0:单日赛 海选和正赛都有的比赛 1:2日赛 海选的比赛日, 2: 2日赛 正赛的比赛日 1的时候显示晋级第二日正赛的提示

    promotion:number;
}


//等待配桌
export interface IDingshiWaitTable {
    // 赛制，5代表瑞士轮
    matchStage: number;
    // 当前轮数
    curRoundCount?: number;
    // 总轮数
    totalRound?: number;
    // 剩余桌子数
    leftTableCount?: number;
    // 本轮胜局数
    winCount?: number;
    // 本轮败局数
    loseCount?: number;
    // 晋级人数
    promotionNumber?: number;
    // 胜几局晋级
    promotionLine?: number;
    // 负几局淘汰
    weedOutLine?: number;
    // 赛制顺序，0 不启用，1 初赛，2 复赛，3 决赛
    stageTurnType?: number;
    // 阶段名字
    matchStageName?: string;
    // 当前局数
    curGameCount?: number;
    // 总局数
    allGameCount?: number;
    // 用户信息
    userInfo?: any; // 这里使用 any 类型，因为具体的结构未给出
    // 上局出牌明细的key
    lastPlayTableKey?: string;
    // 如果是1就直接拿上面的key去请求0xB9C，否则就请求列表0xB9D
    recordCount?: number;
    // 当前圈数
    curQuan?: number;
    // 本轮总圈数
    totalQuan?: number;
    // 本圈共几局
    quanInning?: number;
}

export enum EMatchStatus {
    NOT_SIGN_UP = 0, // 未报名
    HAVE_SIGN_UP = 1, // 已报名/已报名未开赛
    ALLOW_JOIN_IN = 2, // 允许进入
    MATCH_HAVE_START = 3, // 比赛已开始
    SIGN_UP_AND_ALLOW_JOIN_IN = 4,//报名并且比赛可以进入
    SIGN_UP_BUT_HAVE_START = 5, // 已报名但比赛已开始
}

export interface IMatchItemInfo {
    IsHw?: number;
    PoolTotal?: number; // 福利赛总奖池
    QuitFeeTips?: string;////退赛提示
    adIcon?: string;//720+ 广告图
    advicon?: string;//比赛运营icon
    allapplynum?: number;////报名总人数 带上了机器人人数
    allowwaittime?: string;//允许提前进入时间
    applynum?: number;////报名人数
    champion?: string;////冠军奖励信息
    configid?: number;//比赛配置ID
    delayEndTime?: number; ////延迟进场的时间戳
    delayEnter?: number;
    delayTime?: number;
    endtime?: number;
    etime?: number;
    fbUrl?: string;
    fee?: any[]; ////报名费，为空则免费报名
    firstbegintime?: number;////首次开赛时间，用于循环赛显示
    fixedMatchStatus?: number; // //比赛状态   1 //开赛后可以进入   //0,比賽未開始,1比賽進行中,2,比賽結束
    gameid?: number;//游戏id
    gamename?: string;//游戏名称
    gamesort?: number;
    iconweight?: string;//比赛icon权重，从小到大优先级
    id?: number;////比赛ID
    isRecommend?: number;
    isfhmatch?: number;////是否复活赛
    listSort?: number;//列表排序ID。从1开始，0或空最后
    loopendtime?: string;//比赛循环截至时间(一天多场)
    loopinterval?: string;
    loopintervaltime?: number;////比赛循环间隔(单位为分钟)
    looptype?: number;////比赛循环周期 1:单场 2:多场
    matchentrycode?: string;////比赛验证码
    matchentryinfo?: string;//比赛验证码获取方式
    matchpartitions?: number;//分场
    matchproperty?: number; //福利赛标识：0?:日赛 1?:周赛 2?:月赛 3?:年赛 4?:时赛
    matchtags?: string;//-比赛标签(用于筛选)
    mclabel?: any[]; // 假设数组元素类型为 any，具体类型根据实际情况确定
    micon?: string;//比赛icon
    mlevelicon?: string;
    mname?: string;//比赛名称
    moneylimit?: any[]; // 比赛场限制
    normalstyle?: number;
    onBackSignFeeFlag?: number;
    recommendmatchcfgid?: number;//比赛场推荐
    recommendstyle?: number;
    remainShowTime?: null;
    requestnum?: number;//最低开赛人数
    rewardDescribe?: string;////比赛奖励描述
    rewardUrl?: string;////比赛奖励图
    sname?: string;//比赛简称
    sponsorId?: number;
    sponsorPos?: number;
    status?: EMatchStatus;////是否报名 1为报名 0为未报名
    stime?: number;//开始时间
    threshold?: number;//报名门槛 0为不设置
    thresholdType?: number;//报名门槛类型 0：金币（银币） 1：金条
    type?: number;//比赛类型（0-快速赛，1-vip专属赛，2-限时赛，3-定时赛）
    isFresh?:boolean; //是否刷新 客戶端自用
    fixedMatchEndTime?:number;//实际结束时间
}

export interface IRankDetailItem {
    name: string;// 玩家昵称
    score: number;// 玩家分数
    rank: number;//玩家排名
    canOnlooker: boolean;//是否可以围观
    userId: number;//玩家id
    isPromotion: number;//是否晉級
    playcount: number;//玩家局数
    promotionTime: number,//晉级时间
    lose: number,//玩家输局数
    win: number,//玩家赢局数
    userStatus: number,//0 等待中
}

export interface IRankDetail {
    myRankDetail: IRankDetailItem | null;
    canOnlookerCount: number;
    rankDetail: IRankDetailItem[];
    rankCount: number;
    totalNum: number;
}

export interface IHeadList {
    avatar_m: string,
    uid: number,
    sex: number,
}

interface Iaward {
    replaceAwardsList: {
        icon: string;       // 替换奖项的图标
        type: number;       // 奖项类型
        key: number;        // 奖项的键
        desc: string;       // 奖项描述
    };
    max: number;         // 奖项的最大数量
    desc: string;         // 奖项描述
    min: number;         // 奖项的最小数量
    sort: number;        // 奖项排序
    awardsList: [        // 具体的奖项列表
        {
            num: number;     // 奖项数量
            type: string;    // 奖项类型
            icon: string;    // 奖项图标
            desc: string;    // 奖项描述
        }
    ];
    rankcfg2: string;    // 排名配置2，具体含义不明
    rankcfg: string;     // 排名配置，具体含义不明
    rank: string;        // 排名，如"第1名"
}



export interface IMatchDetail {
    // 比赛分组列表，
    stagegrouplist: string;

    // 商品映射，
    goodsmap: string;

    // 允许的等待时间，以某种单位表示，具体单位需要根据业务逻辑确定
    allowwaittime: string;

    // 是否开启作弊举报功能，0表示关闭，非0值表示开启
    opencheatreport: number;

    // 奖项数量
    awardcount: number;

    // 比赛ID
    matchiId: number;

    // 奖项图片的URL地址
    poolAwardImg: string;

    // 赞助商位置，
    SponsorPos: number;

    // 图标映射，键为数字，值为图标的URL地址
    icon: [string];

    // 第一阶段的名称，例如“初赛”
    stage1name: string;

    // 比赛进程信息，包含总状态数、阶段名称、局数、轮数等
    processInfo: {
        stateTotal: number;    // 状态总数
        stagename: string;     // 阶段名称
        inning: number;        // 局数
        round: number;         // 轮数
        roundTotal: number;    // 总轮数
        inningTotal: number;   // 总局数
    };

    // 第一阶段的标志，
    stage1flag: number;

    // 是否显示旁观者，1表示显示，0表示不显示
    showOnLooker: number;

    // 奖项列表，键为数字，每个奖项包含多个属性，如最大数量、描述、奖项列表等
    award: [
        Iaward
    ];

    // 赞助商ID
    SponsorId: number;

    // 奖项映射，键为奖项类型和数量的组合，值为奖项描述
    awardsmap: {
        [key: string]: string;
    };

    // 报名费来源，
    EntryfeeSources: string;

    // 描述信息，包含赛事和领奖的基本规则等
    desc: string;

    // 主要奖项提示，
    mainAwardTips: string;

    // 预计持续时间，单位不明，需要根据业务逻辑确定
    estimateduration: number;

    // 桌子信息，
    tableinfo: string;

    // 奖池总金额
    poolTotal: number;

    // 开赛前聊天的等待时间，单位为秒
    chatBeforeOpenSec: number;

    // Facebook URL映射，可能包含分享或跳转的URL
    fbUrl: {
        url: string;
    };

    // 是否是华为平台，0表示不是，1表示是
    IsHw: number;

    // 是否显示二维码，0表示不显示，1表示显示
    showQrCode: number;
}

export enum EMatchState {
    hasNotStarted = 0,	//--比赛未开始
    processing = 1,	//-比赛进行中
    finish = 2,	//--比赛已经结束
}


export const kTextChatTipsReport = "[置頂]可以通過點擊牌友昵稱+好友或舉報不文明行為";
export const kTextChatTipsSilent = "[置頂]請文明發言，多次被舉報將會被永久禁言"

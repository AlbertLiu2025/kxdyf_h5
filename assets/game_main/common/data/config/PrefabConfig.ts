export enum PrefabId {
    TEST,
    LOGIN_MAIN,
    LOGIN_PHONE_EMAIL,
    REGISTER,
    FORGETWIN,
    REGISTER_SUCCESS,
    ADD_APP_TO_DESK,
    FIND_PASSWORD,
    LOGIN_GAME_SERVICE,
    TEXAS_BUY_IN,
    // CARD_TYPE_POP,
    // XCRASH_DETAIL_POP,
    // XCRASH_KEYBOARD_POP,
    // XCRASH_RULE_POP,
    TEXAS_PROFIT,
    TEXAS_ALL_PROFIT,
    TOAST,
    ALERT,
    LOADING,
    LOADINGErr,
    CHAT_POP,
    HEAD_ICON,
    SHOP_POP,
    PAYMENT_BY_CARD,
    PAYMENT_HISTORY,
    PAYMENT_RESULT,
    PAYMENT_WITH_BANK,
    PAYMENT_THIRD_TIPS,


    TEXAS_HISTORY_SUMMARY,
    TEXAS_HISTORY_DETAIL,

    PROFILE_IN_HALL, // 个人信息弹框
    PROFILE_IN_GAME, // 个人信息弹框
    MATCH_TYPE_LIST,
    MATCH_REWARD_RANK,//比赛场主界面
    MATCH_REPORT,//赛报
    MATCH_DETAIL,
    MATCH_OVER_RANK,
    MATCH_REVIVE,
    MATCH_GAME_RECORD_LIST,
    MATCH_JOIN_WAITING,
    MATCH_INFO_PANNEL,
    MATCH_ROOM_CHAT,
    MY_USER_WIN,
    MY_MATCH_WIN,
    MY_RECORDED_DETAIL_WIN,
    MATCH_PROCESS_INFO,

    MATCH_PROMOTE_WAITING, //晋级等待页面
}


export let PrefabPath = {
    [PrefabId.TEST]: "PopupTest",
    [PrefabId.LOGIN_MAIN]: "prefab/login/loginMain",
    [PrefabId.LOGIN_PHONE_EMAIL]: "prefab/login/loginWin",
    [PrefabId.REGISTER]: "prefab/login/registerWin",
    [PrefabId.FORGETWIN]: "prefab/login/forgetWin",
    [PrefabId.REGISTER_SUCCESS]: "prefab/login/RegisterSuccessPop",
    [PrefabId.ADD_APP_TO_DESK]: "prefab/login/AddAppToDeskPop",
    [PrefabId.FIND_PASSWORD]: "prefab/login/ChangePasswordPop",
    [PrefabId.LOGIN_GAME_SERVICE]: "prefab/login/GameSevicePop",
    [PrefabId.TEXAS_BUY_IN]: "BuyInView",
    // [PrefabId.CARD_TYPE_POP]: "CardTypePop",
    // [PrefabId.XCRASH_DETAIL_POP]: "XCrashDetail",
    // [PrefabId.XCRASH_KEYBOARD_POP]: "KeyboardView",
    // [PrefabId.XCRASH_RULE_POP]: "XCrashRule",
    [PrefabId.TEXAS_PROFIT]: "ProfitPop",
    [PrefabId.TEXAS_ALL_PROFIT]: "AllProfitPop",
    [PrefabId.CHAT_POP]: "prefab/chat/ChatPop",
    [PrefabId.TOAST]: "prefab/commonRes/ToastView",
    [PrefabId.ALERT]: "prefab/commonRes/AlertDialog",
    [PrefabId.LOADING]: "prefab/commonRes/Loading",
    [PrefabId.LOADINGErr]: "loading/LoadingErr",//没用到
    [PrefabId.HEAD_ICON]: "prefab/accountTop/headIcon",
    [PrefabId.SHOP_POP]: "prefab/shop/ShopPop",
    [PrefabId.PAYMENT_BY_CARD]: "prefab/shop/PaymentByCardPop",
    [PrefabId.PAYMENT_HISTORY]: "prefab/shop/PayHistoryPop",
    [PrefabId.PAYMENT_RESULT]: "prefab/shop/PayResultPop",
    [PrefabId.PAYMENT_WITH_BANK]: "prefab/shop/PayBankPop",
    [PrefabId.PAYMENT_THIRD_TIPS]: "prefab/shop/ThirdPayTipsPop",

    [PrefabId.TEXAS_HISTORY_SUMMARY]: "history/prefabs/HistoryRoundView",
    [PrefabId.TEXAS_HISTORY_DETAIL]: "history/prefabs/HistoryDetailView",

    [PrefabId.PROFILE_IN_HALL]: "prefab/hall/ProfileViewInHallH5",
    [PrefabId.PROFILE_IN_GAME]: "prefab/hall/ProfileViewInGameH5",
    [PrefabId.MATCH_TYPE_LIST]: "prefab/match/matchTypeList",
    [PrefabId.MATCH_REWARD_RANK]: "prefab/match/hall/match_reward_rank",
    [PrefabId.MATCH_REPORT]: "prefab/match/hall/match_report",
    [PrefabId.MATCH_DETAIL]: "prefab/match/hall/match_detail",
    [PrefabId.MATCH_OVER_RANK]: "prefab/match/matchOverRank",
    [PrefabId.MATCH_REVIVE]: "prefab/match/matchRvivePop",
    [PrefabId.MATCH_GAME_RECORD_LIST]: "prefab/match/matchGameRecordList",
    [PrefabId.MATCH_JOIN_WAITING]: "prefab/match/matchJoinWaitingNew",
    [PrefabId.MATCH_INFO_PANNEL]: "prefab/match/matchInfoPannel",
    [PrefabId.MATCH_ROOM_CHAT]: "prefab/chat/roomChat",   
    
    
    [PrefabId.MY_USER_WIN]: "prefab/match/hall/userWin",
    [PrefabId.MY_MATCH_WIN]: "prefab/match/hall/myMatchWin",
    [PrefabId.MY_RECORDED_DETAIL_WIN]: "prefab/match/hall/recordDetail",
    [PrefabId.MATCH_PROCESS_INFO]: "prefab/match/matchProcessInfo",
    
    [PrefabId.MATCH_PROMOTE_WAITING]: "prefab/match/matchPromoteWaiting",
}
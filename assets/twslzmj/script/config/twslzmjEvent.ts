export enum twslzmjEvent {
    TIMERCLOCK_USER_CID = 1000,//通知现在操作的人是谁
    LOGIN_ROOM_SUS,//登录成功
    USER_READY,//玩家准备
    USER_JOIN,//玩家加入
    USER_LOGOUT,//玩家退出
    DEAL_CARD,//发牌
    OUT_CARD,//出牌
    OUT_CARD_INFO,//出牌动画需要的信息
    OUT_ROOM_SUS,//退出房间成功
    OPERATION,//用户操作
    GRAP_CARD,//摸牌
    TOUCH_GLOBAL,//全局点击事件
    TOUCH_HAND_CARD,//点击手牌
    OUT_CARD_MASK_SHOW,//取消点击
    OUT_CARD_MASK_CANCEL,//取消点击
    GAME_OVER,//游戏结束
    PLYAER_AI,//广播用户托管
    GAME_START,//游戏开始
    BANKERACTION,//庄家开始行动
    JIANGMA_LIMIT,//奖马
    JIANGMA_CARDS,//奖马
    SHOW_TING_LAYER,//展示听牌界面
    CLOSE_TING_LAYER,//关闭
    PIAO_GANG,//飘杠
    SHOW_HEAD_ZHUANG,//显示庄家
    RECONNECT,//重连
    UPDATE_USER_MONEY,//更新银币
    MATCH_UPDATE_USER_SCORE,//更新积分

    SHOW_HAND_CARD_MASK,
    CENCEL_HAND_CARD_MASK,
}
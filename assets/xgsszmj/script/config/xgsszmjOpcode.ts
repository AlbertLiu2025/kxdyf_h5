export enum ExgsszmjOPCODE{
    OPE_ERROR                  = 0      ,//非法操作
    OPE_PASS                   = 1      ,//过
    OPE_CANCEL                 = 2      ,//取消
    OPE_CANCEL_TING            = 3      ,//撤听

    OPE_RIGHT_CHI              = 1001			,//右吃
    OPE_MIDDLE_CHI             = 1002			,//中吃
    OPE_LEFT_CHI               = 1003			,//左吃

    OPE_PENG                   = 2001			,//碰
    OPE_QIANG_PENG             = 2002           ,//抢碰

    OPE_GANG                   = 3001			,//碰杠
    OPE_HUA_GANG               = 3002			,//花杠
    OPE_AN_GANG                = 3003			,//暗杠
    OPE_BU_GANG                = 3004			,//补杠
    OPE_QIANG_GANG             = 3005           ,//抢杠
    OPE_DIAO                   = 3006           ,//调

    OPE_HU                     = 4001			,//胡
    OPE_GANG_HU                = 4002			,//抢杠胡
    OPE_HUA_HU                 = 4003			,//八花胡
    OPE_ZI_MO                  = 4004			,//自摸
    OPE_TANZI_HU               = 4005 		,//塘子胡
    OPE_SHA_BAO                = 4006			,//杀报

    OPE_OUT_HU_QI_FENG         = 4021      ,//七风
    OPE_OUT_HU_SHI_FENG        = 4022      ,//十风

    OPE_DUI_BAO                = 4010       ,//对宝
    OPE_MO_BAO                 = 4011       ,//摸宝
    OPE_KAN_DUI_BAO            = 4012       ,//坎对宝

    OPE_TRY_TING               = 5001			,//听牌(用户点击听，准备听牌)
    OPE_TRY_JIA_TING           = 5002			,//夹听牌(用户点击听，准备听牌)
    OPE_TRY_MING_LOU           = 5003			,//名楼(用户点击名楼，准备听牌)

    OPE_DI_TING                = 5004       ,//地听
    OPE_RIGHT_CHI_TING         = 5005       ,//右吃听
    OPE_MIDDLE_CHI_TING        = 5006       ,//中吃听
    OPE_LEFT_CHI_TING          = 5007       ,//左吃听
    OPE_PENG_TING              = 5008       ,//碰听
    OPE_FENG_CARD              = 5010       ,//封牌
    OPE_TING_AUTO_ZIMO         = 5011    ,//听牌自动摸打

    OPE_XFG_3X                 = 6001     ,//中发白旋风杠
    OPE_XFG_4X                 = 6002     ,//东南西北旋风杠

    OPE_COUNT3_PENG_GANG       = 6003     ,//三张牌成碰杠
    OPE_COUNT3_AN_GANG         = 6004     ,//三张牌成暗杠
    OPE_COUNT1_GANG            = 6005     ,//一张牌成杠，例如打出花牌算一个杠

    OPE_COL_1_GANG             = 7001       ,//1蛋
    OPE_COL_9_GANG             = 7002       ,//9蛋
    OPE_ROW_3_GANG             = 7003       ,//风杠
    OPE_ROW_4_GANG             = 7004       ,//喜杠
    OPE_XXX_GANG               = 7005       ,//特殊杠

}


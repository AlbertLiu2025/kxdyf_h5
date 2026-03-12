import { math } from "cc";


export enum EDESK_DIRECT{
    SELF = 0,
    RIGHT,
    TOP,
    LEFT,
}

export enum ECARD_DIRECT{
    UP = 0,
    DWON,
}

export interface IOUTCARDINFO{
    cid:number,
    value:number,
    worldPos:math.Vec3
}

//// 对应服务器的时间id
export enum ETIMEOUT_TYPE{
    WAITING_BANKER_GRAB = 0,
    WAITING_USER_OUT_CARD = 1,
    WAITING_TRUST_OUT_CARD = 2,
    WAITING_ROBOT_OUT_CARD = 3,
    WAITING_USER_OPERATION = 4,
    WAITING_TRUST_OPERATION = 5,
    WAITING_ROBOT_OPERATION = 6,
    WAITING_AUTO_OUT_CARD = 7,
    WAITING_PAO_QIAN = 8,
    WAITING_SELECT_CARD_AFTER_GANG = 9,
    //定缺
    WAITING_DING_QUE = 11,
    WAITING_BREAK_UP = 12,
}


export let audioCfg = {
    bgm:"audio_game_back",
    effct:{
        audio_button_click:"audio_button_click",//按钮点击声音
        audio_gamestart:"audio_gamestart",//开始游戏
    },

    //路径   是否分性别  是否是音乐文件
    getAudioPath:( name:string , sexType:number = 0 , isMusic:boolean = false ):string =>{
        let path = "xgsszmj@res/mp3/"
        if(isMusic){
            path += "music/"
        }else{
            path += "effects/"
            if(sexType == 0){
                path += "mahjong/"
            }else if(sexType==1){
                path += "man/"
            }else{
                path += "woman/"
            }
        }
        path += name + ".mp3";
        return path;
    }
} 

export enum fanType{
    ZERO = 1,   		//鸡胡
	PING_HU = 2, 		//平胡
	HUA_YAO = 3, 	    //花幺
    ZI_MO = 4,          //自摸
	QIANG_GANG = 5,	    //抢杠
	GANG_SHANG_KAI_HUA = 6,	//杠上開花
	HAI_DI_LAO_YUE = 7,	//海底捞月
	MEN_QIAN_QING = 8,	//门前清
	WU_HUA = 9,		    //无花
	FAN_PAI = 10,	    //番牌
	FENG_PAI = 11,	    //风牌
	ZHENG_HUA = 12,		//正花
	YI_TAI_HUA = 13,	//一台花
    QI_ZHI_HUA = 14,    //七支花
    DUI_DUI_HU = 15,    //对对胡
    HUN_YI_SE = 16,     //混一色
    XIAO_SAN_YUAN = 17, //小三元 5
    QING_YI_SE = 18,    //清一色 7
    DA_SAN_YUAN = 19,   //大三元 8
    XIAO_SI_XI = 20,    //小四喜
    DA_SI_XI = 21,      //大四喜
    SHI_BA_LUO_HAN = 22,//十八罗汉
    QING_YAO_JIU = 23,  //清幺九
    ZI_YI_SE = 24,      //字一色
    KAN_KAN_HU = 25,    //坎坎胡
    JIU_ZI_LIAN_HUAN = 26, //九子连环
    GANG_SHANG_GANG_ZI_MO = 27, //杠上杠自摸
    TIAN_HU = 28,       //天胡
    DI_HU = 29,         //地胡
    DA_HUA_HU = 30,     //大花胡
    SHI_SAN_YAO = 31,   //十三幺
}

export let fanTypeConfig = {
    [fanType.ZERO] : {
        name : "雞糊",
    },
    [fanType.HUA_YAO] : {
        name : "花幺",
    },
    [fanType.ZI_MO] : {
        name : "自摸",
    },
    [fanType.PING_HU] : {
        name : "平糊",
    },
    [fanType.QIANG_GANG] : {
        name : "搶槓",
    },
    [fanType.GANG_SHANG_KAI_HUA] : {
        name : "槓上自摸",
    },
    [fanType.HAI_DI_LAO_YUE] : {
        name : "海底撈月",
    },
    [fanType.MEN_QIAN_QING] : {
        name : "門前清",
    }, 
    [fanType.WU_HUA] : {
        name : "無花",
    },
    [fanType.FAN_PAI] : {
        name : "番牌",
    },
    [fanType.FENG_PAI] : {
        name : "風牌",
    },
    [fanType.ZHENG_HUA] : {
        name : "正花",
    }, 
    [fanType.YI_TAI_HUA] : {
        name : "一臺花",
    },
    [fanType.QI_ZHI_HUA] : {
        name : "七隻花",
    },
    [fanType.DUI_DUI_HU] : {
        name : "對對糊",
    },
    [fanType.HUN_YI_SE] : {
        name : "混一色",
    },
    [fanType.XIAO_SAN_YUAN] : {
        name : "小三元",
    },
    [fanType.QING_YI_SE] : {
        name : "清一色",
    },
    [fanType.DA_SAN_YUAN] : {
        name : "大三元",
    },
    [fanType.XIAO_SI_XI] : {
        name : "小四喜",
    },
    [fanType.DA_SI_XI] : {
        name : "大四喜",
    },
    [fanType.SHI_BA_LUO_HAN] : {
        name : "十八羅漢",
    },
    [fanType.QING_YAO_JIU] : {
        name : "清幺九",
    },
    [fanType.ZI_YI_SE] : {
        name : "字一色",
    },
    [fanType.KAN_KAN_HU] : {
        name : "坎坎糊",
    },
    [fanType.JIU_ZI_LIAN_HUAN] : {
        name : "九子連環",
    },
    [fanType.GANG_SHANG_GANG_ZI_MO] : {
        name : "槓上槓自摸",
    },
    [fanType.TIAN_HU] : {
        name : "天糊",
    },
    [fanType.DI_HU] : {
        name : "地糊",
    },
    [fanType.DA_HUA_HU] : {
        name : "大花糊",
    },
    [fanType.SHI_SAN_YAO] : {
        name : "十三幺",
    },
}

export interface ICHATTEXT{
    uid:number,
    msg:string,
    index:number,
}


export interface ICHATEMOJ{
    uid:number,
    faceValue:number,
    vipType:number,
}
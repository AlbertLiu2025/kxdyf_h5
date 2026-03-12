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

//-- 对应服务器的时间id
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
        let path = "xgpghmj@res/mp3/"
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
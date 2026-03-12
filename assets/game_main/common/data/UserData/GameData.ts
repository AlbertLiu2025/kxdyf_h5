
// import {loginType, uType, eRegType, eRegisterErr, eKickoutErr, eLoginFailErr, eVerifyCodeType, eLoginState, eLoginError, eServerError, eBindingGuideType, loginTypeStr} from "modules/login/data/LoginConstants";
import { DataInterfaceBase } from "common/base/DataInterfaceBase";
import { kLoginDataInterface } from "modules/login/data/LoginDataInterface";
import { kSocketManager } from "framework/net/socket/SocketManager";
import { PhpSocketCmd } from "framework/net/socket/PhpSocketCmd";
import { _decorator, Component, Node } from 'cc';
import { ILoginSuccessInfo } from "common/config/AppConst";
const { ccclass, property } = _decorator;

//用户数据：用户登录成功后获取到的信息，不要添加任务临时数据到这里面！！！
export class GameData {

    constructor(){}

    private hallLoginInfo:ILoginSuccessInfo = null

    setHallLoginInfo(info:ILoginSuccessInfo){
        this.hallLoginInfo = info;
    }

    getHallLoginInfo(){
        return this.hallLoginInfo;
    }
}

export const kGameData = new GameData()
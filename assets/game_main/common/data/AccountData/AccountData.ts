import { log } from "cc";
import { sys } from "cc";
import { GameType } from "common/consts/ServerConst";
import { LogicEvent } from "common/event/LogicEvent";
import { HttpData } from "common/net/Http/HttpData";
import { EventDispatcher } from "framework/event/EventDispatcher";
import { Utils } from "framework/utils/Utils";

class AccountData {
    public uid:number = 0;
    public tid:number = 0;
    public inGame:GameType = 0;
    public mtkey:string = "";
    public nick:string = "";
    public gender:number = 0;// 性别(0:男 1:女 2:保密)
    public icon:string = "";
    private m_money:number = 0;
    public sid:any = 0;
    public siteMid:string = "";
    public isGuest = true ;
    public reCAPTCHA_pass = false;
    public isBoyaaIp = false;
    traceData: any;

    public normalList = {}

    public get money(){
        return this.m_money; 
    }

    public set money(value:number){
        if (this.m_money == value) return;
        this.m_money = value;
        EventDispatcher.dispatch(LogicEvent.USER_MONEY_UPDATE)
    }

    parseLoginData(data) {
        let mid = Number(data.mid)
        this.mtkey = data.mtkey
        this.uid = mid
        this.nick = data.mnick
        let iconPath = sys.localStorage.getItem(mid+'icon','resources@default_guest')
        this.icon = Utils.string_isEmpty(data.micon)?iconPath:data.micon
        this.siteMid = data.sitemid
        this.sid = data.sid
        this.gender = data.mgender == null ? 0 : data.mgender;
        this.money = Number(data.mmoney)
        this.isGuest = false
        
        this.mtkey = data.mtkey;
        this.uid = mid;
        this.tid = data.tid
        this.inGame = data.gameId

        // TrumpetServerManager.getInstance().setServerInfo(data.config.cservers[0],data.config.cservers[1])
        HttpData.authorization = data.jwt;
        HttpData.mtkey = data.mtkey;
        HttpData.mid = mid
        if (!Utils.string_isEmpty(data.cdn)) {
            HttpData.cdn = data.cdn
        }
        sys.localStorage.setItem("authorization",HttpData.authorization)
    }


    parseGuestLoginData(data) {
        let mid = Number(data.mid)
        this.mtkey = data.mtkey
        this.uid = Number(mid)
        this.isGuest = true

        this.mtkey = data.mtkey
        this.uid = Number(mid)
        
        //HttpData.authorization = data.jwt
        HttpData.mtkey = data.mtkey
        HttpData.mid = mid
        if (!Utils.string_isEmpty(data.cdn)) {
            HttpData.cdn = data.cdn
        }
    }

    parseBoyaaLimitedData(data) {
        this.isBoyaaIp = data.isBoyaa == 1
    }

    parseSystemInitData(data) {
        console.log("parseSystemInitData", data)
        this.tid = data?.aUser.tid
        this.inGame = data?.aUser.ttype
    }

    parseUserInfo(data) {
        console.log("parseUserInfo", data)
        this.tid = Number(data?.tid)
        this.inGame = data?.inGame
    }
}

export const gAccountData = new AccountData()
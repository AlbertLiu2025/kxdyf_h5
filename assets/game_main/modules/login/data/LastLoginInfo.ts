import { DictData } from "common/base/DictData";
import { Encrypt } from "framework/utils/Encrypto";
import { LocalStorage } from "framework/localStorage/LocalStorage";
import {loginType, uType, eRegType, eRegisterErr, eKickoutErr, eLoginFailErr, eVerifyCodeType, eLoginState, eLoginError, eServerError, eBindingGuideType, loginTypeStr} from "./LoginConstants";

export class LastLoginInfo extends DictData{
    m_recordInfo = {};
    m_hasUpgrade:boolean = false;
    m_hasLoginGuest:boolean = false;
    constructor(){
        super();
    }

    initData(){
        this.m_recordInfo = {};
        this.m_hasUpgrade = false;
        this.m_hasLoginGuest = false;
    }

    loadDictData (){
        let data = this.loadData("lastLoginInfo");
        data = data || "{}";
        this.m_hasUpgrade = Boolean(this.loadData("hasUpgrade", false));
        this.m_hasLoginGuest = Boolean(this.loadData("hasLoginGuest", false));
        // console.log("----lastLoginInfo----:", data);
        let info = Encrypt.JsonDecode(data);
        if (info){ 
            this.analysisData(info);
        } 
    }

    saveDictData (){
        let info = Encrypt.JsonEncode(this.m_recordInfo)
        this.saveData("lastLoginInfo",info);
        this.saveData("hasUpgrade",this.m_hasUpgrade);
        this.saveData("hasLoginGuest",this.m_hasLoginGuest);
    }

    getLocalDictName (){
        return "accountHistory";
    }

    updateMemData (data){
        if (!data) { 
            return;
        }
    
        this.m_recordInfo = [];
        this.analysisData(data);
    }

    analysisData (data){
        // data = table.verify(data);

        data['uType'] = Number(data.uType) || -1;
        data['mid'] = Number(data.mid) || 0;
        data['byacc'] = data.byacc || "";
        data['email'] = data.email || "";
        data['nick'] = data.nick || "";
        data['sex'] = Number(data.sex) || 0;
        data['token'] = data.token || "";
        data['bid'] = data.bid || "";
        data['phoneNum'] = data.phoneNum || "";
        data['imsi'] = data.imsi || "";
        data['loginType'] = data.loginType || 4;
        data['cid'] = Number(data.cid) || data.mid;
        data['openId'] = data.openId || "";
        data['phone'] = data.phone || "";
        data['zone'] = data.zone || "";
        
        this.m_recordInfo = data;

        if (! this.m_hasUpgrade) {
            this.m_hasUpgrade = data.uType !== uType.Guest && data.uType !== -1;
        }

        if (! this.m_hasLoginGuest) {
            this.m_hasLoginGuest = data.uType == uType.Guest && data.uType !== -1;
        }

        // console.log("analysisData", this.m_recordInfo);
    }

    getLastLoginInfo(){
        this.loadDictData();
        if (this.m_recordInfo) {
            return this.m_recordInfo;
        }
    }

    hasUpgrade(){
        return this.m_hasUpgrade;
    }

    hasLoginGuest(){
        return this.m_hasLoginGuest;
    }

    clearLastLoginInfo(){
        let hasUpgrade = this.m_hasUpgrade;
        let hasLoginGuest = this.m_hasLoginGuest;
        this.initData();
        this.m_hasUpgrade = hasUpgrade;
        this.m_hasLoginGuest = hasLoginGuest;
        this.saveDictData();
    }
}

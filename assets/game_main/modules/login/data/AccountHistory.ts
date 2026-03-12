import { DictData } from "common/base/DictData";
import { Encrypt } from "framework/utils/Encrypto";
import { LocalStorage } from "framework/localStorage/LocalStorage";

export class AccountHistory extends DictData{
    m_accountList = [];
    constructor(){
        super();
    }

    initData(){
        this.m_accountList = [];
    }

    loadDictData (){
        let data = this.loadData("accountList");
        let info = Encrypt.JsonDecode(data);
        if (info){ 
            this.m_accountList = info;
        } 
    }

    saveDictData (){
        let accountListString = Encrypt.JsonEncode(this.m_accountList)
        this.saveData("accountList",accountListString);
    }

    getLocalDictName (){
        return "accountHistory";
    }

    getAccount (){
        this.loadDictData();
        return this.m_accountList;
    }

    updateMemData (data){
        if (!data){ 
            return;
        } 

        this.m_accountList = [];
        for (let k in data) { 
            let v = data[k];
            if (v) { 
                v.loginAccount = v.loginAccount || "";
                v.loginPsd = v.loginPsd;
                v.bid = v.bid;
                v.access_token = v.access_token;
                v.email = v.email;
                v.phone = v.phone;
                v.zone = v.zone;

                if (v.loginAccount !== "") { 
                    this.m_accountList.push(v);
                } 
            } 
        } 
    }
}

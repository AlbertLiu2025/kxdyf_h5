/**
 * 
 * @FileName: DomainMrg.ts
 * @ClassName: DomainMrg
 * @Author: xuye180
 * @CreateDate: Thu Sep 12 2024 18:41:54 GMT+0800 (中国标准时间)
 * @FilePath: <%URL%>
 * @Description: 
 * 
 */

import { sys } from "cc";

interface IDomain {
    webSocketAddr: string,
    ip: string,
    port: number,
}

enum EAppEnvironment{
    TEST,
    READY_ONLINE,
    ONLINE,
}

type TDomainMap = {
    [key in EAppEnvironment]: IDomain;
};

export class DomainMrg {
    private m_domainMap: TDomainMap;

    constructor() {
        this.init();
    }

    init() {
        this.m_domainMap = {
            [EAppEnvironment.TEST]: {
                webSocketAddr: "wss://kxdh5proxy.boyaa.com:443",
                ip: "192.168.204.13",
                port: 14000,
            },
            [EAppEnvironment.ONLINE]: {
                webSocketAddr: "wss://kxdh5.boyaagame.com:4200",
                ip: "192.168.170.57",
                port: 21111,
            },
            [EAppEnvironment.READY_ONLINE]: {
                webSocketAddr: "wss://kxdh5.boyaagame.com:4200",
                ip: "192.168.170.57",
                port: 21111,
            },
        }

        let data = this.getDomainObj();
        if(Object.keys(data).length == 0){
            this.setDomainObj(this.m_domainMap);
        }
    }


    getDomainByEnv(env: EAppEnvironment): IDomain {
        let domainObj = this.getDomainObj();
        return domainObj[env];
    }

    setDomainObj(data: TDomainMap) {
        sys.localStorage.setItem("domainData", JSON.stringify(data));
    }


    getDomainObj(): TDomainMap {
        let dmData = sys.localStorage.getItem("domainData");
        let data = JSON.parse(dmData || "{}");
        return data;
    }
}



export const kDomainMrg = new DomainMrg();

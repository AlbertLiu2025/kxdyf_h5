
// import {loginType, uType, eRegType, eRegisterErr, eKickoutErr, eLoginFailErr, eVerifyCodeType, eLoginState, eLoginError, eServerError, eBindingGuideType, loginTypeStr} from "modules/login/data/LoginConstants";
import { DataInterfaceBase } from "common/base/DataInterfaceBase";
import { kLoginDataInterface } from "modules/login/data/LoginDataInterface";
import { kSocketManager } from "framework/net/socket/SocketManager";
import { PhpSocketCmd } from "framework/net/socket/PhpSocketCmd";
import { _decorator, Component, Node } from 'cc';
import { IPropItem, kPropConfig } from "../config/PropConfig";
import { Sprite } from "cc";
import { IPropInfo } from "../../../../twslzmj/script/config/twslzmjProtoInterface";
import { Utils } from "framework/utils/Utils";
const { ccclass, property } = _decorator;

//用户数据：用户登录成功后获取到的信息，不要添加任务临时数据到这里面！！！
export class UserInfoData extends DataInterfaceBase {

    private static m_instance: UserInfoData;
    // m_loginDataInterface:LoginDataInterface;
    // m_socketManager:SocketManager;
    m_isNotify: boolean = true;
    m_info = {};
    m_systemIconList = {};
    m_systemIconAreas = {};
    m_systemIconHistoryList = {};
    m_other = {};// 个人认证模版数据
    m_flags = {};// 个人认证说明模版
    m_certifyList = {};// 认证信息列表
    m_attestType: number = 0;// 自己的认证模式
    m_interstitialFlag: boolean = false;
    m_kefuGid: string = "";//客服gid
    m_kefuSid: number = 0;//客服sid
    m_vipLevel: number = 0;//VIP等级
    m_godParadeFalg: number = 0;//神明绕境?
    m_richRank: number = 0;//富豪榜排名
    m_lastRichRank: number = -1;//上次富豪榜排名
    m_serviceExtend: number = 0;//客服扩展参数
    m_agentCode: number = 0; //代理商
    m_chipMoney: number = 0;//游戏中筹码银币
    m_isSVIP: boolean = false;//是否超级VIP
    m_highestScore: number = 0;//历史最高分
    m_tmpServerPushFlag: boolean = false;//是否服务器主动推送更新
    m_changeAvatarStatus: number = 0;
    m_propsInfo = {}; //道具信息
    m_propSpriteList = [];

    propTypeMap = {
        TYPE_VIP: 1,    // vip
        TYPE_VIP_HEAD: 2,    // 专属头像
        TYPE_VIP_KICK: 3,    // 踢人
        TYPE_VIP_MAGU: 4,    // 马股提示
        TYPE_VIP_GAME: 5,    // 专属比赛
        TYPE_VIP_FACE: 6,    // 专属表情
        TYPE_VIP_DEG: 7,    // VIP破产
        TYPE_VIP_LOG: 8,    // 签到奖励
        TYPE_MATCHCARD_LOW: 9,    // 初级参赛券
        TYPE_BUQIANCARD: 10,   // 补签卡
        // 200~249为社交道具
        TYPE_ROSE: 200,	// 鲜花
        TYPE_EGG: 201,	// 鸡蛋
        TYPE_SHOES: 202,	// 拖鞋
        TYPE_BOMB: 203,	// 炸弹
        TYPE_SILVER: 150,  // 银元
        TYPE_ROOMCARD: 301,  // 房卡
        TYPE_GODPARADE_FRAME: 60,  // 神明绕境头像
        TYPE_BACKCARD_MONTH: 603,  // 银币月卡
        TYPE_BACKCARD_WEEK: 604,  // 银币周卡
        TYPE_FERTILIZE: 605,  // 化肥包
        TYPE_LOTTERY_TICKET: 653,  // 夺宝券

        // 新增互动表情
        TYPE_MONEY_MACHINE: 204,  // 点钞机
        TYPE_LIKE: 205,  // 赞
        TYPE_LIPSTICK: 206,  // 口红
        TYPE_SUN_GLASSES: 207,  // 墨镜
        TYPE_PAN: 208,  // 平底锅
        TYPE_BESOM: 209,  // 扫把
        TYPE_FIREWORKS: 210,  // 烟花
        TYPE_GLOW_STICK: 211,  // 荧光棒
    };

    eGoodsType = { //物品类型ID
        SILVER_COIN: { id: 0, name: "銀幣" },
        GOLD_BAR: { id: 1, name: "金條" },
        DIAMOND: { id: 2, name: "兌換券" },
        JIFEN: { id: 3, name: "積分" },
    };

    //用户身份
    eIdentity = {
        Normal: 0,     //普通用户
        Rmb: 1,        //付费用户
        Vip: 2,        //vip用户
        RmbAndVip: 3,  //既是付费用户又是vip用户
    };

    //0 - 保密，1 - 男 ,2 - 女
    eSex = {
        Secret: 0,
        Male: 1,
        Female: 2,
    }

    Delegate = {
        refreshUserInfoData: "onRefreshUserInfoData",//用户信息更新
        refreshUserProperty: "refreshUserProperty",//用户资产更新
        refreshUserIdentity: "refreshUserIdentity",//用户身份更新
        refreshUserPayPrivilege: "refreshUserPayPrivilege",//用户充值特权更新
        onGetGamePlayInfoCallBack: "onGetGamePlayInfoCallBack",  //获取用户游戏记录回调
        onUpdateUserNickCallback: "onUpdateUserNickCallback", //改名卡
        onUpdateUserVipInfo: "onUpdateUserVipInfo",   //vip时效信息
        onUpdateUserPropsInfo:'onUpdateUserPropsInfo', //道具信息更新
        onGetGoodsClassifyDetailInfoCallBack:'onGetGoodsClassifyDetailInfoCallBack', //获取商品分类详情回调
    };

    constructor() {
        super();
        this.m_info = {};
        this.m_isNotify = true;
        // this.m_cacheInfo = new(require("hall/userInfo/data/userCacheInfo"));
        // this.m_userGameRecordData = new(require("hall/userInfo/data/userGameRecordData"),this);
        // this.m_cityData = new(require("hall/userInfo/data/cityData"));
        this.m_systemIconList = {};
        this.m_systemIconAreas = {};
        this.m_systemIconHistoryList = {}
        this.m_other = {}; // 个人认证模版数据
        this.m_flags = {}; // 个人认证说明模版
        this.m_certifyList = {}; // 认证信息列表
        this.m_attestType = 0; // 自己的认证模式
        // this.m_loginDataInterface = LoginDataInterface.getInstance();
        // this.m_socketManager = SocketManager.getInstance();
    }

    setNotifyStatus(isNotify) {
        this.m_isNotify = isNotify;
    }

    getUserInfo() {
        return this.m_info;
    }

    cleanup() {
        this.m_info = {};

        // this.m_userGameRecordData.cleanup();
        // this.m_cacheInfo.cleanup();
        this.m_interstitialFlag = false;
    }

    setInterstitialFlag(flag) {
        this.m_interstitialFlag = (flag == true)
    }

    getInterstitialFlag() {
        return this.m_interstitialFlag;
    }

    setInfoByType(key, value) {
        this._set(key, value);
    }

    getInfoByType(key, defaultValue) {
        return this._get(key, defaultValue);
    }

    setUserInfo(infoMap) {
        if (typeof (infoMap) == "object") {
            for (let k in infoMap) {
                let v = infoMap[k];
                if (v) {
                    this._set(k, v);
                }
            }
        }
    }

    // 城市数据
    getCityData() {
        // return this.m_cityData.getCityData();
        return 0;
    }

    //客服SDK
    setkefuGid(kefuGid) {
        this.m_kefuGid = kefuGid;
    }

    getkefuGid() {
        return this.m_kefuGid;
    }

    setkefuSid(kefuSid) {
        this.m_kefuSid = kefuSid;
    }

    getkefuSid() {
        return this.m_kefuSid;
    }

    //vip等级
    setVipLevel(vipLevel) {
        console.log("setVipLevel", vipLevel)
        this.m_vipLevel = vipLevel;
    }

    getVipLevel() {
        return this.m_vipLevel || 0;
    }

    //神明绕境表示
    setGodParadeFlag(flag) {
        this.m_godParadeFalg = flag;
    }

    getGodParadeFlag() {
        return this.m_godParadeFalg || 0;
    }

    //設定富豪榜排名
    setRichRank(rank) {
        this.m_richRank = rank;
    }

    //獲取富豪榜排名
    getRichRank() {
        return this.m_richRank || -1;
    }

    //設定昨日富豪榜排名
    setLastRichRank(rank) {
        this.m_lastRichRank = rank;
    }

    //獲取昨日富豪榜排名
    getLastRichRank() {
        return this.m_lastRichRank || -1;
    }

    //客服拓展参数
    setServiceExtend(serviceExtend) {
        console.log("setServiceExt}", serviceExtend)
        this.m_serviceExtend = serviceExtend;
    }

    getServiceExtend() {
        return this.m_serviceExtend;
    }

    //////////////////////////////////////////////////////////////-
    //代理商id
    setAgentCode(agentCode) {
        this.m_agentCode = Number(agentCode);
    }
    getAgentCode() {
        return Number(this.m_agentCode);
    }

    //代理商电话号码
    setAgentPhone(phone) {
        this._set("m_agentPhone", String(phone))
    }

    getAgentPhone() {
        return this._get("m_agentPhone", "")
    }

    //int 用户ID(地区id 用于区分不同地区，一般逻辑参数之类的都使用这个id)
    setUserId(id) {
        this._set("userId", id);
    }

    setHallVersion(hallVersion) {
        this._set('hallVersion', hallVersion)
    }

    getUserId() {
        return this._get("userId", kLoginDataInterface.getLastMid() || 0);
    }

    //用户公共id(2.0.1添加的)，此id只是用于显示给用户看
    setUserCid(cid) {
        this._set("userCid", cid);
    }
    getUserCid() {
        return this._get("userCid", this.getUserId());
    }

    // 昵称
    setNickname(mnick) {
        if (mnick == "") {
            return;
        }
        this._set("nick", mnick);
    }

    getNickname() {
        return this._get("nick", "");
    }

    //昵称是否唯一
    setOnlyName(flag) {
        this._set("onlyname", flag);
    }

    getOnlyName() {
        return this._get("onlyname", 0);
    }

    setUserIP(ip) {
        this._set("userIP", ip);
    }

    getUserIP() {
        return this._get("userIP", 0);
    }

    //应用ID, !!!! //> 登录成功后php会刷新这个appid，如果代码需要用appid进行区分的话，需斟酌使用kAppId还是getAppId <-!!!
    setAppId(appid) {
        this._set("appid", appid);
    }

    getAppId() {
        let kAndroidAppId = 6603000;//香港 6603000 澳門 7403000 台灣 7503000 华为香港6603002 华为台湾7503002
        // kAndroidAppId = 44201000
        //ios平台appid
        let kIosAppId = 6601000;//香港 6601000 澳門 7401000 台灣 7501000
        return this._get("appid", kAndroidAppId);
    }

    setFriendDes(friend_des) {
        this._set("friend_des", friend_des);
    }

    getFriendDes() {
        return this._get("friend_des", "");
    }

    //int 性别：0 - 保密，1 - 男 ,2 - 女（默认显示男头像）
    setSex(sex) {
        sex = Number(sex);
        this._set("sex", sex);
    }
    getSex() {
        return this._get("sex", 0);
    }

    //默认为男
    getHeadBySex(sex, isBigHead) {
        if (isBigHead) {
            return Number(sex) == this.eSex.Female && "game_main/modules/login/res/img/pop/big_female_head.png" || "game_main/modules/login/res/img/pop/big_male_head.png";
        } else {
            return Number(sex) == this.eSex.Female && "game_main/modules/login/res/img/pop/female_head.png" || "game_main/modules/login/res/img/pop/male_head.png";
        }
    }

    getHallHeadBySex(sex) {
        return Number(sex) == this.eSex.Female && "game_main/modules/login/res/img/pop/big_female_head.png" || "game_main/modules/login/res/img/pop/big_male_head.png";
    }

    //默认为男
    getSexIconBySex(sex, isNewIcon) {
        // if isNewIcon {
        //     return tonumber(sex) == eSex.Female && "isolater/sex_girl2.png" || "isolater/sex_boy2.png";
        // else
        //     return tonumber(sex) == eSex.Female && "hall/common/sex_girl.png" || "hall/common/sex_boy.png";
        // }
        return Number(sex) == this.eSex.Female && "game_main/modules/login/res/img/pop/female.png" || "game_main/modules/login/res/img/pop/male.png";
    }

    //游戏中筹码银币
    setChipMoney(money) {
        this.m_chipMoney = money;
    }

    getChipMoney() {
        return this.m_chipMoney || 0;
    }

    //int 银币
    setMoney(money) {
        let lastMoney = this.getMoney();
        money = Number(money);
        // let id = RechargeDataInterface.getInstance().getPropertySilverCoinID();
        let id = 0;//银币为0
        this._set("money", money);
        this._notifyRefreshProperty(id, money, lastMoney);
        // if _DEBUG {
        //     console.log("setMoney",money,debug.traceback());
        // }
    }


    setSystemIconAreas(list) {
        this.m_systemIconAreas = list;
    }

    getSystemIconAreas(list) {
        return this.m_systemIconAreas;
    }
    setSystemIconList(list) {
        this.m_systemIconList = list;
    }

    getSystemIconList(list) {
        return this.m_systemIconList;
    }

    setSystemIconHistoryList(list) {
        this.m_systemIconHistoryList = list
    }

    getSystemIconHistoryList(list) {
        return this.m_systemIconHistoryList;
    }

    getMoney() {
        return this._get("money", 0);
    }

    //0.银币，1：水晶或者银元 2：兑换券
    setMoneyById(moneyId, money) {
        moneyId = Number(moneyId);
        if (moneyId == this.eGoodsType.SILVER_COIN.id) {
            this.setMoney(money);
        } else if (moneyId == this.eGoodsType.GOLD_BAR.id) {
            this.setCrystal(money);
        } else if (moneyId == this.eGoodsType.DIAMOND.id) {
            this.setDiamond(money);
        }
    }

    //0.银币，1：水晶或者银元 2：兑换券
    getMoneyById(moneyId, isAllGold) {
        moneyId = Number(moneyId);
        if (moneyId == this.eGoodsType.SILVER_COIN.id) {
            if (isAllGold) {
                return this.getTotalMoney();
            } else {
                return this.getMoney();
            }
        } else if (moneyId == this.eGoodsType.GOLD_BAR.id) {
            if (isAllGold) {
                return this.getTotalCrystal()
            } else {
                return this.getCrystal();
            }
        } else if (moneyId == this.eGoodsType.DIAMOND.id) {
            return this.getDiamond();
        }

        return 0;
    }

    addSafeBoxMoneyById(moneyId, num) {
        moneyId = Number(moneyId) || 0;
        num = Number(num) || 0;
        let __lastNum = this.getSafeBoxCurMoneyById(moneyId);
        this.setSafeBoxCurMoneyById(moneyId, __lastNum + num);
    }

    setSafeBoxCurMoneyById(moneyId, num) {
        moneyId = Number(moneyId) || 0;
        num = Number(num) || 0;
        if (moneyId == this.eGoodsType.SILVER_COIN.id) {
            this.setSafeBoxCurMoney(num);
        } else if (moneyId == this.eGoodsType.GOLD_BAR.id) {
            this.setSafeBoxCurCrystal(num);
        }
    }

    getSafeBoxCurMoneyById(moneyId) {
        moneyId = Number(moneyId) || 0;
        if (moneyId == this.eGoodsType.SILVER_COIN.id) {
            return this.getSafeBoxCurMoney();
        } else if (moneyId == this.eGoodsType.GOLD_BAR.id) {
            return this.getSafeBoxCurCrystal();
        }
        return 0;
    }

    //保险箱中的银币
    setSafeBoxCurMoney(money) {
        money = Number(money);
        this._set("safeBoxCurMoney", money);
    }
    getSafeBoxCurMoney() {
        return this._get("safeBoxCurMoney", 0);
    }

    //用户总银币
    getTotalMoney() {
        return (this.getMoney() + this.getSafeBoxCurMoney());
    }

    //用户的兑换券
    setDiamond(diamond) {
        let lastNum = this.getDiamond();
        diamond = Number(diamond);
        let id = this.eGoodsType.DIAMOND.id;
        this._set("diamond", diamond);
        this._notifyRefreshProperty(id, diamond, lastNum);
    }
    getDiamond() {
        return this._get("diamond", 0);
    }

    //用户的金条
    setCrystal(crystal) {
        let lastNum = this.getCrystal();
        crystal = Number(crystal);
        let id = this.eGoodsType.GOLD_BAR.id;
        this._set("crystal", crystal);
        this._notifyRefreshProperty(id, crystal, lastNum);
    }
    getCrystal() {
        return this._get("crystal", 0);
    }

    setSafeBoxCurCrystal(crystal) {
        crystal = Number(crystal);
        this._set("safeBoxCurCrystal", crystal);
    }
    getSafeBoxCurCrystal() {
        return this._get("safeBoxCurCrystal", 0);
    }

    getTotalCrystal() {
        return (this.getCrystal() + this.getSafeBoxCurCrystal());
    }

    //级别
    //useless method only for compatible
    setLevel(level) {
        //do nothing
    }
    getLevel() {
        // let level ,levelName = kUserLevelConfigInterface.countLevelByExp(this.getExp() );
        // return tonumber(level) || 0;
        return 0;
    }

    //经验
    setExp(exp) {
        this._set("exp", exp);
    }
    getExp() {
        return this._get("exp", 0);
    }

    //////小头像////////////
    setAvatar_s(avatar_s) {
        this._set("avatar_s", avatar_s);
    }
    getAvatar_s() {
        return this._get("avatar_s", "");
    }

    //////中头像//////////////
    setAvatar_m(avatar_m) {
        this._set("avatar_m", avatar_m);
    }
    getAvatar_m() {
        return this._get("avatar_m", "");
    }

    ////////大头像//////////////////-
    setAvatar_b(avatar_b) {
        this._set("avatar_b", avatar_b);
    }
    getAvatar_b() {
        return this._get("avatar_b", "");
    }

    //////////头像框//////////////////////-
    getHeadFrameId() {
        return this._get("headFrameId", 0)
    }

    setHeadFrameId(frameId) {
        if (frameId) {
            this._set("headFrameId", frameId)
        }
    }

    ////用户类型////////
    setUType(utype) {
        this._set("utype", utype);
    }

    getUType() {
        let utype = this._get("utype");
        if (!utype) {
            utype = kLoginDataInterface.getLastUType();
        }
        if (utype !== 0) {
            return 2//春雷通行证//uType.BoyaaPassport;
        }
        return utype;
    }

    //用户状态 0.正常 1.被禁用
    setStatus(status) {
        this._set("status", status);
    }
    getStatus() {
        return this._get("status", 0);
    }

    //上次登录时间
    setLastLoginTime(lastLoginTime) {
        this._set("lastLoginTime", lastLoginTime);
    }
    getLastLoginTime() {
        return this._get("lastLoginTime", 0);
    }

    //注册时间
    setRegisterTime(registerTime) {
        this._set("registerTime", registerTime);
    }
    getRegisterTime() {
        return this._get("registerTime", 0);
    }

    //头像二维码名字
    setQRImageName(qRImageName) {
        this._set("qRImageName", qRImageName)
    }

    getQRImageName() {
        return this._get("qRImageName")
    }

    setExchangeFlag(flag) {
        this._set("exchange", flag);
    }

    getExchangeFlag() {
        return this._get("exchange", 0);
    }


    //资料完善情况
    //////-0.资料未完善 1. 资料完善可以领取奖励 2.已经领取完奖励
    setIsPerfect(isperfect) {
        this._set("isperfect", isperfect);
    }
    getIsPerfect() {
        return this._get("isperfect", 0);
    }

    //用户身份标识
    //0标识普通用户，1标识付费用户，2标识vip用户, 3标识即是付费用户又vip用户
    setIdentity(identity) {
        let lastIdentity = this.getIdentity();
        identity = Number(identity);
        this._set("identity", identity);
        this._notifyRefreshIdentity(identity, lastIdentity);
    }

    getIdentity() {
        return this._get("identity", this.eIdentity.Normal);
    }
    //是否是vip用户
    getIsVip() {
        let identity = this.getIdentity();
        return identity == this.eIdentity.Vip || identity == this.eIdentity.RmbAndVip;
    }

    setIsSVIP(flag) {
        this.m_isSVIP = flag
    }

    //是否是svip用户
    getIsSVIP() {
        return this.m_isSVIP || false
    }

    //是否付费用户
    getIsRmb() {
        let identity = this.getIdentity();
        return identity == this.eIdentity.Rmb || identity == this.eIdentity.RmbAndVip;
    }


    setVipInfo(vipInfo) {
        if (vipInfo) {
            this.setIdentity(this.eIdentity.Normal);
        } else if (vipInfo.type == this.propTypeMap.TYPE_VIP) {
            let isPayUser = this.getIsPayUser();
            this.setVipTime(vipInfo.expires);
            if (isPayUser) {
                this.setIdentity(this.eIdentity.RmbAndVip);
            } else {
                this.setIdentity(this.eIdentity.Vip);
            }
        }
    }
    //viptime vip到期时间 -1表示无限制， 0表示过期
    setVipTime(vipTime) {
        let leftTime = Number(vipTime); //单位为秒
        this._set("vipTime", leftTime);
    }
    getVipTime() {
        return this._get("vipTime", 0);
    }

    //年费 vip到期时间 -1表示无限制， 0表示过期
    setSVipTime(vipTime) {
        let leftTime = Number(vipTime); //单位为秒
        this._set("svipTime", leftTime);
    }
    getSVipTime() {
        return this._get("svipTime", 0);
    }

    //普通 vip到期时间 -1表示无限制， 0表示过期
    setNVipTime(vipTime) {
        let leftTime = Number(vipTime); //单位为秒
        this._set("nvipTime", leftTime);
    }
    getNVipTime() {
        return this._get("nvipTime", 0);
    }

    getVipTimeDesc() {
        let leftTime = this.getVipTime();
        if (leftTime == -1) {
            return "無限制";
        } else if (leftTime == 0) {
            return "0";
        } else {
            let leftHour = leftTime / 3600   //获取剩余小时
            if (leftHour > 23) {
                return Math.ceil(leftHour / 24) + "天";     //获取剩余天数
            } else {
                return Math.ceil(leftHour) + "小時";
            }
        }
    }

    //是否是付费用户
    getIsPayUser() {
        let identity = this.getIdentity();
        return identity == this.eIdentity.Rmb || identity == this.eIdentity.RmbAndVip;
    }
    //// 0未充值,1普通充值,2二次特权充值
    setPayStatus(payStatus) {
        let lastStatus = this.getPayStatus();
        payStatus = Number(payStatus) || lastStatus;
        if (payStatus > 0) {
            let isVip = this.getIsVip();
            if (isVip) {
                this.setIdentity(this.eIdentity.RmbAndVip);
            } else {
                this.setIdentity(this.eIdentity.Rmb);
            }
        }
        this._set("payStatus", payStatus);

        this._notifyRefreshPayPrivilege(payStatus, lastStatus);
    }
    getPayStatus() {
        return this._get("payStatus");
    }
    //是否有首充特权
    getIsFirstPayPrivilege() {
        let payStatus = this.getPayStatus();
        return payStatus == 0;
    }
    //是否有二次特权充值
    getIsSecondPayPrivilege() {
        let payStatus = this.getPayStatus();
        return payStatus == 2;
    }
    //是否有充值特权
    getIsPayPrivilege() {
        return this.getIsFirstPayPrivilege() || this.getIsSecondPayPrivilege();
    }

    //会话ID
    setSsid(ssid) {
        this._set("ssid", ssid);
    }
    getSsid() {
        return this._get("ssid", "");
    }

    //身份证号
    setIdCard(idcard) {
        this._set("idcard", idcard);
    }
    getIdCard() {
        return this._get("idcard", "");
    }

    //真实姓名
    setRealName(realname) {
        this._set("realname", realname);
    }
    getRealName() {
        return this._get("realname", "");
    }

    //家乡
    setHometown(hometown) {
        this._set("hometown", hometown);
    }
    getHometown() {
        return this._get("hometown", "");
    }

    //当前居住地
    setCity(city) {
        this._set("city", city);
    }
    getCity() {
        // let city = this._get("city", RegionConfigDataInterface.getInstance().getRegionDefaultCity() );
        // if (city == "") {
        //     city = RegionConfigDataInterface.getInstance().getRegionDefaultCity();
        // }
        // return city;
        return 0;
    }

    //平台id
    setPlatformid(platformid) {
        this._set("platformid", platformid);
    }
    getPlatformid() {
        return this._get("platformid", "");
    }

    //是否刚注册成功
    setIsCurRegister(isCurRegister) {
        this._set("isCurRegister", isCurRegister);
    }
    getIsCurRegister() {
        return this._get("isCurRegister");
    }

    //是否首日登录
    setIsTodayFirstLogin(isTodayFirstLogin) {
        this._set("isTodayFirstLogin", isTodayFirstLogin);
    }
    getIsTodayFirstLogin() {
        return this._get("isTodayFirstLogin");
    }

    ////////////////////////////////////////////////////////////////////////////-
    //临时的名字
    setCacheNick(nick?) {
        // this.m_cacheInfo.setName(nick);
    }

    //临时的性别
    setCacheSex(sex?) {
        // this.m_cacheInfo.setSex(sex);
    }

    setCacheCity(city?) {
        // this.m_cacheInfo.setCity(city);
    }

    //刷新临时数据
    refreshUserCacheInfo() {
        // if (this.m_cacheInfo.isChanged()) {
        let name = this.getNickname();
        let sex = this.getSex();
        let city = this.getCity();
        let info = { nick: name, sex: sex, city: city };
        kSocketManager.sendMsg(PhpSocketCmd.PHP_UPDATE_USERINFO, info);
        // }
    }

    onUpdateUserInfoCallback(isSuccess) {
        if (isSuccess) {
            // let MoneyTreeDataInterface = require("hall/moneytree/data/moneyTreeDataInterface")
            // MoneyTreeDataInterface.getInstance().requestMyMoneyTreeInfoNotCacheData()

            this.setCacheNick();
            this.setCacheSex();
            this.setCacheCity();

        }
    }

    //使用改名卡
    ChangeUserNick(info) {
        kSocketManager.sendMsg(PhpSocketCmd.PHP_USER_ONLYNAME, info);
    }

    onUpdateUserNickCallback(isSuccess, info, sendParam) {
        console.log("onUpdateUserNickCallback", info)
        if (isSuccess && info.err == 0) {
            this.setCacheNick(sendParam.nick);
            this.setNickname(sendParam.nick);
            this.setOnlyName(1)
            this.notify(this.Delegate.onUpdateUserNickCallback, { isSuccess, info });
        } else {
            // Toast.getInstance().showText(info.errMsg || "修改失敗，請稍後再試！",50,30,kAlginLeft,"", 24,255,255,255);
        }
    }

    onUpdateUserPropsInfo(data: any){
        console.log("onUpdateUserPropsInfo", data)
        let info = data.info;
        let isSuccess = data.isSure;
        if (isSuccess) {
            this.m_propsInfo = info;
            this.notify(this.Delegate.onUpdateUserPropsInfo, { isSuccess, info });
        } else {
            // Toast.getInstance().showText(info.errMsg || "修改失敗，請稍後再試！",50,30,kAlginLeft,"", 24,255,255,255);
        }
    }

    getVipInfo() {
        kSocketManager.sendMsg(PhpSocketCmd.PHP_PROPS_VIPINFO, {});
    }

    requestUserMoney(){
        kSocketManager.sendMsg(PhpSocketCmd.PHP_GET_MY_ASSET_INFO, {});
    }

    requestPropsCoreInfo(){
        kSocketManager.sendMsg(PhpSocketCmd.PHP_PROPS_INFO, {});
    }

    getPropsCoreInfo(){
        return this.m_propsInfo;
    }

    getPropNumByType(type){
        if(!this.m_propsInfo)
            return 0;
        let props = this.m_propsInfo[type];
        if(props){
            return props.allow_times;
        }
        return 0;
    }

    onUpdateUserVipInfo(isSuccess, info, sendParam) {
        if (isSuccess) {
            if (info) {
                let vipTime = Number(info.expires_normal || 0)
                let svipTime = Number(info.expires_year || 0)
                this.setNVipTime(vipTime)
                this.setSVipTime(svipTime)

                let isPayUser = this.getIsPayUser();
                let identity = 0
                if (vipTime == 0 && svipTime == 0) {  //VIP过期的情况
                    identity = isPayUser && this.eIdentity.Rmb || this.eIdentity.Normal;
                } else {//未过期的情况
                    identity = isPayUser && this.eIdentity.RmbAndVip || this.eIdentity.Vip;
                }
                this.setIdentity(identity);

                this.notify(this.Delegate.onUpdateUserVipInfo, { isSuccess, info });
            }
        }
    }

    ////////////////////////////////游戏输赢记录接口////////////////////
    //获得的历史最高分
    updateHighestScore(score) {
        this.m_highestScore = score;
    }

    getHighestScore() {
        return this.m_highestScore || 0;
    }

    //根据游戏ID获取游戏输赢记录
    getGameRecordData(gameId) {
        // return this.m_userGameRecordData.getGameRecordData(gameId);
    }

    //call back
    onGetGamePlayInfoCallBack(isSuccess, gameId, gameRecordInfo) {
        this.notify(this.Delegate.onGetGamePlayInfoCallBack, { isSuccess, gameId, gameRecordInfo });
    }

    //根据Key来获取数据
    getGameRecordItemValueWithKey(gameId, key) {
        // return this.m_userGameRecordData.getGameRecordItemValueWithKey(gameId, key);
    }

    //根据Key来设置数据
    setGameItemValueWithKey(gameId, key, newValue) {
        // return this.m_userGameRecordData.setGameItemValueWithKey(gameId, key, newValue)
    }

    //获取用户游戏中某项数据的值(输、赢、平、最大赢钱数)
    getGameRecordItemValue(gameId, recordItemType) {
        // return this.m_userGameRecordData.getGameRecordItemValue(gameId,recordItemType);
    }

    //刷新用户游戏记录(输、赢、平、最大赢钱数)
    //@param. newValue 不传则会在原来基础上+1
    refreshGameRecordItemValue(gameId, recordItemType, newValue) {
        // this.m_userGameRecordData.refreshGameRecordItemValue(gameId, recordItemType, newValue);
    }

    //强制刷新某个游戏的所有记录
    refreshGameAllRecord(gameId) {
        // this.m_userGameRecordData.refreshGameAllRecord(gameId);
    }

    s_socketCmdFuncMap = {
        [PhpSocketCmd.PHP_UPDATE_USERINFO]: this.onUpdateUserInfoCallback.bind(this),
        [PhpSocketCmd.PHP_USER_ONLYNAME]: this.onUpdateUserNickCallback.bind(this),
        [PhpSocketCmd.PHP_PROPS_VIPINFO]: this.onUpdateUserVipInfo.bind(this),
        [PhpSocketCmd.PHP_PROPS_INFO]: this.onUpdateUserPropsInfo.bind(this),

        [PhpSocketCmd.PHP_GOODS_DETAIL_INFO]: this.onGetGoodsClassifyDetailInfoCallBack.bind(this),
        [PhpSocketCmd.PHP_GET_MY_ASSET_INFO] : this.onMyAssetInfo.bind(this),
    };
    //////////////////////////////////////////////////////////////////////////////
    _set(key, value) {
        if (key) {
            this.m_info[key] = value;
        }

        if (this.m_isNotify) {
            this.notify(this.Delegate.refreshUserInfoData, {});
        }
    }

    _get(key, defaultValue?) {
        if (key && this.m_info[key]) {
            return this.m_info[key];
        } else {
            return defaultValue;
        }
    }

    _notifyRefreshProperty(propertyType, curNum, lastNum) {
        if (this.m_isNotify && curNum !== lastNum) {
            this.notify(this.Delegate.refreshUserProperty, { propertyType, curNum, lastNum });
        }
    }

    _notifyRefreshIdentity(curIdentity, lastIdentity) {
        if (this.m_isNotify && curIdentity !== lastIdentity) {
            this.notify(this.Delegate.refreshUserIdentity, { curIdentity, lastIdentity });
        }
    }

    _notifyRefreshPayPrivilege(curPrivilege, lastPrivilege) {
        if (this.m_isNotify && curPrivilege !== lastPrivilege) {
            this.notify(this.Delegate.refreshUserPayPrivilege, { curPrivilege, lastPrivilege });
        }
    }

    // 是否服务器主动推送更新
    isTmpServerPushFlag() {
        return (this.m_tmpServerPushFlag == true);
    }

    setTmpServerPushFlag(flag) {
        this.m_tmpServerPushFlag = (flag == true);
    }

    setOperation(key, operation) {
        // this.initCacheOperation();
        // this.m_cacheOperationInfo.setOperation(key, operation);
    }

    getOperationByKey(key) {
        // this.initCacheOperation();
        // return this.m_cacheOperationInfo.getOperationByKey(key);
    }

    initCacheOperation() {
        // if not this.m_cacheOperationInfo {
        //     this.m_cacheOperationInfo = new(require("hall/userInfo/data/userOperationCacheInfo"));
        // }
    }

    getLocalDictName() {
        return "UserInfoData"
    }

    loadDictData() {
        this.m_changeAvatarStatus = Number(this.loadData("changeAvatarTips", 0))
    }

    saveDictData() {
        this.saveData("changeAvatarTips", this.m_changeAvatarStatus);
    }

    getChangeAvatarStatus() {
        return this.m_changeAvatarStatus
    }

    setChangeAvatarStatus(val) {
        this.m_changeAvatarStatus = val
    }

    setUserUpdatePhone(val) {
        this._set("updatePhone", val == 1)
    }

    getUserUpdatePhone() {
        return this._get("updatePhone", false)
    }

    // 个人认证模版数据
    setOtherInfo(this, info) {
        this.m_other = info;
    }

    getOtherInfo(this) {
        return this.m_other;
    }

    getOtherInfoByType(oType) {
        if ((this.m_other) && (this.m_other['flags'])) {
            console.log("getOtherInfoByType oType.", oType);
            console.log("getOtherInfoByTypethis.m_other.flags[tostring(oType)].", this.m_other['flags'][String(oType)]);
            if (this.m_other['flags'][String(oType)]) {

                let temp = this.m_other['flags'][String(oType)];
                temp['certifyIconVip'] = this.m_other['certifyIconVip'];
                temp['certifyIconSvip'] = this.m_other['certifyIconSvip'];
                return temp;
            }
        }
    }

    // // 个人认证模版数据
    // setFlagsInfo(this, info)
    //    this.m_flags = info;
    // }

    // getFlagsInfo(this)
    //     return this.m_flags;
    // }

    // getFlagsInfoByType(this, fType)
    //     if not table.isEmpty(this.m_flags) {
    //         return this.m_flags[tostring(fType)];
    //     }
    // }

    // 玩家认证信息列表
    setUserCertify(info) {
        for (let i in (info || {})) {
            let temp = info[i];
            if (temp && typeof (temp) == "string") {
                let tmp1 = temp.split("|");
                if (tmp1 && tmp1.length >= 2) {
                    this.m_certifyList[tmp1[1]] = { certifyType: tmp1[2] };
                }
            }
        }
        console.log("setUserCertifythis.m_certifyList.", this.m_certifyList);
    }

    getUserCertify() {
        return this.m_certifyList;
    }

    getUserCertifyByMid(mid) {
        if (this.m_certifyList) {
            return this.m_certifyList[String(mid)];
        }
    }

    // 自己的认证信息
    setAttestType(attestType) {
        this.m_attestType = attestType || 0;
        // console.log("setAttestTypethis.m_attestType.",this.m_attestType);
    }

    // 自己是否已认证
    getAttestType() {
        // return this.m_attestType;
        let result = this.getUserCertifyByMid(this.getUserId()); // 使用新的接口查询是否认证
        if (result) {
            return result.certifyType;
        }
    }

    // 请求商品详情信息 
    requestGoodsDetailInfoById(typeId:number , sprite?:Sprite, callback?:Function){
        // if(typeId == 0){
        //     console.error("requestGoodsDetailInfoById typeId is 0");
        //     return;
        // }
        if(sprite)
            this.m_propSpriteList.push({type:typeId,sprite:sprite,callback:callback});

        let propCfg =  kPropConfig.getPropCfgById[typeId]
        if(propCfg){
            this.notify(this.Delegate.onGetGoodsClassifyDetailInfoCallBack, { id:typeId , data:propCfg });
            this.setPropSprite(typeId,propCfg);
            return
        }

        let id = {typeId};
        let strId = JSON.stringify(id);
        kSocketManager.sendMsg(PhpSocketCmd.PHP_GOODS_DETAIL_INFO, {id:strId});
    }

    onGetGoodsClassifyDetailInfoCallBack( data:any ){
        if(data.isSure){
            let typeId = JSON.parse(data.phpRequestParam.id).typeId;
            let detail = data.info[typeId];
            kPropConfig.setPropCfgById(typeId,detail);
            this.notify(this.Delegate.onGetGoodsClassifyDetailInfoCallBack, { id:typeId , data:detail });
            this.setPropSprite(typeId,detail);
        }
    }

    //设置道具精灵
    private setPropSprite(typeId:number,propCfg:IPropItem){
        for(let i = this.m_propSpriteList.length - 1; i >= 0; i--){
            let item = this.m_propSpriteList[i];
            if(item.type == typeId){
                Utils.loadSpriteFromUrl(item.sprite,propCfg.item_icon);
                item.callback && item.callback(propCfg);
                this.m_propSpriteList.splice(i,1);
            }
        }
    }

    onMyAssetInfo(data:any){
        console.log("-------------onMyAssetInfo", data)
        if(data.isSure){
            let info = data.info;
            this.setMoney(info.money);
            this.setCrystal(info.crystal);
        }
    }
}

export const kUserInfoData = new UserInfoData()
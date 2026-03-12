import { _decorator, Component, Node } from 'cc';
import { SocketReader } from 'framework/net/socket/SocketReader';
import { MatchSocketCmd } from './matchSocketCmd';
const { ccclass, property } = _decorator;

@ccclass('matchSocketReader')
export class matchSocketReader extends SocketReader {
    init() {
        super.init();
        this.s_severCmdFunMap = {
            [MatchSocketCmd.MATCH_DINGJU_RESPONSE_SIGHUP]: this.onResponseJionDingjusai.bind(this),
            [MatchSocketCmd.MATCH_DINGJU_RESPONSE_SIGHUP_FAIL]: this.onResponseJionDingjusaiFail.bind(this),
            [MatchSocketCmd.MATCH_XIANSHI_RESPONSE_SIGHUP]: this.onResponseDingshiSignUpState.bind(this),
            [MatchSocketCmd.MATCH_DINGJU_MATCH_UPDATEPEOPLE_RESPONSE]: this.onResponseUpdatePeoleCount.bind(this),
            [MatchSocketCmd.MATCH_DINGJU_MATCH_START_RESPONSE]: this.onResponseMatchDingJuMatchStart.bind(this),
            [MatchSocketCmd.S_NOTIFY_QUIT_PROMPT]: this.onNotifyQuitPrompt.bind(this),
            [MatchSocketCmd.MATCH_DINGJU_MATCH_WITHDRAW_RESPONSE]: this.onResponseWithDraw.bind(this),
            [MatchSocketCmd.MATCH_DINGJU_MATCH_WITHDRAW_ERROR_RESPONSE]: this.onResponseWithDrawError.bind(this),
            [MatchSocketCmd.BROADCAST_PLAYER_SCORE]: this.onServerBroadcastPlayerScore.bind(this),
            [MatchSocketCmd.BROADCAST_MATCH_STAGE_INFO]: this.onBroadcastMatchStageInfo.bind(this),
            [MatchSocketCmd.MATCH_DINGJU_MATCH_RECONNECT_RESPONSE]: this.onResponseMatchDjReconnect.bind(this),
            [MatchSocketCmd.MATCH_DINGJU_MATCH_OVER_RESPONSE]: this.onResponseMatchDingJuMatchOver.bind(this),
            [MatchSocketCmd.MATCH_DINGJU_ROUND_OVER_RESPONSE]: this.onResponseMatchDingJuRoundOver.bind(this),
            [MatchSocketCmd.MATCH_DINGJU_ROOM_INFO_RESPONSE]: this.onResponseMatchDingJuInfo.bind(this),
            [MatchSocketCmd.MATCH_DINGJU_MATCH_CONTINUE_RESPONSE]: this.onResponseMatchDingJuMatchContinue.bind(this),
            [MatchSocketCmd.MATCH_DINGJU_MATCH_OVER_REWARD]: this.onResponseMatchDingJuMatchOverReward.bind(this),
            [MatchSocketCmd.SERVER_CMD_LONG_TIME_NOT_START_KICK_USER]: this.onResponseDingJuSaiKickUser.bind(this),
            [MatchSocketCmd.SERVER_CMD_NOTIFY_MATCH_PROCESS_CONFIG]: this.onNotifyMatchProcessConfig.bind(this),
            [MatchSocketCmd.MATCH_DINGSHI_ROOM_BROADCAST_TABLE_INFO]: this.onResponseDingshiTableInfo.bind(this),
            [MatchSocketCmd.MATCH_DINGSHI_ROOM_BROADCAST_STAGE_INFO]: this.onResponseDingshiStageInfo.bind(this),
            [MatchSocketCmd.MATCH_DINGSHI_ROOM_BROADCAST_WAIT_TABLE]: this.onResponseDingshiWaitTable.bind(this),
            [MatchSocketCmd.MATCH_DINGSHI_ROOM_BROADCAST_BASE_INFO]: this.onResponseDingshiBaseInfo.bind(this),
            [MatchSocketCmd.MATCH_DINGSHI_ROOM_USER_PROMOTION]: this.onResponseDingshiUserPromotion.bind(this),
            [MatchSocketCmd.S_NOTIFY_MATCH_TIME]: this.onNotifyMatchTime.bind(this),
            [MatchSocketCmd.S_NOTIFY_MATCH_TIME_2]: this.onNotifyMatchTime2.bind(this),
            [MatchSocketCmd.SC_CMD_GET_PLAY_RECORD_LIST]: this.onRequestGameRecrodList.bind(this),
            [MatchSocketCmd.MATCH_RANK_DETAIL_RESPONSE]: this.onResponseRankDetail.bind(this),
            [MatchSocketCmd.MATCH_RULE_RESPONSE]: this.onResponseRule.bind(this),
            [MatchSocketCmd.SERVER_CMD_REQUEST_MATCH_PLAYER_INFO]: this.onNotifytMatchPlayerInfo.bind(this),
            [MatchSocketCmd.MATCH_REVIVE_RESPONSE]: this.onReviveResponse.bind(this),
            [MatchSocketCmd.MATCH_REVIVE_NOTIFY]: this.onReviveNotify.bind(this),
            [MatchSocketCmd.SERVER_CMD_NOTIFY_MATCH_PLAYER_CHANGE]: this.onNotifyMatchPlayerChange.bind(this),
            [MatchSocketCmd.SERVER_CMD_SEND_CHAT_MSG]: this.onServerSendChatMsg.bind(this),
            

        }
    }

    onServerSendChatMsg(){
        let info: any = {};
        let jstr = this.m_socket.readString();
        info.msgInfo = JSON.parse(jstr);
        return info;
    }


    onNotifyMatchPlayerChange(){
        let info: any = {};
        info.changeType = this.m_socket.readByte();
        let jstr = this.m_socket.readString();
        info.list = JSON.parse(jstr);
        return info;
    }

    onReviveNotify() {
        const reviveInfoJson = this.m_socket.readString();
        const reviveInfo = JSON.parse(reviveInfoJson);

        // time:复活等待时间
        // prop_list:复活所需要的物品列表
        // { 
        // prop_type:复活所需要的物品类型
        // need_count:复活所需要的物品数量
        // }
        // index:当前第几次破产
        // rank:还剩下多少用户
        // score:复活最低会有多少积分

        const info: any = {
            max_count: Number(reviveInfo.max_count) || 0,
            time: Number(reviveInfo.time) || 0,
            index: Number(reviveInfo.index) || 0,
            rank: Number(reviveInfo.rank) || 0,
            score: Number(reviveInfo.score) || 0,
            prop_list: reviveInfo.prop_list
                ? reviveInfo.prop_list.map((v) => ({
                    prop_type: Number(v.prop_type) || 0,
                    need_count: Number(v.need_count) || 0,
                }))
                : [],
        };

        if (reviveInfo.IsHw && reviveInfo.IsHw === 1) {
            info.IsHw = reviveInfo.IsHw;
            info.revive = reviveInfo.reviveInfo.revive;
            info.url = reviveInfo.reviveInfo.url;
            info.cmd = Number(reviveInfo.reviveInfo.cmd) || 0;
        }

        return info;
    }


    onReviveResponse() {
        const reviveInfoJson = this.m_socket.readString();
        const reviveInfo = JSON.parse(reviveInfoJson);

        // ret:客户端请求复活结果（如果为非0，,下面的参数请忽略，返回ret不为0的情况要么是服务端抽风要不就是客户端抽风了）
        // stage:当前比赛所在阶段（100%在打立阶段）
        // rank:当前排名
        // score:当前积分
        // total:总人数
        // prop_type:物品类型

        // ret:无法复活的原因
        // limit:限制（如果ret是道具数量不足:该字段表示需要多少张复活卡 如果是复活人数限制：该字段表示复活人数限制 如果是复活次数限制：该字段表示可以复活最多次数）
        // now:目前是个什么情况（如果ret是道具数量不足:该字段表示玩家有多少张复活卡 如果是复活人数限制：该字段目前有多少玩家 如果是复活次数限制：该字段表示用户已经复活的次数）

        const info: any = {
            ret: Number(reviveInfo.ret) || -1,
            stage: Number(reviveInfo.stage) || 0,
            rank: Number(reviveInfo.rank) || 0,
            score: Number(reviveInfo.score) || 0,
            total: Number(reviveInfo.total) || 0,
            limit: Number(reviveInfo.limit) || 0,
            now: Number(reviveInfo.now) || 0,
            prop_type: Number(reviveInfo.prop_type) || 0,
            prop_list: reviveInfo.prop_list
                ? reviveInfo.prop_list.map((v) => ({
                    prop_type: Number(v.prop_type) || 0,
                    need_count: Number(v.need_count) || 0,
                }))
                : [],
        };
        return info;
    }

    onNotifytMatchPlayerInfo() {
        let info: any = {};
        let headJson = this.m_socket.readString();
        info.headList = JSON.parse(headJson);
        return info;
    }

    onResponseRankDetail(): any {
        const info: any = {
            myRankDetail: null,
            canOnlookerCount: 0,
            rankDetail: [],
            rankCount: 0,
            totalNum: 0,
        };

        const myInfoJson = this.m_socket.readString();
        if (myInfoJson) {
            const data = JSON.parse(myInfoJson);
            const item: any = {
                name: String(data.userName),
                score: Number(data.score),
                rank: Number(data.rank),
                canOnlooker: data.onLookFlag === 1,
                userId: Number(data.mid),
                isPromotion: Number(data.isPromotion),
                lunkong: data.lunkong,
                playcount: Number(data.playcount),
                promotionTime: data.promotionTime,
                lose: data.lose,
                win: data.win,
                userStatus: data.userStatus,
            };
            info.myRankDetail = item;
        }

        info.rankCount = this.m_socket.readInt();
        for (let i = 1; i <= info.rankCount; i++) {
            const dataJson = this.m_socket.readString();
            const data = JSON.parse(dataJson);
            const item: any = {
                name: String(data.userName),
                score: Number(data.score),
                rank: Number(data.rank),
                canOnlooker: data.onLookFlag === 1,
                userId: Number(data.mid),
                isPromotion: Number(data.isPromotion),
                lunkong: data.lunkong,
                playcount: Number(data.playcount),
                promotionTime: data.promotionTime,
                lose: data.lose,
                win: data.win,
                userStatus: data.userStatus,
            };

            if (item.canOnlooker) {
                info.canOnlookerCount++;
            }

            info.rankDetail.push(item);
        }

        info.totalNum = this.m_socket.readInt();
        return info;
    }


    onResponseRule(): any {
        let info: any = {
            stageCurrent: this.m_socket.readByte(),
            promotionNumCurrent: 0,
            TillWeedoutNumCurrent: 0,
            stageNext: 0,
            roundNumNext: 0,
            bureauNumNext: 0
        };

        if (info.stageCurrent === 1 || info.stageCurrent === 4) {
            info.promotionNumCurrent = this.m_socket.readInt();
            info.TillWeedoutNumCurrent = this.m_socket.readInt();
        } else {
            info.promotionNumCurrent = this.m_socket.readInt();
        }

        info.stageNext = this.m_socket.readInt();
        info.roundNumNext = this.m_socket.readByte();
        info.bureauNumNext = this.m_socket.readInt();

        return info;
    }



    ////0xB9D //获取简报
    onRequestGameRecrodList() {
        let info: any = {};
        info.matchId = this.m_socket.readInt();////比赛id
        info.result = this.m_socket.readInt();////结果0成功 >0都是失败
        let recordJson = this.m_socket.readString();
        let recordInfo = JSON.parse(recordJson);////出牌明细
        info.recordInfo = recordInfo;
        return info;
    }

    onNotifyMatchTime2() {
        let info: any = {}
        info.timeType = this.m_socket.readByte();////倒计时类型: 1 局的倒计时 2 轮的倒计时
        info.timeOut = this.m_socket.readInt();////时间
        info.data = this.m_socket.readString();////可擴展json參數
        return info;
    }

    onNotifyMatchTime() {
        let info: any = {}
        info.stage = this.m_socket.readByte(); ////阶段
        info.timeType = this.m_socket.readByte();////倒计时类型: 1 局的倒计时 2 轮的倒计时
        info.timeOut = this.m_socket.readInt();////时间
        return info;
    }

    onResponseDingshiUserPromotion() {
        const info: any = {};
        info.stageName = this.m_socket.readByte();
        info.notFinishTable = this.m_socket.readShort();
        info.rank = this.m_socket.readInt();
        info.weedOutNum = this.m_socket.readShort();
        info.promotionNum = this.m_socket.readShort();
        info.rankList = [];

        const size = this.m_socket.readInt();
        for (let i = 1; i <= size; i++) {
            const tmp: any = {}
            tmp.rank = this.m_socket.readInt(),
                tmp.score = this.m_socket.readInt(),
                tmp.nick = this.m_socket.readString(),
                tmp.isMe = tmp.rank === info.rank ? 1 : 0
            info.rankList.push(tmp);
        }

        // since 1.4.3 by c.mj
        const dalichuju = this.m_socket.readByte(); // 定局赛阶段标识

        // server数据兼容 begin
        this.m_socket.readByte();
        const roundCount = this.m_socket.readByte();
        for (let i = 1; i <= roundCount; i++) {
            this.m_socket.readByte();
        }
        // server数据兼容 end

        info.matchStage = this.m_socket.readByte(); // 1:打立出局 2:定局移位 3:定局积分
        info.myPos = this.m_socket.readByte() + 1; // 玩家所处位置
        info.totalParticipants = this.m_socket.readShort(); // 总参赛人数

        info.progressList = [];
        const promotionNumber = this.m_socket.readInt(); // 打立出局阶段人数
        info.progressList.push({ stage: dalichuju, number: promotionNumber });
        info.roundCount = this.m_socket.readByte();
        for (let i = 1; i <= info.roundCount; i++) {
            const number = this.m_socket.readInt();
            info.progressList.unshift({ stage: 0, number: number });
        }

        const stageJsonInfo = this.m_socket.readString();
        info.stageInfo = JSON.parse(stageJsonInfo) || {};

        if (info.matchStage === 5) {
            info.curPlayCount = this.m_socket.readInt(); // 当前局数
            info.totalPlayCount = this.m_socket.readInt(); // 总局数
        }
        info.curPlayerCount = this.m_socket.readInt(); // 当前剩余人数

        return info;
    }

    onResponseDingshiWaitTable() {
        const info: any = {};
        info.matchStage = this.m_socket.readByte(); // 赛制 5为瑞士轮

        if (info.matchStage === 5) { // 瑞士轮
            info.curRoundCount = this.m_socket.readInt(); // 当前轮数
            info.totalRound = this.m_socket.readInt(); // 总轮数
            info.leftTableCount = this.m_socket.readInt(); // 剩余桌子数
            info.winCount = this.m_socket.readShort(); // 本轮胜局
            info.loseCount = this.m_socket.readShort(); // 本轮败局

            info.promotionNumber = this.m_socket.readInt(); // 晋级人数
            info.promotionLine = this.m_socket.readShort(); // 胜几局晋级
            info.weedOutLine = this.m_socket.readShort(); // 负几局淘汰
            info.stageTurnType = this.m_socket.readByte(); // 赛制顺序 0 不启用 1 初赛 2 复赛 3 决赛
            info.matchStageName = this.m_socket.readString(); // 阶段名字
            info.curGameCount = this.m_socket.readInt(); // 当前局数
            info.allGameCount = this.m_socket.readInt(); // 总局数
            const userInfoJson = this.m_socket.readString();
            info.userInfo = JSON.parse(userInfoJson); // 自己的数据，是否轮空

            info.lastPlayTableKey = this.m_socket.readString(); // 上局出牌明细的key
            info.recordCount = this.m_socket.readByte(); // 如果是1就直接拿上面的key去请求0xB9C，否则就请求列表0xB9D

            info.curQuan = this.m_socket.readShort(); // 当前圈数
            info.totalQuan = this.m_socket.readShort(); // 本轮总圈数
            info.quanInning = this.m_socket.readShort(); // 本圈共几局
        }
        return info;
    }

    onResponseDingshiStageInfo() {
        let info: any = {}
        info.stage = this.m_socket.readByte();
        info.act = this.m_socket.readByte();
        return info;
    }

    onResponseDingshiTableInfo() {
        let info: any = {}
        info.curPos = this.m_socket.readInt();
        info.totalNum = this.m_socket.readInt();
        return info;
    }

    onResponseDingshiBaseInfo() {
        let info: any = {}
        info.baseScore = this.m_socket.readInt();
        info.weedOutScore = this.m_socket.readInt();
        info.isShow = this.m_socket.readInt();
        return info;
    }

    onNotifyMatchProcessConfig() {
        let info: any = {}
        let processJson = this.m_socket.readString();
        info.processConfig = JSON.parse(processJson);
        return info
    }

    onResponseDingJuSaiKickUser() {
        const info: any = {};
        info.flag = this.m_socket.readByte();
        info.money = this.m_socket.readInt64(); // 银币数量
        info.propList = []; // 道具数量

        // 兼容数据 begin
        const count = this.m_socket.readByte();
        for (let i = 1; i <= count; i++) {
            this.m_socket.readByte();
            this.m_socket.readByte();
        }
        // 兼容数据 end

        info.userInfo = JSON.parse(this.m_socket.readString());

        const propCount = this.m_socket.readInt();
        for (let i = 1; i <= propCount; i++) {
            const propInfo: any = {
                propType: this.m_socket.readInt(),
                propNum: this.m_socket.readInt(),
            };
            info.propList.push(propInfo);
        }

        info.matchId = this.m_socket.readInt();

        console.log("////超时踢出定局赛:", info);

        return info;
    }

    onResponseMatchDingJuMatchOverReward() {
        const info: any = {};
        info.gameId = this.m_socket.readShort();
        info.isReward = this.m_socket.readShort() === 1;
        info.myRankPos = this.m_socket.readShort();
        info.totalPersonNum = this.m_socket.readShort();
        info.reward = [];

        if (info.isReward) {
            const count = this.m_socket.readByte();
            for (let i = 1; i <= count; i++) {
                const tmp: any = {
                    rewardType: this.m_socket.readInt(),
                    rewardNum: 0
                };

                if (tmp.rewardType === 1) {
                    tmp.rewardNum = this.m_socket.readInt64(); // 银币
                } else if (tmp.rewardType === 8 || tmp.rewardType === 9) { // 兑换券、大师分
                    tmp.rewardNum = this.m_socket.readInt();
                } else {
                    tmp.rewardNum = this.m_socket.readInt();
                }

                if (tmp.rewardNum && tmp.rewardNum > 0) {
                    info.reward.push(tmp);
                }
            }
        }

        info.propCount = this.m_socket.readShort(); // 用作更新道具数量
        info.propList = [];

        for (let i = 1; i <= info.propCount; i++) {
            const propInfo: any = {
                type: this.m_socket.readInt(),
                count: this.m_socket.readInt()
            };

            info.propList.push(propInfo);
        }

        info.propCountNew = this.m_socket.readInt(); // 用作道具奖励
        info.propListNew = [];

        for (let i = 1; i <= info.propCountNew; i++) {
            const propInfoNew: any = {
                propType: this.m_socket.readInt(), // 奖励道具
                propNum: this.m_socket.readInt() // 奖励道具数量
            };

            info.propListNew.push(propInfoNew);
        }


        let analyseDataAndParse = (str: string) => {
            if (!str) {
                str = '[]';
            }
            str = JSON.parse(str as string);
            return str;
        }

        // 旧版本兼容
        this.m_socket.readString();

        info.matchConfigId = this.m_socket.readString();

        // [{"new_type" : 0, "new_value" : 10}, ...]
        info.rewardInfo = analyseDataAndParse(this.m_socket.readString()); // 主奖励
        info.rewardInfoReplace = analyseDataAndParse(this.m_socket.readString()); // 替代奖励
        info.rewardInfoPresent = analyseDataAndParse(this.m_socket.readString()); // 加赠奖励

        info.rewardChooseTime = this.m_socket.readShort(); // 奖励选择时间
        info.rewardInfoRounds = analyseDataAndParse(this.m_socket.readString()); // 每局奖励
        info.rewardRounds = this.m_socket.readShort(); // 多少局奖励
        info.matchDetailType = this.m_socket.readShort(); // 比赛详细类型 打通赛
        info.unitMatch = this.m_socket.readByte(); // //0:单日赛 海选和正赛都有的比赛 1:2日赛 海选的比赛日, 2: 2日赛 正赛的比赛日 1的时候显示晋级第二日正赛的提示

        if(info.unitMatch == 1){
            info.promotion = this.m_socket.readByte(); //0:没晋级， 1：晋级
        }

        console.log("////onResponseMatchDingJuMatchOverReward", info);
        return info;

    }

    onResponseMatchDingJuMatchContinue() {
        console.log("//-onResponseMatchDingJuMatchContinue");
        let info = {};
        return info
    }

    onResponseMatchDingJuInfo() {
        const info: any = {};
        info.bureauNum = this.m_socket.readShort(); // 当前局数
        info.roundNum = this.m_socket.readShort(); // 当前轮数
        info.totalPersonNum = this.m_socket.readShort(); // 参赛总人数
        info.myRankPos = this.m_socket.readShort(); // 本桌排名
        const curMatchCount = this.m_socket.readShort();
        info.tablePersonCount = curMatchCount; // 本桌人数
        info.userList = [];

        for (let i = 1; i <= curMatchCount; i++) {
            const tmp: any = {
                mid: this.m_socket.readInt(),
                score: this.m_socket.readInt(),
                nick: this.m_socket.readString() || ""
            };
            info.userList.push(tmp);
        }

        info.bureauCount = this.m_socket.readShort(); // 总局数
        info.roundCount = this.m_socket.readShort(); // 总轮数
        info.stage = this.m_socket.readByte(); // 阶段 1:打立出局 2:定局移位 3:定局积分

        info.curPos = this.m_socket.readInt(); // 当前排名
        info.totalNum = this.m_socket.readInt(); // 当前剩余总人数

        // 兼容
        this.m_socket.readShort();
        this.m_socket.readShort();
        this.m_socket.readShort();
        this.m_socket.readShort();

        info.promotionPerTable = this.m_socket.readByte(); // 定局阶段每桌晋级人数

        // 如果是瑞士轮，则读取额外的属性
        if (info.stage === 5) {
            info.winCount = this.m_socket.readShort();// 瑞士轮胜多少局可直接晋级下一轮
            info.loseCount = this.m_socket.readShort();// 负局
            info.promotionNum = this.m_socket.readShort();// 晋级人数
        }

        info.stageTurnType = this.m_socket.readByte();	//0 不启用 1 初赛 2 复赛 3 决赛 5 瑞士輪
        if (info.stage === 5) {
            info.roundDesc = this.m_socket.readString();// 瑞士轮描述
            info.stageDesc = this.m_socket.readString();// 瑞士轮阶段名称
            const vctordef = this.m_socket.readString();// 地主胜负算几胜几负
            info.vctordef = JSON.parse(vctordef) || {};

            // 读取用户信息并赋值给 userList 中的相应对象
            for (let i = 0; i < curMatchCount; i++) {
                const str = this.m_socket.readString();
                const userInfo = JSON.parse(str);
                if (info.userList[i]) {
                    info.userList[i].userInfo = userInfo;
                }
            }

            info.curQuan = this.m_socket.readShort();// 当前轮，第几圈
            info.nTotalQuan = this.m_socket.readShort();// 本轮一共多少圈
            info.nQuanInning = this.m_socket.readShort();//本圈一共多少局 
            info.nInning = this.m_socket.readShort();//本圈xx局(如果為0,則本局不在桌上,比如輪空)
        }


        return info;
    }

    onResponseMatchDingJuRoundOver() {
        const info: any = {};
        info.myRankPos = this.m_socket.readShort();
        info.myGameState = this.m_socket.readByte(); // 是否被淘汰
        info.totalParticipants = this.m_socket.readShort(); // 总参赛人数

        // since 1.4.3 by c.mj
        const dalichuju = this.m_socket.readByte(); // 定局赛阶段标识,必传,值只为1,不知道干嘛用

        // server数据兼容 begin
        this.m_socket.readByte();
        const roundCount = this.m_socket.readByte();
        for (let i = 1; i <= roundCount; i++) {
            this.m_socket.readByte();
        }
        // server数据兼容 end

        info.matchStage = this.m_socket.readByte(); // 1:打立出局 2:定局移位 3:定局积分
        info.myPos = this.m_socket.readByte() + 1; // 玩家所处位置

        info.stageName = this.m_socket.readByte();
        info.notFinishTable = this.m_socket.readShort();
        info.rank = this.m_socket.readInt();
        info.weedOutNum = this.m_socket.readShort();
        info.promotionNum = this.m_socket.readShort();
        info.rankList = [];
        const size = this.m_socket.readInt();
        for (let i = 1; i <= size; i++) {
            let tmp: any = {}
            tmp.rank = this.m_socket.readInt();
            tmp.score = this.m_socket.readInt();
            tmp.nick = this.m_socket.readString();
            tmp.isMe = tmp.rank === info.rank ? 1 : 0,
                info.rankList.push(tmp);
        }

        info.progressList = [];
        const promotionNumber = this.m_socket.readInt(); // 打立出局阶段人数
        info.progressList.push({ stage: dalichuju, number: promotionNumber });
        info.roundCount = this.m_socket.readByte();
        for (let i = 1; i <= info.roundCount; i++) {
            const number = this.m_socket.readInt();
            info.progressList.unshift({ stage: 0, number: number });
        }

        info.stageInfo = JSON.parse(this.m_socket.readString())
        if ( info.matchStage == 5 ) {
            info.curPlayCount = this.m_socket.readInt()
            info.totalPlayCount = this.m_socket.readInt()
        }
        info.curPlayerCount = this.m_socket.readInt()

        console.log("//-onServerBroadcastPlayerScore", info);
        return info;
    }

    onResponseMatchDingJuMatchOver() {
        let info: any = {};
        info.matchType = this.m_socket.readInt();
        return info;
    }

    onResponseMatchDjReconnect() {
        let info: any = {};
        info.matchId = this.m_socket.readShort();
        info.gameId = this.m_socket.readShort();
        info.readMatchId = this.m_socket.readInt();
        info.gameType = this.m_socket.readShort();
        info.isPlayIng = this.m_socket.readInt();
        return info;
    }

    onServerBroadcastPlayerScore() {
        const count = this.m_socket.readInt();
        const info: any[] = [];
        for (let i = 1; i <= count; i++) {
            const player: any = {
                mid: this.m_socket.readInt(),
                score: this.m_socket.readInt()
            };
            info.push(player);
        }
        return info;
    }

    onBroadcastMatchStageInfo() {
        const reviveInfoJson = this.m_socket.readString();
        const reviveInfo: any = JSON.parse(reviveInfoJson); // 需要具体类型

        let info: any = {
            max_count: reviveInfo.max_count ? Number(reviveInfo.max_count) : 0,
            time: reviveInfo.time ? Number(reviveInfo.time) : 0,
            index: reviveInfo.index ? Number(reviveInfo.index) : 0,
            rank: reviveInfo.rank ? Number(reviveInfo.rank) : 0,
            score: reviveInfo.score ? Number(reviveInfo.score) : 0,
            prop_list: [],
        };

        if (reviveInfo.IsHw && reviveInfo.IsHw === 1) {
            info.IsHw = reviveInfo.IsHw;
            info.revive = reviveInfo.reviveInfo.revive;
            info.url = reviveInfo.reviveInfo.url;
            info.cmd = reviveInfo.reviveInfo.cmd ? Number(reviveInfo.reviveInfo.cmd) : 0;
        }

        if (reviveInfo.prop_list) {
            for (const prop of reviveInfo.prop_list) {
                const item: any = {
                    prop_type: prop.prop_type ? Number(prop.prop_type) : 0,
                    need_count: prop.need_count ? Number(prop.need_count) : 0,
                };
                info.prop_list.push(item);
            }
        }

        return info;
    }

    onResponseWithDraw() {
        let info: any = {};
        info.returnMoney = this.m_socket.readInt();
        info.totalMoney = this.m_socket.readInt64();
        info.totalDiamond = this.m_socket.readInt();

        info.hasProp = this.m_socket.readInt() > 0;
        if (info.hasProp) {
            info.type = this.m_socket.readInt();
            info.count = this.m_socket.readInt();
        }
        info.userInfo = JSON.parse(this.m_socket.readString())
        return info;
    }

    onResponseWithDrawError() {
        let info: any = {};
        info.errorType = this.m_socket.readShort();
        info.matchId = this.m_socket.readShort();
        info.gameId = this.m_socket.readShort();
        info.realMatchId = this.m_socket.readInt();
        info.errorType = this.m_socket.readShort(); // 覆盖错误码
        return info
    }

    onNotifyQuitPrompt() {
        return {}
    }

    onResponseMatchDingJuMatchStart() {
        let info: any = {};
        info.matchId = this.m_socket.readInt();
        info.waitTime = this.m_socket.readInt();
        return info
    }

    onResponseUpdatePeoleCount() {
        let info: any = {};
        info.num = this.m_socket.readShort();
        info.totalNum = this.m_socket.readShort();
        info.matchpartitions = this.m_socket.readInt();
        return info;
    }

    onResponseJionDingjusai() {
        let info: any = {};
        info.num = this.m_socket.readShort();
        info.totalNum = this.m_socket.readShort();
        info.turnMoney = this.m_socket.readInt();
        info.totalMoney = this.m_socket.readInt64();
        info.totalDiamond = this.m_socket.readInt();
        info.userInfo = JSON.parse(this.m_socket.readString());
        info.matchpartitions = this.m_socket.readInt();
        info.freeTimes = this.m_socket.readInt();
        info.useTimes = this.m_socket.readInt();
        info.remainDiscountNum = this.m_socket.readInt();
        info.matchId = this.m_socket.readInt()
        return info;
    }

    onResponseJionDingjusaiFail() {
        let errorInfo = {
            code: this.m_socket.readShort(),
            svid: this.m_socket.readShort(),
            gameId: this.m_socket.readShort(),
            matchId: this.m_socket.readInt(),
            msg: this.m_socket.readString() || "",
        };
        return errorInfo;
    }

    onResponseDingshiSignUpState() {
        let info: any = {};
        info.type = this.m_socket.readInt();
        info.count = this.m_socket.readInt();
        if (info.type != 0) {
            info.extenalMoney = this.m_socket.readInt();
        }
        info.userInfo = JSON.parse(this.m_socket.readString());
        return info;
    }
}



import { _decorator, Component, Node } from 'cc';
import { SocketWriter } from 'framework/net/socket/SocketWriter';
import { MatchSocketCmd } from './matchSocketCmd';
const { ccclass, property } = _decorator;

@ccclass('matchSocketWriter')
export class matchSocketWriter extends SocketWriter {
    init() {
        super.init();

        this.s_clientCmdFunMap = {
            //比赛相关
            [MatchSocketCmd.MATCH_DINGJU_RQUEST_SIGHUP]:this.onReqDingjusaiJion.bind(this),
            [MatchSocketCmd.MATCH_DINGJU_MATCH_UPDATEPEOPLE_REQUEST]:this.onRequestUpdatePeoleCount.bind(this),//更新房间人数
            [MatchSocketCmd.MATCH_DINGJU_MATCH_WITHDRAW_REQUEST]:this.onRequestWithDraw.bind(this),//退赛
            [MatchSocketCmd.CLIENT_CMD_USER_LOGOUT_MATCH]              :this.onRequestLogoutMatch.bind(this),//退出等待开赛界面，不取消报名
            [MatchSocketCmd.CLIENT_CMD_SEND_CHAT_MSG]                  :this.onClientSendChatMsg.bind(this),
            [MatchSocketCmd.CLIENT_CMD_MATCH_CHAT_COMPLAINT]           :this.onClientChatReport.bind(this),
            [MatchSocketCmd.MATCH_REVIVE_REQUEST] :this.onReviveResquest.bind(this),
            [MatchSocketCmd.MATCH_RANK_DETAIL_REQUEST] :this.onRequestRankDetail.bind(this),
            [MatchSocketCmd.MATCH_RULE_REQUEST] :this.onRequestRule.bind(this),
            [MatchSocketCmd.MATCH_GROUP_INFO_REQUEST] :this.onRequestGroupInfo.bind(this),
            // 选择奖励
            [MatchSocketCmd.MATCH_REWARD_CHOOSE_REQUEST] :this.onRequestRewardChoose.bind(this),
            // 投金赛
            [MatchSocketCmd.MATCH_BET_SELECT] :this.onRequestMatchBetSelect.bind(this),
            // 逆袭赛
            [MatchSocketCmd.MATCH_SELECT_MULTIPLE] :this.onRequestBetSelectMultiple.bind(this),
            // 晋级赛
            [MatchSocketCmd.C_PASS_SIGN_LIST] :this.onRequestJinjiSignUserList.bind(this), 
            [MatchSocketCmd.C_PASS_SERIAL_INFO] :this.onRequestJinjiSerialInfo.bind(this),
            // 排名賽
            [MatchSocketCmd.C_SELECT_MULTIPLE] :this.onRequestPointSelectMultiple.bind(this),
            [MatchSocketCmd.C_REQUEST_SAVE_MATCH] :this.onRequestSaveMatch.bind(this),
            [MatchSocketCmd.C_CMD_REVIVAL] :this.onRequestRevival.bind(this),
            [MatchSocketCmd.C_COMMIT_OFFLINE_INFO] :this.onCommitOfflineInfo.bind(this),
            [MatchSocketCmd.C_REQUEST_ENTER_TABLE] :this.onRequestEnterTable.bind(this),
            [MatchSocketCmd.C_REQUEST_OFFLINE_TABLE_DETAIL] :this.onRequestOfflineTableDetail.bind(this),
            [MatchSocketCmd.C_REQUEST_MATCH_REPLAY_DATA]  :this.onRequestMatchReplayData.bind(this),
            [MatchSocketCmd.C_REQUEST_MATCH_REPLAY_DATA2] :this.onRequestMatchReplayData2.bind(this),
            [MatchSocketCmd.SC_CMD_GET_PLAY_RECORD] :this.onRequestLastGameRecrod.bind(this),
            [MatchSocketCmd.SC_CMD_GET_PLAY_RECORD_LIST] :this.onRequestGameRecrodList.bind(this),
            [MatchSocketCmd.SERVER_CMD_NOTIFY_MATCH_PLAYER_CHANGE] :this.onNotifyMatchPlayerChange.bind(this),
            [MatchSocketCmd.SERVER_CMD_REQUEST_MATCH_PLAYER_INFO] :this.onRequestMatchPlayerInfo.bind(this),
        }

    }
    
    onRequestLogoutMatch(packetId:number, info){
        this.m_socket.writeInt(info.matchid);
    }

    onClientSendChatMsg(packetId:number, info){
        let strInfo = JSON.stringify(info);
        this.m_socket.writeString(strInfo);
    }

    onClientChatReport(packetId:number, info){
        this.m_socket.writeInt(info.mid);
        this.m_socket.writeInt(info.otherMid);
    }

    onReviveResquest(packetId:number, info){
        this.m_socket.writeString(JSON.stringify(info));
    }

    onRequestRankDetail(packetId:number, info){
        this.m_socket.writeInt(info.matchId);
        this.m_socket.writeInt(info.userId);
        this.m_socket.writeInt(info.curPage);
    }


    onRequestRule(packetId:number, info){}

    onRequestGroupInfo(packetId:number, info){
        this.m_socket.writeInt(info.userId);
    }

    onRequestRewardChoose(packetId:number, info){
        this.m_socket.writeShort(info.selectIndex);
    }

    onRequestMatchBetSelect(packetId:number, info){
        this.m_socket.writeInt(info.betIndex);
        this.m_socket.writeInt(info.timeOutFlag);
    }

    onRequestBetSelectMultiple(packetId:number, info){
        this.m_socket.writeInt(info.userId);
        this.m_socket.writeInt(info.inningCurrent);
        this.m_socket.writeInt(info.multipleSelect);
        this.m_socket.writeInt(info.multipleIndex - 1);
    }

    onRequestJinjiSignUserList(packetId:number, info){
        this.m_socket.writeInt(info.matchId);
    }

    onRequestJinjiSerialInfo(packetId:number, info){
    }

    onRequestPointSelectMultiple(packetId:number, info){
        this.m_socket.writeInt(info.userId);
        this.m_socket.writeInt(info.multiple);
    }

    onRequestSaveMatch(packetId:number, info){

    }

    onRequestRevival(packetId:number, info){
        this.m_socket.writeByte(info.revive);
        this.m_socket.writeInt(info.feeType);
    }

    onCommitOfflineInfo(){

    }

    onRequestEnterTable(packetId:number, info){
        this.m_socket.writeInt(info.tableNum);
        this.m_socket.writeByte(info.seatNum);
    }

    onRequestOfflineTableDetail(packetId:number, info){
        this.m_socket.writeInt(info.mid);
    }

    onRequestMatchReplayData(packetId:number, info){
        this.m_socket.writeInt(info.uid);
        this.m_socket.writeInt(info.mode);
    }


    onRequestMatchReplayData2(packetId:number, info){
        this.m_socket.writeInt(info.curRound);
        this.m_socket.writeInt(info.tid);
        this.m_socket.writeInt(info.curInning);
    }

    onRequestLastGameRecrod(packetId:number, info){
        this.m_socket.writeInt(info.matchId);
        this.m_socket.writeString(info.tableKey || "")
    }


    onRequestGameRecrodList(packetId:number, info){
        this.m_socket.writeInt(info.matchId);
    }

    onNotifyMatchPlayerChange(packetId:number, info){
        this.m_socket.writeInt(info.max);
    }

    onRequestMatchPlayerInfo(packetId:number, info){
        this.m_socket.writeInt(info.count);
        for (const v of info.idList) {
            this.m_socket.writeInt(v);
        }
    }

    onRequestUpdatePeoleCount(packetId:number, info){
        this.m_socket.writeInt(info.mid || 0)
        this.m_socket.writeInt(info.matchRoomId || 0)
    }

    onRequestWithDraw(packetId:number, info){
        this.m_socket.writeInt(info.matchId || 0)
        this.m_socket.writeInt(info.mid || 0)
    }

    //比赛报名
    onReqDingjusaiJion(packetId:number, info){
        this.m_socket.writeInt(info.uid || 0)
        this.m_socket.writeInt(info.matchRoomId || 0)
        this.m_socket.writeString(info.key || "")
        this.m_socket.writeString(info.userInfo || "")
        this.m_socket.writeInt(info.flag || 0)
        this.m_socket.writeString(info.matchentrycode || "")
        this.m_socket.writeByte(info.matchOnlookerType || 1)////比赛能否被围观：1可以被围观，0不能被围观
        this.m_socket.writeByte(info.specialType || 0)////比赛是否有打折，免抽水等功能
    }


}



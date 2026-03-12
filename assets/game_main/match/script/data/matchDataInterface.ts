import { _decorator, Component, Node } from 'cc';
import { DataInterfaceBase } from 'common/base/DataInterfaceBase';
import { matchSocketReader } from './matchSocketReader';
import { matchSocketWriter } from './matchSocketWriter';
import { kSocketManager, SocketManager } from 'framework/net/socket/SocketManager';
import { ToastManager } from 'common/manager/ToastManager';
import { PhpSocketCmd } from 'framework/net/socket/PhpSocketCmd';
import { MatchSocketCmd } from './matchSocketCmd';
import { IMatchStart, IPlayerScore, IMatchStageInfo, IDingshiBaseInfo, IDingshiTableInfo, IDingshiStageInfo, IMatchDingJuInfo, IDingshiWaitTable, IJoinDingjusai, IReviveInfo, IReviveNotify } from './matchConst';
import { matchData } from './matchData';
import { PopupManager } from 'common/base/PopupManager';
import { PopupId } from 'common/data/config/PopupConfig';
import { kUserInfoData } from 'common/data/UserData/UserInfoData';
import { SceneManager } from 'common/base/SceneManager';
const { ccclass, property } = _decorator;

@ccclass('matchDataInterface')
export class matchDataInterface extends DataInterfaceBase {
    private static m_instance: matchDataInterface;

    m_socketReader:matchSocketReader
    m_socketWriter:matchSocketWriter;

    constructor(){
        super();
        this.addSocketTools();
    }

    Delegate = {
        onGetSponsorMatch     : "onGetSponsorMatch",
        onGetOnlinePeople:'onGetOnlinePeople',
        onResponseMatchDetail:'onResponseMatchDetail',
        onResponseData:'onResponseData',
        onResponseStatisticsData:'onResponseStatisticsData',
        onGetMatchSponsorAwardRecord:'onGetMatchSponsorAwardRecord',
        onResponseJionDingjusai : 'onResponseJionDingjusai',
        onResponseJionDingjusaiFail : 'onResponseJionDingjusaiFail',
        onResponseDingshiSignUpState : 'onResponseDingshiSignUpState', 
        onResponseUpdatePeoleCount:'onResponseUpdatePeoleCount',
        onResponseMatchDingJuMatchStart:'onResponseMatchDingJuMatchStart',
        onRequestGameRecrodList:'onRequestGameRecrodList',
        onResponseWithDraw:'onResponseWithDraw',
        onResponseWithDrawError:'onResponseWithDrawError',
        onServerBroadcastPlayerScore:"onServerBroadcastPlayerScore",
        onResponseMatchDingJuInfo:'onResponseMatchDingJuInfo',
        onResponseDingshiTableInfo:'onResponseDingshiTableInfo',
        onResponseDingshiWaitTable:'onResponseDingshiWaitTable',
        onNotifyMatchTime:'onNotifyMatchTime',
        onNotifyMatchTime2:'onNotifyMatchTime2',
        onResponseRankDetail:'onResponseRankDetail',
        onNotifytMatchPlayerInfo:'onNotifytMatchPlayerInfo',
        onResponseMatchDjReconnect:'onResponseMatchDjReconnect',
        onReviveResponse:'onReviveResponse',
        onReviveNotify:'onReviveNotify',
        onResponseMatchDingJuMatchOverReward:"onResponseMatchDingJuMatchOverReward",
        onNotifyMatchPlayerChange:'onNotifyMatchPlayerChange',
        onServerSendChatMsg:'onServerSendChatMsg',
        onResponseMatchDingJuRoundOver: 'onResponseMatchDingJuRoundOver',
        onResponseDingshiUserPromotion: 'onResponseDingshiUserPromotion',
        onResponseMatchDingJuMatchContinue: 'onResponseMatchDingJuMatchContinue',
    }

    s_socketCmdFuncMap = {
        //比赛相关
        [PhpSocketCmd.PHP_MATCH_GET_SPONSOR_LIST] : this.onGetSponsorMatch.bind(this),
        [PhpSocketCmd.PHP_MATCH_NEWEST_GET_ONLINE_PEOPLE] : this.onGetOnlinePeople.bind(this),
        [PhpSocketCmd.PHP_REQUEST_MATCH_DETAIL] : this.onResponseMatchDetail.bind(this),
        [PhpSocketCmd.PHP_MATCH_RECORD_MATCH_LIST] : this.onResponseData.bind(this),
        [PhpSocketCmd.PHP_MATCH_RECORD_STATISTICS] : this.onResponseStatisticsData.bind(this),
        [PhpSocketCmd.PHP_MATCH_GET_SPONSORAWARD_RECORD] : this.onGetMatchSponsorAwardRecordCallback.bind(this),
        [PhpSocketCmd.PHP_MATCH_GET_ENDSPONSORMATCH] : this.onGetEndSponsorMatchListCallBack.bind(this),
        [MatchSocketCmd.MATCH_DINGJU_RESPONSE_SIGHUP]:this.onResponseJionDingjusai.bind(this),
        [MatchSocketCmd.MATCH_DINGJU_RESPONSE_SIGHUP_FAIL]:this.onResponseJionDingjusaiFail.bind(this),
        [MatchSocketCmd.MATCH_XIANSHI_RESPONSE_SIGHUP]:this.onResponseDingshiSignUpState.bind(this),
        [MatchSocketCmd.MATCH_DINGJU_MATCH_UPDATEPEOPLE_RESPONSE]:this.onResponseUpdatePeoleCount.bind(this), 
        [MatchSocketCmd.MATCH_DINGJU_MATCH_START_RESPONSE]:this.onResponseMatchDingJuMatchStart.bind(this),
        [MatchSocketCmd.S_NOTIFY_QUIT_PROMPT]:this.onNotifyQuitPrompt.bind(this),
        [MatchSocketCmd.MATCH_DINGJU_MATCH_WITHDRAW_RESPONSE]:this.onResponseWithDraw.bind(this),
        [MatchSocketCmd.MATCH_DINGJU_MATCH_WITHDRAW_ERROR_RESPONSE]:this.onResponseWithDrawError.bind(this),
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
        [MatchSocketCmd.SERVER_CMD_REQUEST_MATCH_PLAYER_INFO]: this.onNotifytMatchPlayerInfo.bind(this),
        [MatchSocketCmd.MATCH_REVIVE_RESPONSE]: this.onReviveResponse.bind(this),
        [MatchSocketCmd.MATCH_REVIVE_NOTIFY]: this.onReviveNotify.bind(this),
        [MatchSocketCmd.SERVER_CMD_NOTIFY_MATCH_PLAYER_CHANGE]: this.onNotifyMatchPlayerChange.bind(this),
        [MatchSocketCmd.SERVER_CMD_SEND_CHAT_MSG]: this.onServerSendChatMsg.bind(this),
    }

    protected onDestroy(): void {
        this.removeSocketTools();
    }

    addSocketTools (){
        this.m_socketReader = new(matchSocketReader);
        kSocketManager.addSocketReader(this.m_socketReader);

        this.m_socketWriter = new(matchSocketWriter);
        kSocketManager.addSocketWriter(this.m_socketWriter);
    }

    removeSocketTools (){
        kSocketManager.removeSocketReader(this.m_socketReader);
        kSocketManager.removeSocketWriter(this.m_socketWriter);
        this.m_socketReader = null;
        this.m_socketWriter = null;
    }

    public static getInstance():matchDataInterface{
        if(matchDataInterface.m_instance == null){
            matchDataInterface.m_instance = new matchDataInterface();
        }
        return matchDataInterface.m_instance;
    }

    public static releaseInstance(){
        console.log("matchDataInterface releaseInstance",!!matchDataInterface.m_instance);
        if(matchDataInterface.m_instance){
            matchDataInterface.m_instance.___removeSocketHandler();
            matchDataInterface.m_instance.removeSocketTools();
            matchDataInterface.m_instance = null;
        }
    }

    private onServerSendChatMsg(data:any){
        console.log("onServerSendChatMsg:",data)
        this.notify(this.Delegate.onServerSendChatMsg,data.msgInfo);
    }

    private onNotifyMatchPlayerChange(data:any){
        console.log("通知比赛玩家变化:",data)
        this.notify(this.Delegate.onNotifyMatchPlayerChange,data);
    }

    private onReviveNotify(data:IReviveNotify ){
        console.log("通知复活:",data);
        this.notify(this.Delegate.onReviveNotify,data);
    }

    private onReviveResponse(data:IReviveInfo){
        console.log("server响应复活:",data)
        this.notify(this.Delegate.onReviveResponse,data);
    }

    private onNotifytMatchPlayerInfo( data : any){
        console.log("头像信息:",data)
        this.notify(this.Delegate.onNotifytMatchPlayerInfo,data);
    }

    private onResponseRankDetail(data:any){
        console.log("排行榜详情:",data)
        this.notify(this.Delegate.onResponseRankDetail,data);
    }

    private onRequestGameRecrodList(data:any){
        console.log("请求游戏记录列表:",data)
        this.notify(this.Delegate.onRequestGameRecrodList,data);
    }

    
    private onNotifyMatchTime2(data:any){
        console.log("onNotifyMatchTime2 倒计时2:",data)
        matchData.getInstance().matchTimeData = data
        this.notify( this.Delegate.onNotifyMatchTime2, data );
    }

    private onNotifyMatchTime(data:any){
        console.log("onNotifyMatchTime 倒计时:",data)
        matchData.getInstance().matchTimeStage = data
        this.notify( this.Delegate.onNotifyMatchTime, data );
    }

    private onServerBroadcastPlayerScore( data : IPlayerScore[]){
        console.log("广播用户积分:",data)
        this.notify(this.Delegate.onServerBroadcastPlayerScore,data);
        matchData.getInstance().setPlayerScore(data);
    }
    private onBroadcastMatchStageInfo( data : IMatchStageInfo){
        console.log("广播赛制信息:",data)
    }
    private onResponseMatchDjReconnect( data : any){
        console.log("onResponseMatchDjReconnect:",data)
        matchData.getInstance().setMatchId(data.readMatchId);
        this.notify(this.Delegate.onResponseMatchDjReconnect,data);
    }
    private onResponseMatchDingJuMatchOver( data : any){
        console.log("onResponseMatchDingJuMatchOver:",data)
    }
    private onResponseMatchDingJuRoundOver( data : any){
        console.log("onResponseMatchDingJuRoundOver 轮结束，通知其他桌子还在比赛:",data)
        data.timeStamp = Date.now()
        matchData.getInstance().matchRoundOverInfo = data
        this.notify(this.Delegate.onResponseMatchDingJuRoundOver, data);
    }
    private onResponseMatchDingJuInfo( data : IMatchDingJuInfo){
        console.log("定局房间信息:",data);
        matchData.getInstance().setDingJuInfo(data);
        this.notify(this.Delegate.onResponseMatchDingJuInfo,data);
    }
    private onResponseMatchDingJuMatchContinue( data : any){
        console.log("onResponseMatchDingJuMatchContinue:",data)
        this.notify(this.Delegate.onResponseMatchDingJuMatchContinue, data)
    }
    private onResponseMatchDingJuMatchOverReward( data : any){
        console.log("比赛结束的发奖:",data);
        this.notify(this.Delegate.onResponseMatchDingJuMatchOverReward,data);
    }
    private onResponseDingJuSaiKickUser( data : any){
        console.log("onResponseDingJuSaiKickUser:",data)
    }

    //scoreWays  。  0表示要显示几胜几负，1表示显示 得分(小分)
    //得分：番的倍数，可以理解为不乘底注。   积分：小分，来源输赢x底注。 排行得分相同则比较积分
    private onNotifyMatchProcessConfig( data : any){
        console.log("比赛进度配置:", data.processConfig);
        matchData.getInstance().setProcessConfig(data.processConfig);
    }
    private onResponseDingshiTableInfo( data : IDingshiTableInfo){
        console.log("排名信息:", data);
        this.notify(this.Delegate.onResponseDingshiTableInfo,data);
        matchData.getInstance().setTableInfo(data);
    }
    private onResponseDingshiStageInfo( data : IDingshiStageInfo){
        console.log("阶段消息:", data);
    }

    private onResponseDingshiWaitTable( data : IDingshiWaitTable){
        console.log("等待配桌:", data);
        this.notify(this.Delegate.onResponseDingshiWaitTable,data);
        matchData.getInstance().setWaitTable(data);
    }
    private onResponseDingshiBaseInfo( data : IDingshiBaseInfo){
        console.log("底注增长信息:", data);
    }
    private onResponseDingshiUserPromotion( data : any){
        console.log("玩家晋级进入等待界面:",data)
        data.timeStamp = Date.now()
        matchData.getInstance().userPromotionData = data
        this.notify(this.Delegate.onResponseDingshiUserPromotion, data);
    }

    
    private onGetSponsorMatch( data : any){
        this.notify(this.Delegate.onGetSponsorMatch,data);
        // console.log("onGetSponsorMatch:",data)
        matchData.getInstance().setMatchList(data.info.sponsorlist);
        SceneManager.checkAutoLoginGame();
    }

    private onResponseMatchDetail( data : any){
        matchData.getInstance().setMatchDetailData(data.info);
        this.notify(this.Delegate.onResponseMatchDetail,data);
    }

    private onResponseData( data : any){
        this.notify(this.Delegate.onResponseData,data);
    }


    private onResponseStatisticsData( data : any){
        this.notify(this.Delegate.onResponseStatisticsData,data);
    }

    private onGetMatchSponsorAwardRecordCallback( data : any){
        // console.log("详情:",data)
        this.notify(this.Delegate.onGetMatchSponsorAwardRecord,data);
    }

    private onGetEndSponsorMatchListCallBack( data : any){
        // this.notify(this.Delegate.onGetEndSponsorMatchList,data);
        // console.log("已结束的比赛:",data)

        // if(data.info.sponsorlist.length == 0)
        //     return

        // let ddd = data.info.sponsorlist[0];

        // this.requestMatchAwardDetail(ddd.id,ddd.stime);
    }

    private onGetOnlinePeople(data:any){
        this.notify(this.Delegate.onGetOnlinePeople,data);
    }

    private onResponseJionDingjusai(data:IJoinDingjusai){
        matchData.getInstance().setMatchId(data.matchId);
        this.notify(this.Delegate.onResponseJionDingjusai,data);
        console.log("报名成功进入等待:",data)
    }

    private onResponseJionDingjusaiFail(data:any){
        this.notify(this.Delegate.onResponseJionDingjusaiFail,data);
        console.log("报名失败:",data)
    }

    private onResponseDingshiSignUpState(data:any){
        this.notify(this.Delegate.onResponseDingshiSignUpState,data);
        console.log("onResponseDingshiSignUpState:",data)
    }

    private onResponseUpdatePeoleCount(data:any){
        this.notify(this.Delegate.onResponseUpdatePeoleCount,data);
        console.log("更新人数:",data)
    }

    private onResponseMatchDingJuMatchStart(data:IMatchStart){
        console.log("比赛开始:",data.matchId,data.waitTime)
        // matchData.getInstance().setMatchId(data.matchId);
        this.notify(this.Delegate.onResponseMatchDingJuMatchStart,data);
    }

    private onResponseWithDraw(data:any){
        this.notify(this.Delegate.onResponseWithDraw,data);
        console.log("onResponseWithDraw:",data)
    }

    private onResponseWithDrawError(data:any){
        this.notify(this.Delegate.onResponseWithDrawError,data);
        console.log("onResponseWithDrawError:",data)
    }

    private onNotifyQuitPrompt(){
        // ToastManager.showToast('退赛提示！！！');
        console.log("退赛提示！！！:")
    }

    public requestMatchBasicInfo(matchId){
        // console.log('请求比赛基础信息:',matchId)
        kSocketManager.sendMsg(PhpSocketCmd.PHP_REQUEST_MATCH_BASIC,{matchid:matchId})
    }

    public requestContinueMatchInfo(){
        // console.log('获取保存了进度的比赛信息:')
        kSocketManager.sendMsg(PhpSocketCmd.PHP_CONTINUE_MATCH_INFO,{mid:kUserInfoData.getUserId()})
    }

    //获取比赛列表
    public requestPhpGetSponsorList(){
        kSocketManager.sendMsg(PhpSocketCmd.PHP_MATCH_GET_SPONSOR_LIST,{});
    }

    //报名比赛
    public enrollMatch(matchRoomId:number){
        let data:any = {}
        data.specialType = 0;
        data.key = "55ff85e777d50680fb52935076d7e55b";
        data.matchentrycode = '';
        data.flag = 0;
        data.matchOnlookerType = 1;
        data.uid = kUserInfoData.getUserId();
        data.userInfo = JSON.stringify(kUserInfoData.getUserInfo());
        data.matchRoomId = matchRoomId;
        kSocketManager.sendMsg(MatchSocketCmd.MATCH_DINGJU_RQUEST_SIGHUP,data);
    }

    public requestMatchDetail( matchId:number ){
        let param = {matchid : matchId, matchstatus : 0}
        kSocketManager.sendMsg(PhpSocketCmd.PHP_REQUEST_MATCH_DETAIL,param);
    }

    public requestMatchAwardDetail( matchId:number , startTime:number){
        let param = {matchId : matchId, startTime : startTime || 0}
        // console.log('请求比赛奖励详情:',param)
        kSocketManager.sendMsg(PhpSocketCmd.PHP_MATCH_GET_SPONSORAWARD_RECORD,param);
    }

    public requestEndSponsorMatchList( sponsorId:number , sponsorPos:number){
        let param = {sponsorId : sponsorId, sponsorPos : sponsorPos || 0}
        kSocketManager.sendMsg(PhpSocketCmd.PHP_MATCH_GET_ENDSPONSORMATCH,param);
    }

    public requestGameRecrodList(matchId:number){
        let param = {matchid : matchId}
        kSocketManager.sendMsg(MatchSocketCmd.SC_CMD_GET_PLAY_RECORD_LIST,param);
    }

    
    public requestExitWaiting(matchId:number){
        let param = {matchid : matchId}
        kSocketManager.sendMsg(MatchSocketCmd.CLIENT_CMD_USER_LOGOUT_MATCH,param);
    }

    public requestRevive(propType:number, isRevived:boolean){
        let data = {
            flag : isRevived ? 1 : 0,
            prop_type : propType,
        };
        kSocketManager.sendMsg(MatchSocketCmd.MATCH_REVIVE_REQUEST,data);
    }

    

}

export const kMatchDataInterface = matchDataInterface.getInstance()

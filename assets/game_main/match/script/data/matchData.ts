import { _decorator, Component, Node } from 'cc';
import { IDingshiTableInfo, IDingshiWaitTable, IMatchDetail, IMatchDingJuInfo, IPlayerScore } from './matchConst';
const { ccclass, property } = _decorator;

@ccclass('matchData')
export class matchData {
    private static m_instance: matchData;

    constructor(){}

    private m_matchId:number = null;
    private m_processConfig:any = null;
    private m_playerScore:IPlayerScore[] = [];
    private m_matchList:any[] = [];
    private m_dingJuInfo:IMatchDingJuInfo = null;//定局房间信息
    private m_matchDetailData:IMatchDetail = null;
    private m_waitTable:IDingshiWaitTable = null;
    private m_tableInfo:IDingshiTableInfo = null;
    private m_matchTimeData: any = null;
    private m_matchTimeStage: any = null;
    private m_matchRoundOverData: any = null;
    private m_userPromotionData: any = null;

    public static getInstance():matchData{
        if(matchData.m_instance == null){
            matchData.m_instance = new matchData();
        }
        return matchData.m_instance;
    }

    public static releaseInstance(){
        console.log("matchData releaseInstance",!!matchData.m_instance);
        if(matchData.m_instance){
            matchData.m_instance = null;
        }
    }

    public setMatchId( m_match: number ){
        this.m_matchId = m_match;
    }

    public getMatchId(){
        return this.m_matchId;
    }


    public setProcessConfig( config:any )
    {
        this.m_processConfig = config;
    }

    public getProcessConfig(){
        return this.m_processConfig;
    }

    public setPlayerScore( data: IPlayerScore[]){
        this.m_playerScore = data;
    }

    public getPlayerScore():IPlayerScore[]{
        return this.m_playerScore;
    }

    public setMatchList(data:any[]){
        this.m_matchList = data;
    }

    public getMathInfoById( id:number ){
        let matchInfo =  this.m_matchList.find(item => item.id == id)
        return matchInfo || {};
    }


    public setDingJuInfo( data:IMatchDingJuInfo ){
        this.m_dingJuInfo = data;
    }

    public getDingJuInfo():IMatchDingJuInfo{
        return this.m_dingJuInfo;
    }

    public setMatchDetailData( data:IMatchDetail ){
        this.m_matchDetailData = data;
    }

    public getMatchDetailData(){
        return this.m_matchDetailData;
    }


    public setWaitTable( data:IDingshiWaitTable ){
        this.m_waitTable = data;
    }
    
    public getWaitTable():IDingshiWaitTable{
        return this.m_waitTable;
    }

    public setTableInfo( data:IDingshiTableInfo ){
        this.m_tableInfo = data;
    }

    public getTableInfo():IDingshiTableInfo{
        return this.m_tableInfo;
    }

    set matchTimeStage( data: any ) {
        this.m_matchTimeStage = data
    }

    get matchTimeStage(): any {
        return this.m_matchTimeStage
    }

    set matchTimeData( data: any) {
        this.m_matchTimeData = data
    }

    get matchTimeData(): any {
        return this.m_matchTimeData
    }

    set matchRoundOverInfo( data: any ) {
        //0x0B13
        this.m_matchRoundOverData = data
    }

    get matchRoundOverInfo(): any {
        return this.m_matchRoundOverData
    }

    set userPromotionData( data: any) {
        //0x0B51
        this.m_userPromotionData = data
    }

    get userPromotionData(): any {
        return this.m_userPromotionData
    }

}



import { _decorator, Component, Node, Label, RichText, Color, Button, NodeEventType } from 'cc';
import { BasePopup } from 'common/base/BasePopup';
import { kMatchDataInterface } from '../../../match/script/data/matchDataInterface';
import { IHeadList, IMatchDetail, IRankDetail, IRankDetailItem, IRoundListInfo } from '../../../match/script/data/matchConst';
import { matchData } from '../../../match/script/data/matchData';
import { matchInfoPannel } from './matchInfoPannel';
import { PopupManager } from 'common/base/PopupManager';
import { PopupId } from 'common/data/config/PopupConfig';
const { ccclass, property } = _decorator;

@ccclass('matchPromoteWaiting')
export class matchPromoteWaiting extends BasePopup {

    @property( {type: Node} )
    public n_title: Node = null

    @property( {type: Button} )
    public btn_back: Button = null

    @property( {type: Node} )
    public n_waiting: Node = null

    @property( {type: matchInfoPannel} )
    public matchInfoPanel: matchInfoPannel | null = null;

    @property( {type: Label} )
    public lbl_suss: Label = null

    @property( {type: RichText} )
    public rich_currentRank: RichText = null

    @property( {type: RichText} )
    public rich_tips: RichText = null

    @property( {type: Label} )
    public lbl_time: Label = null

    @property( {type: Label} )
    public lbl_waiting: Label = null

    private s_stageName: string = '比賽'
    private b_chatInited: boolean = false
    private n_nextRoundCountdownTimestamp: number = null
    
    protected onLoad(): void {
        super.onLoad();
        kMatchDataInterface.setObserver(this);
        this.btn_back.interactable = false
        this.initWaitingInfo()
    }

    protected onDestroy(): void {
        super.onDestroy();
        kMatchDataInterface.clearObserver(this);
    }

    show(arg?: any): void {
        super.show(arg);
        this.matchInfoPanel.showPlayerRankLists();
        let match_detail = matchData.getInstance().getMatchDetailData();
        if(match_detail){
            this.matchInfoPanel.initDetail();
            this.initChatFloatingWindow()

        } else {
            let matchId = matchData.getInstance().getMatchId();
            if(!matchId){
                console.error("matchPromoteWaiting_show matchId is null")
                return
            }
            kMatchDataInterface.requestMatchDetail(matchId);
        }

        this.updateWaitingInfo()

    }

    update(deltaTime: number) {
        // console.log('matchPromoteWaiting_update', deltaTime)
    }

    // kMatchDataInterface
    public onResponseMatchDetail( data: any ) {
        this.initChatFloatingWindow()
    }

    // kMatchDataInterfaceb 0x0B9B
    public onNotifyMatchTime( data: any ) {
        this.updateWaitingTime()
    }

    // kMatchDataInterface 0x0B13
    public onResponseMatchDingJuRoundOver( data: any ) {
        this.updateWaitingInfo()
    }

    // kMatchDataInterface 0x0B51
    public onResponseDingshiUserPromotion( data: any ) {
        this.updateWaitingInfo()
    }

    updateWaitingTime() {
        let matchTimeStage = matchData.getInstance().matchTimeStage
        if( !matchTimeStage || matchTimeStage.timeType != 2)
            return

        this.rich_currentRank.node.active = false
        this.lbl_suss.node.active = true
        
        this.rich_tips.node.active = true
        this.rich_tips.string = `<color=#FFFFFF>當前<color=#20FF4A>${this.s_stageName}</c>已結束，即將進入下一輪</color>`

        this.lbl_time.node.active = true
        this.lbl_waiting.node.active = false
        this.unschedule(this.showWaitingTips)

        this.n_nextRoundCountdownTimestamp = matchTimeStage.timeOut * 1000 + Date.now()
        this.showNextRoundCountdown()
        this.schedule(this.showNextRoundCountdown, 0.5)
    }

    initWaitingInfo() {
        this.lbl_suss.node.active = false
        this.rich_currentRank.node.active = false
        this.rich_tips.node.active = false
        this.lbl_time.node.active = false
        this.lbl_waiting.node.active = false
    }

    updateWaitingInfo() {
        let matchRoundOverInfo = matchData.getInstance().matchRoundOverInfo
        let userPromotionData = matchData.getInstance().userPromotionData

        if( !matchRoundOverInfo && !userPromotionData )
            return

        let timeStamp1: number = 0
        if ( matchRoundOverInfo )
            timeStamp1 = matchRoundOverInfo.timeStamp

        let timeStamp2: number = 0
        if ( userPromotionData )
            timeStamp2 = userPromotionData.timeStamp2

        let data: any = timeStamp1 > timeStamp2 ? matchRoundOverInfo : userPromotionData
        // let isFinalRound: boolean = false
        // if ( data.matchStage != 1 )
        //     isFinalRound = data.roundCount == data.myPos

        let nameCfg: string[] = ['預賽', '複賽', '決賽']
        let roundsList: any[] = []
        if ( data.stageInfo && data.stageInfo.stageList )
            roundsList = this.mergeRoundList( data.stageInfo.stageList )

        let curStageName: string = '比賽'
        for ( let i in roundsList ) {
            let roundData = roundsList[i]
            if ( data.matchStage == roundData.stageType && data.myPos == roundData.roundCount ) {
                roundsList[i].status = 1
                curStageName = ( roundData.roundName || nameCfg[roundData.stageTurnType] ) + '階段'
            }
        }

        this.s_stageName = curStageName

        let notFinishTable = data.notFinishTable ? data.notFinishTable : 1
        this.updateWaitingTips(curStageName, notFinishTable, data)
    }

    private mergeRoundList( stageInfo: any[] ): any[] {
        let roundList: any[] = []
        let finalPromotionNum: number = 0
        let stageCount = stageInfo.length
        for ( let i in stageInfo ) {
            let stageItem = stageInfo[i]
            let stageType = stageItem.stageType ? stageItem.stageType : 1
            let stageTurnType = stageItem.stageTurnType ? stageItem.stageTurnType : 1
            let stageIndex = parseInt(i) + 1
            if ( stageItem.roundList ) {
                let totalRound = stageItem.roundList.length
                for ( let k in stageItem.roundList) {
                    let roundData = stageItem.roundList[k]
                    roundData.stageType = stageType
                    roundData.stageTurnType = stageTurnType
                    roundData.showRound = totalRound > 1
                    roundList.push(roundData)
                    let currentRound = parseInt(k) + 1
                    if ( stageCount == stageIndex && currentRound == totalRound )
                        finalPromotionNum = roundData.promotionNumber
                }
            }
        }

        let tempData: any = {
            stageType: 0,
            myPos: 0,
            promotionNumber: finalPromotionNum,
            totalStr: '<color = #f0cf97>等待中...</color>',
        }
        roundList.push(tempData)

        return roundList
    }

    private updateWaitingTips( stageName: string, notFinishTable: number, data: any ) {
        this.lbl_suss.node.active = false
        console.log('albert_trace_updateWaitingTips', data)
        this.rich_currentRank.node.active = true
        this.rich_currentRank.string = `<color=#FFFFFF>排名前${data.promotionNum}可晉級： 當前<color=#FFF444>${data.rank}</c>/${data.curPlayerCount}</color>`
        
        this.rich_tips.node.active = true
        this.rich_tips.string = `<color=#FFFFFF>當前<color=#20FF4A>${stageName}</c>還<color=#20FF4A>${notFinishTable}</c>桌在比賽中，結束將進入下一輪</color>`
        // if ( data.matchStage == 5 ) {

        // }

        this.lbl_time.node.active = false
        this.lbl_waiting.node.active = true
        this.lbl_waiting.string = '請等待'
        this.schedule(this.showWaitingTips, 1)
    }

    showWaitingTips() {
        let now = Math.floor( Date.now() / 1000 )
        let postfix = ['', '.', '..', '...', '...']
        this.lbl_waiting.string = '請等待' + postfix[ now % 5 ]
    }

    showNextRoundCountdown() {
        let now = Date.now()
        if ( this.n_nextRoundCountdownTimestamp < now ) {
            this.unschedule(this.showNextRoundCountdown)
            return
        }

        this.lbl_time.string = Math.floor(( this.n_nextRoundCountdownTimestamp - Date.now() ) / 1000 ) + 's' 
    }

    initChatFloatingWindow() {
        if ( this.b_chatInited )
            return

        this.b_chatInited = true

        let data = matchData.getInstance().getMatchDetailData()
        PopupManager.showLayer(PopupId.MATCH_ROOM_CHAT,{
            prefabId:PopupId.MATCH_ROOM_CHAT,
            bundleName:'resources',
            prefabPath:"prefab/chat/roomChat",
            parent:this.node,
            data: data
         });
    }

    onResponseRankDetail(data: IRankDetail) {
        console.log("matchPromoteWaiting_onResponseRankDetail data =", data)
    }

    onBtn_click(event: any, data: string) {
        let name = event.target.name;

        switch (name) {
            case 'btn_back':
                this.hidden();
                break;
            case 'toggleBtn_0':
            case 'toggleBtn_1':
            case 'toggleBtn_2':
                // name = name.replace('toggleBtn_', "");
                // let index = Number(name);
                // // this.chooseToggle(index);
                break;
            default:
                break;
        }
    }

    onBtnShare_click( event: any, data: string ) {

    }
}



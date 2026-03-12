import { _decorator, Component, Node } from 'cc';
import { Head } from './Head';
import { kUserInfoData } from 'common/data/UserData/UserInfoData';
import { user } from '../../../../extensions/i18n/@types/editor/i18n/languages/en';
import { BaseView } from 'common/base/BaseView';
import { IPlayerInfo } from '../config/xgsszmjProtoInterface';
import { xgsszmjGameData } from '../data/xgsszmjGameData';
import { xgsszmjEvent } from '../config/xgsszmjEvent';
import { Prefab } from 'cc';
import { Utils } from 'framework/utils/Utils';
import { kMatchDataInterface } from '../../../game_main/match/script/data/matchDataInterface';
import { IMatchDingJuInfo, IPlayerScore } from '../../../game_main/match/script/data/matchConst';
import { matchData } from '../../../game_main/match/script/data/matchData';
const { ccclass, property } = _decorator;

@ccclass('gameHead')
export class gameHead extends BaseView {

    private _headArr: Head[] = [];

    private prafab_text:Prefab = null;
    private prafab_emoj:Prefab = null;

    initEvents(): void {
        this._eventFuncMap = {}
        this._eventFuncMap[xgsszmjEvent.SHOW_HEAD_ZHUANG] = [this.setZhuang,this];
        this._eventFuncMap[xgsszmjEvent.UPDATE_USER_MONEY] = [this.updateMoney,this];
        this._eventFuncMap[xgsszmjEvent.MATCH_UPDATE_USER_SCORE] = [this.onServerBroadcastPlayerScore,this];
    }


    protected onLoad(): void {
        for(let i = 0; i<4; i++){
            let headNode = this.node.getChildByName("head"+i);
            if(headNode){
                this._headArr.push(headNode.getComponent(Head));
            }
        }
        // kMatchDataInterface.setObserver(this);
    }

    protected start(): void {
        
    }

    public reset(){
        for(let i = 0; i<this._headArr.length; i++){
            this._headArr[i].reset();
        }
    }

    public resetOthter(){
        for(let i = 1; i<this._headArr.length; i++){
            this._headArr[i].reset();
        }
    }

    public userReady( data ){
        // for(let i = 0 ; i<data.length; i++){
            // console.log("userReady:",data.userId)
            let user:Head = this.getUserById(data.userId);
            if(!user)
                return
            user.onHand();
        // }
    }

    public setZhuang(args:any){
        let seatId =  args[0];
        let cid = xgsszmjGameData.getInstance().getClientSeatId(seatId);
        this._headArr[cid].setZhung();
    }

    private updateMoney(args:any){
        let userId = args[0];
        let money = args[1];
        let user:Head = this.getUserById(userId);
        if(!user)
            return
        user.updateUserMoney(money);
    }

    //取消所有玩家准备
    public cancelReady(){
        this._headArr.forEach(value => value.cancelReady())
    }

    private cancelZhuang(){
        this._headArr.forEach(value => value.cancelZhuang())
    }

    private cancelAi(){
        this._headArr.forEach(value => value.onRobot(false, false))
    }

    public cancelAllState(){
        this.cancelReady();
        this.cancelZhuang();
        this.cancelAi();
    }


    //获取定庄的位置
    public getBankZhuangNode(bankSeatId:number){
        let cid = xgsszmjGameData.getInstance().getClientSeatId(bankSeatId);
        let node = this._headArr[cid].getZhuangNode();
        return node;
    }

    


    //Ai
    public onPlayerAi( data:any){
        let userId = data.userId;
        let isAi = data.isAi;
        let isMatch = data.isMatch
        let user:Head = this.getUserById(userId);
        user.onRobot(isAi, isMatch);
    }


    public userJoin(index:number,playerInfo?:any){
        playerInfo = playerInfo || {};
        let userInfo = playerInfo.userInfo || {}

        if(typeof userInfo == 'string')
            userInfo = JSON.parse(userInfo);

        userInfo.userId = playerInfo.userId || playerInfo.mid;
        if(index == 0){
            userInfo.nickName = kUserInfoData.getNickname();
            userInfo.money = kUserInfoData.getMoney();
            userInfo.avatar_s = kUserInfoData.getAvatar_s();
            userInfo.userId = kUserInfoData.getUserId();
        }
        this._headArr[index].reset();
        this._headArr[index].active();
        this._headArr[index].initPlayerInfo(playerInfo);
        this._headArr[index].initUserInfo(userInfo);
    }

    public userLogout( mid:number ){
        let user:Head = this.getUserById(mid);
        if(!user)
            return
        user.active(false);
    }

    private getUserById( userId:number ):Head{
        let head:Head = null;
        for(let i = 0; i<this._headArr.length; i++){
            if(this._headArr[i].getUserId() == userId)
                return this._headArr[i];
        }
        return head;
    }

    async showChatText( userId:number , msg:string ){
        let user:Head = this.getUserById(userId);
        if(!user)
            return
        if(!this.prafab_text){
            this.prafab_text = await Utils.loadPrefabAsync('resources',"prefab/chat/chatText");
            this.prafab_text.addRef();
        }
        user.showChatText(msg,this.prafab_text);
    }

    async showChatEmoj( userId:number , faceValue:number , vipType:number){
        let user:Head = this.getUserById(userId);
        if(!user)
            return
        if(!this.prafab_emoj){
            this.prafab_emoj = await Utils.loadPrefabAsync('resources',"prefab/chat/chatEmoj");
            this.prafab_emoj.addRef();
        }
        user.showChatEmoj(faceValue,vipType,this.prafab_emoj);
    }

    public onServerBroadcastPlayerScore(){
        let info = matchData.getInstance().getDingJuInfo();
        if(!info)
            return

        let userList = info.userList;

        let cfg = matchData.getInstance().getProcessConfig();
        let scoreWays: number = cfg.stageList[0].scoreWays;

        // console.log("hhhhhhhhhonServerBroadcastPlayerScore:",userList,scoreWays)
        
        userList.forEach( pScore => {
            let user:Head = this.getUserById(pScore.mid);
            if(user){
                let sc = scoreWays ? pScore.userInfo.win : pScore.score;
                user.setMatchScore(sc);
            }
        })
    }

    protected onDestroy(): void {
        super.onDestroy();
        // kMatchDataInterface.clearObserver(this);
        this.prafab_text?.decRef();
        this.prafab_emoj?.decRef();
    }

}



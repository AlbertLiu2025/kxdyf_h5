import { SpriteFrame } from 'cc';
import { Sprite } from 'cc';
import { Prefab } from 'cc';
import { instantiate } from 'cc';
import { Label } from 'cc';
import { _decorator, Component, Node } from 'cc';
import { BaseView } from 'common/base/BaseView';
import { Utils } from 'framework/utils/Utils';
import { Vec3 } from '../../../../extensions/gen-hotupdate-resources/@types/packages/scene/@types/public';
import { v3 } from 'cc';
import { EDESK_DIRECT } from '../config/xgsszmjConst';
import { xgsszmjScene } from '../xgsszmjScene';
import { find } from 'cc';
import { matchData } from '../../../game_main/match/script/data/matchData';
import { chatText } from 'modules/chat/chatText';
import { chatEmoj } from 'modules/chat/chatEmoj';
const { ccclass, property } = _decorator;

@ccclass('Head')
export class Head extends BaseView {

    private _monenyLabel:Label = null;
    private _nameLabel:Label = null;
    private _headSprite:Sprite = null;
    private _handNode:Node = null;
    private _robotNode:Node = null;
    private _matchAIFrame:Node = null;
    private _userId:number;
    private _zhuangNode:Node = null;
    private deskDirection:EDESK_DIRECT;

    private _matchScore:Label = null;
    private m_sceneCtrl:xgsszmjScene = null;
    
    private _userinfo:any = null;

    onLoad() {
        let name = this.node.name;
        name = name.replace("head","");
        this.deskDirection = Number(name);

        this._headSprite = this.node.getChildByName("head").getChildByName("spHeadFrame").getComponent(Sprite);
        this._robotNode = this.node.getChildByName("head").getChildByName("robotFrame");
        this._matchAIFrame = this.node.getChildByName("head").getChildByName("matchAIFrame");
        this._monenyLabel = this.node.getChildByName("inffoBg").getChildByName("coin").getComponent(Label);
        this._nameLabel = this.node.getChildByName("inffoBg").getChildByName("name").getComponent(Label);
        this._handNode = this.node.getChildByName("hand");
        this._zhuangNode = this.node.getChildByName("zhuang");
        this._matchScore = this.node.getChildByName("inffoBg").getChildByName("match_score").getComponent(Label);
        this.m_sceneCtrl = find('Canvas/gameLayer').getComponent(xgsszmjScene);
        this.reset();
    }

    update(deltaTime: number) {
        
    }

    active( isActive:boolean = true ){
        // console.warn('head__active')
        this.node.active = isActive;
    }

    reset(){
        // console.warn('head__reset')
        this._handNode.active = false;
        this._robotNode.active = false;
        this._zhuangNode.active = false;
        this.node.active = false;
    }


    setMatchScore( score:number ){
        this._matchScore.string = score + ' 分';
    }

    setZhung(){
        this._zhuangNode.active = true;
    }

    cancelZhuang(){
        this._zhuangNode.active = false;
    }

    getZhuangNode(){
        return this._zhuangNode;
    }

    cancelReady(){
        this._handNode.active = false;
    }

    onRobot( isAi:boolean, isMatch:boolean ){
        this._robotNode.active = isAi && !isMatch;
        this._matchAIFrame.active = isAi && isMatch;
    }

    initPlayerInfo( plyerInfo:any ){
        if(plyerInfo.isReady){
            this.onHand();
        }
    }

    initUserInfo( userInfo : any){
        userInfo = userInfo || {}
        this._userinfo = userInfo;
        this._userId = userInfo.userId || 0;
        this._nameLabel.string = userInfo.nickName || "";
        this._monenyLabel.string =  Utils.skipMoney( userInfo.money || 0 , false , false , ["萬","億"] )
        // console.log("this._headSprite,userInfo.remoteUrl:",this._headSprite,userInfo.remoteUrl)
        Utils.loadHeadUrl(this._headSprite,userInfo.avatar_s || "")

        let isMatch = this.m_sceneCtrl.m_sceneLaunchData.isMatch;
        console.log("this._userIdthis._userId:",this._userId,isMatch)
        this._nameLabel.node.active = !isMatch;
        this._monenyLabel.node.active = !isMatch;
        this._matchScore.node.active = isMatch;

        if(isMatch)
        this.initMatchInfo()      
    }

    onHand(){
        this._handNode.active = true;
    }

    getUserId(){
        return this._userId;
    }

    updateUserMoney(money:number){
        let newMoney = this._userinfo.money += money;
        this._monenyLabel.string = Utils.skipMoney( newMoney || 0 , false , false , ["萬","億"] )
    }

    initMatchInfo(){
        let data = matchData.getInstance().getPlayerScore();
        for(let i=0; i<data.length; i++){
            if(data[i].mid == this._userId){
                this.setMatchScore(data[i].score);
                break
            }
        }
    }

    showChatText( msg:string , prefab:Prefab){
        const interval = 150;
        const PosArr = [v3(0,interval,0),v3(-interval,0,0),v3(0,-interval,0),v3(interval,0,0)];
        let node = instantiate(prefab);
        node.parent = this.node;
        node.position = PosArr[this.deskDirection];
        node.getComponent(chatText).show(msg);
    }

    showChatEmoj( faceValue:number , vipType:number , prefab:Prefab){
        const interval = 100;
        const PosArr = [v3(0,interval,0),v3(-interval,0,0),v3(0,-interval,0),v3(interval,0,0)];
        let node = instantiate(prefab);
        node.parent = this.node;
        node.position = PosArr[this.deskDirection];
        node.getComponent(chatEmoj).show(faceValue,vipType);
    }
}



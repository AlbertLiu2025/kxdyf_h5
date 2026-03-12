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
import { EDESK_DIRECT } from '../config/xgpghmjConst';
import { xgsszmjScene } from '../../../xgsszmj/script/xgsszmjScene';
import { find } from 'cc';
import { xgpghmjScene } from '../xgpghmjScene';
import { chatText } from 'modules/chat/chatText';
import { chatEmoj } from 'modules/chat/chatEmoj';
const { ccclass, property } = _decorator;

@ccclass('Head')
export class Head extends BaseView {

    private deskDirection:EDESK_DIRECT;
    private _monenyLabel:Label = null;
    private _nameLabel:Label = null;
    private _headSprite:Sprite = null;
    private _handNode:Node = null;
    private _robotNode:Node = null;
    private _userId:number;
    private _zhuangNode:Node = null;
    private _matchScore:Label = null;
    private _userinfo:any = null;
    private m_sceneCtrl:xgpghmjScene = null;

    onLoad() {
        let name = this.node.name;
        name = name.replace("head","");
        this.deskDirection = Number(name);

        this._headSprite = this.node.getChildByName("head").getChildByName("spHeadFrame").getComponent(Sprite);
        this._robotNode = this.node.getChildByName("head").getChildByName("robotFrame");
        this._monenyLabel = this.node.getChildByName("inffoBg").getChildByName("coin").getComponent(Label);
        this._nameLabel = this.node.getChildByName("inffoBg").getChildByName("name").getComponent(Label);
        this._matchScore = this.node.getChildByName("inffoBg").getChildByName("match_score").getComponent(Label);
        this._handNode = this.node.getChildByName("hand");
        this._zhuangNode = this.node.getChildByName("zhuang");
        this.m_sceneCtrl = find('Canvas/gameLayer').getComponent(xgpghmjScene);
        this.reset();
    }

    active( isActive:boolean = true ){
        this.node.active = isActive;
    }

    reset(){
        this._handNode.active = false;
        this._robotNode.active = false;
        this._zhuangNode.active = false;
        this.node.active = false;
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

    onRobot( isAi:boolean ){
        this._robotNode.active = isAi;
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
        this._nameLabel.node.active = !isMatch;
        this._monenyLabel.node.active = !isMatch;
        this._matchScore.node.active = isMatch;

        // console.log("this._userIdthis._userId:",this._userId)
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



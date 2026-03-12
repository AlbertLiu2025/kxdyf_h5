import { assetManager, log ,Node} from "cc";
import { Component, _decorator, director, native, sys ,sp} from "cc";
import { DEBUG, DEV, HTML5, NATIVE } from "cc/env";
import { HttpCmd } from "common/net/Http/HttpCmd";
import { NetManager } from "common/net/Http/NetManager";
import { Utils } from "framework/utils/Utils";
import { HttpResultData } from "common/net/Http/HttpResultData";
import { HttpData } from "common/net/Http/HttpData";

import { EventDispatcher } from "framework/event/EventDispatcher";
import { LogicEvent } from "common/event/LogicEvent";
import { GameType, LANDER_TYPE } from "common/consts/ServerConst";
import { gAccountData } from "common/data/AccountData/AccountData";
import { AccountDataManager } from "common/data/AccountData/AccountDataManager";
import { tween } from "cc";
// import { AudioConfig } from "common/config/AudioConfig";
import { SpriteFrame } from "cc";
import { PopupManager } from "common/base/PopupManager";
import { PopupId } from "common/data/config/PopupConfig";
import { LoginPop } from "modules/login/view/pop/LoginPop";
import { ResLoader } from "framework/utils/ResLoader";
import { setDisplayStats } from "cc";
import { LoadingManager } from "common/manager/LoadingManager";
import { kLoginLogic, LoginLogic } from "modules/login/control/loginLogic";
import { UpdateLoading } from "../../hotupdate/scripts/UpdateLoading";
import { Platform } from "common/data/Platform";
import AppConst, { EAppEnvironment, G_GameInfo } from "common/config/AppConst";
import { EditBox } from "cc";
import { profiler } from "cc";
import { AudioMgr } from "common/base/audioManager";
import { loginMain } from "modules/login/view/script/loginMain";
import { kLoginDataInterface } from "modules/login/data/LoginDataInterface";
import { kGameData } from "common/data/UserData/GameData";
import { SceneManager } from "common/base/SceneManager";
import { kSocketManager, SocketManager } from "framework/net/socket/SocketManager";

// import { SocketManager } from 'framework/net/socket/SocketManager';

//加载facebookSdk
// (function(d, s, id){
//     var js, fjs = d.getElementsByTagName(s)[0];
//     if (d.getElementById(id)) {return;}
//     js = d.createElement(s); js.id = id;
//     js.src = "https://connect.facebook.net/en_US/sdk.js";
//     fjs.parentNode.insertBefore(js, fjs);
//     console.log("加载facebookSdk-js");
//   }(document, 'script', 'facebook-jssdk')
// );

const { ccclass, property } = _decorator;

@ccclass('Loading')
export class Loading extends Component {
    startTime: number;
    @property(sp.Skeleton)
    loadingAni: sp.Skeleton = null!;

    @property(UpdateLoading)
    tsUpdateLoading:UpdateLoading = null;

    @property(Node)
    n_testNode: Node = null;

    @property(EditBox)
    e_testEdit: EditBox = null;


    private _hasLogin = false;
    private _hasPlayedAniEnd = false
    private _hasCallChangeScene = false
    private _hasGetBoyaaLimited = false

    called: boolean;

    private m_loginPop:loginMain = null;

    onLoad() {
        // console.log('-----------------Loading');
        
        EventDispatcher.register(LogicEvent.LOGIN_SUCCESS, this.onLoginSuccess, this);
        this.init();
        if (NATIVE && sys.isMobile) {
            let content = native.fileUtils.getStringFromFile("GIT_VER")
            console.warn("current git version", content)
        }
        this.startTime = Utils.time()

        this.n_testNode.active = false
        if(this.n_testNode.active){
            let testAccount = sys.localStorage.getItem('testAccount')
            if(testAccount){
                this.e_testEdit.string = testAccount;
            }
        }

        // profiler.showStats();
    }

    onDestroy() {
        EventDispatcher.unregister(LogicEvent.LOGIN_SUCCESS,this.onLoginSuccess,this);
    }

    start() {
        // log('-----------------start');
        AudioMgr.getInstance().init();

        // let islogout = kLoginDataInterface.getIsLogout();
        // if(islogout){
        //     this._hasPlayedAniEnd = true;
        //     this.loadLogin();
        //     return
        // }

        this.playStartAni();
    }

    playStartAni(){
        tween(this.node)
        .delay(1.0)
        .call(()=>{
           // assetManager.loadBundle('login', function (err, bundle) {
           //     log('login')
           //     if (err) {
           //         return console.error(err);
           //     }
           //     this.loadLogin()
           // }.bind(this));
        })
        .delay(0.5)
        .call(()=>{
           this._hasPlayedAniEnd = true
        })
        .start()

    //    if(SocketManager.getInstance()){
    //        SocketManager.releaseInstance();
    //    }
    //    SocketManager.getInstance().init();

    //    if( LoginLogic.getInstance()){
    //        LoginLogic.releaseInstance();
    //    }
    //    LoginLogic.getInstance();

        this.loadingAni.clearTracks()
        this.loadingAni.setBonesToSetupPose()
        this.loadingAni.setAnimation(0,"animation",false)
         this.loadingAni.setCompleteListener((_x: sp.spine.TrackEntry) => {
            // log('this.loadingAni.setCompleteListener',_x.trackIndex)

            if(_x.trackIndex == 0 )
            {
               tween(this.node)
               .delay(0.01)
               .call(()=>{
                   this.loadingAni.setAnimation(1,"animation2",true)
               })
               .start()
                //this.loadingAni.setAnimation(1,"animation2",true)
            }

            if(_x.trackIndex == 1 ){
                this.loadLogin();
            }
        
          })
       // this.loadingAni?.setAnimation(1,"animation2",true)
    }

    onLoginSuccess(){
        this._hasLogin = true;
    }

    protected update(detal: number){
        let isUpdateEnd = this.tsUpdateLoading.getIsUpdateEnd();
        if(this._hasPlayedAniEnd && this._hasLogin && !this.called && isUpdateEnd) {
            this.changeScene()
            this.called = true
        }
    }

    async init() {
        console.log("isDebug", DEBUG)
        console.log("isDev", DEV)

        setDisplayStats(false);
        // AudioConfig.initConfig();

        LoadingManager.showLoading()
        LoadingManager.hideLoading(true)

        kSocketManager.openSocket();

		// assetManager.loadBundle('CommonRes', function (err, bundle) {
        //     log('load CommonRes')
        //     if (err) {
        //         return console.error(err);
        //     }
        //     bundle.loadDir("card", SpriteFrame, (err, data)=>{
        //         data.forEach((sp)=>{
        //             ResLoader.getInstance().addAsset(`CommonRes@card/${sp.name}/spriteFrame`, sp,bundle, "CommonRes")
        //         })
        //     })
        //     LoadingManager.showLoading()
        //     LoadingManager.hideLoading(true)
        // });

        // assetManager.loadBundle('accountTop', function (err, bundle) {
        //     log('load accountTop')
        //     if (err) {
        //         return console.error(err);
        //     }
        // });

       

        
        // AccountDataManager.init()
        // AccountDataManager.requestAutoLogin(()=>{
        //     this._hasLogin = true;

        // });

        // AccountDataManager.requestBoyaaLimited(()=>{
        //   this._hasGetBoyaaLimited = true
        // });
    }
    
    async loadLogin(){
        let isHas = PopupManager.isShowing(PopupId.LOGIN_MAIN);
        // console.log("loadLogin_is_showing....:",isHas)
        if(!isHas){
            await PopupManager.show(PopupId.LOGIN_MAIN) as loginMain;
        }
    }

    changeScene(){

        let roomID = null;
        if(sys.isBrowser){
            let urlParams = new URLSearchParams(window.location.search)
            roomID = Number(urlParams.get("roomID"))
            urlParams.delete("roomID")
            console.log("changeScene", window.location.pathname)
            history.replaceState("", "", window.location.origin + window.location.pathname+ "?" + urlParams.toString())
            gAccountData.traceData= {roomID:roomID}
        }
        if(!this._hasCallChangeScene){
            this._hasCallChangeScene = true
            if (gAccountData.inGame == GameType.GAME_TEXAS && gAccountData.tid != 0) {
                this.toRoom(gAccountData.tid);
            } else if(gAccountData.inGame == GameType.GAME_XCRASH) {
                this.toXCrash();
            } else if(roomID) {
                gAccountData.traceData= null
                this.toRoom(roomID)
            }else{
                this.toHall()
            }
        }

        // SceneManager.checkAutoLoginGame();

        // let loginMain = PopupManager.getLayer(PopupId.LOGIN_MAIN) as loginMain
        // loginMain && loginMain.hidden();

    }

    toRoom(tid: number) {
        EventDispatcher.dispatch(LogicEvent.ENTER_ROOM,{landType:LANDER_TYPE.Normal, roomID:tid})
    }

    toXCrash() {
        EventDispatcher.dispatch(LogicEvent.ENTER_XCRASH,{})
    }

    toHall() {
        EventDispatcher.dispatch(LogicEvent.ENTER_HALL)
    }

    onBtn_testAccountEdit(event){
        let str = this.e_testEdit.string;
        if(str){
            Platform.setTestDeviceID(str);
            kLoginLogic.requestAutoLogin();
            sys.localStorage.setItem('testAccount',str)
        }
    }

    onBtn_testAccount(event){
        let name = event.target.name;
        name = name.replace("Button_","");
        Platform.setTestDeviceID(name);
        kLoginLogic.requestAutoLogin();
    }
}
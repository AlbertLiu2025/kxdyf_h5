/**
 * Name = Platform
 * URL = db://assets/platform/Platform.ts
 * Time = Wed Apr 27 2022 14:05:27 GMT+0800 (中国标准时间)
 * Author = xueya
 * 平台管理
 */

import { error, sys } from "cc";
// import { AppEvent } from "../config/AppEvent";
// import { ClientInfo, GameConfig } from "../config/GameConfig";
// import { GConstants, StoreKey } from "../config/GameConstant";
// import { GameRes } from "../config/GameRes";
// import { GameTxt } from "../config/GameTxt";


// import { inf_LoginViewInfo } from "../slot/framework/InterfaceDefines";
// import { Logger } from "../slot/framework/log/Logger";
import { Utils } from "framework/utils/Utils";
import { Encrypt } from "framework/utils/Encrypto";
// import { Encrypt } from "../slot/framework/crypto/Encrypto";
// import { LocalStorage } from "../../../../../framework/localStorage/LocalStorage";
import { EventDispatcher } from "framework/event/EventDispatcher";


class _Platform {
    regWxNetWorkCallback(arg0: (res: any) => void) {
        throw new Error("Method not implemented.");
    }
	private static _instance = null;
	public static get instance(): _Platform {
		if (!this._instance || this._instance == null) {
			this._instance = new _Platform();
		}
		return this._instance;
	}
	//当前平台
	_currowPlatForm = sys.platform;
	//设备识别码
	_DeviceID = "";
	//系统信息
	_SystemInfo = null;
	//平台版本
	_platformVer: string = "";
	//sdk版本(基础库)
	_SDKVer: string = "";
	//客户端平台 (ios:iOS微信（包含 iPhone、iPad）android:Android微信 windows:Windows微信 mac:macOS微信)
	_platFormClient = null;
	//设备id
	_Guid = null;
	//物理网卡地址
	_Machineid = null;
	//物理网卡类型
	_MachineModel = null;
	//终端型号
	_PhoneModel = null;
	//终端设备号
	_IMSI = null;
	//_ICCID
	_ICCID = null;
	//imei
	_IMEI = null;
	//移动终端设备所使用的网络运营商(1:移动, 2:联通, 3:电信)
	_PhoneCardType = -1;
	//网络类型 1：wifi  2:2G  3:3G  4:4G  5:5G 6:未知 -1:未知或无网络
	_NetWorkType = -1;
	//信号强弱
	_NetWorkSignal = 3;

	/** 自定义分享好友信息 */
	//CustomShareFriendsInfo: __InterFace_WXSdk_OnShareAppMessage = null;
	/** 自定义分享朋友圈信息 */
	//CustomSharePYQInfo: __InterFace_WXSdk_OnShareTimeline = null;

	//微信登录code(失效后为空)
	WxLoginCode = null;
	//微信AccessToken
	WxAccessToken = null;
	/** 微信授权用户信息 0:未授权 1已授权 -1拒绝授权 */
	WxAuthSettingUserInfo = 0;
	/** 微信授权好友信息 0:未授权 1已授权 -1拒绝授权 */
	WxAuthSettingFriends = 0;
	/** 微信授权订阅信息 */
	WxAuthSettingSubscriptions = null;
	/** 微信授权按钮 */
	WxAuthSettingButton = null;
	/** 授权按钮的屏幕参数{pos:?,size:?,img:?,withCredentials:?} */
	WxAuthSettingButtonParam = null;
	canButtonAuth = false;
	/** 微信用户信息 */
	WxUserInfo = null;
	/** 平台用户登录的信息 */
	// PLogInfo: inf_LoginViewInfo = { access_token: null, openId: null, userinfo: null };
	/** 刘海屏高度 为0时代表没有 刘海屏比普通屏多20像素 */
	TopBarHeight = 0;
	/** 启动参数 */
	AppLaunchOptions = {};
	/** 显示时附带的参数 */
	AppEnterOptions = {};

	constructor() {
		console.log("***************************************")
		console.log("\\\\\\\\\\\\\\\平台初始化\\\\\\\\\\\\\\\\")
		console.log(`当前平台:\n      ${this._currowPlatForm}`)
		console.log(`系统信息:\n`)
		this.dump()
		console.log("\\\\\\\\\\\\\\\平台初始化\\\\\\\\\\\\\\\\")
		console.log("***************************************")
	}

	/** 初始化支持 */
	initBase() {
		switch (this._currowPlatForm) {
			case sys.Platform.WECHAT_GAME:
			case sys.Platform.DESKTOP_BROWSER:
				this.SystemInfo;
				this.Lang;
				this.PlatFormVersion;
				this.SDKVersion;
				this.ClientPlatform;
			default:
				this.SystemInfo;
				break;
		}
		this.DeviceID;
		this.getLaunchOptionsSync();
		this.getEnterOptionsSync();
	}

	setTestDeviceID( deviceID ){
		this._DeviceID = "testDeviceID_"+deviceID;
	}

	getUniqueDeviceId() {
		// localStorage.setItem('deviceId_id',"")
		let deviceId = localStorage.getItem('deviceId_id');
		if (!deviceId) {
		  deviceId = Math.random().toString(36).substr(2, 10) + new Date().getTime();
		  localStorage.setItem('deviceId_id', deviceId);
		}
		return deviceId;
	}
	/** 生成唯一设备识别码 */
	private _initDeviceID() {
		if(this._DeviceID)
			return
		let key = "DeviceID";
		let userAgent = navigator.userAgent;
		let screenResolution = window.screen.width + 'x' + window.screen.height;
        let timezoneOffset = new Date().getTimezoneOffset();
		let uniqueid = userAgent + screenResolution + timezoneOffset;
		// console.log("_initDeviceID==>device new Date().getTime()=", new Date().getTime())
		// console.log("_initDeviceID==>device timezoneOffset=", timezoneOffset)
		let str = this.getUniqueDeviceId();
		let str_1 = Utils.string_format("platform:{0} platformVer:{1} sdkVer:{2}", this._currowPlatForm, this._platformVer, this._SDKVer);

		this._DeviceID = Encrypt.base64_encode(str) + "_" //+ new Date().getTime();
		// LocalStorage.set(key, this._DeviceID);
		console.log("生成唯一设备识别码==>device =", this._DeviceID)
		console.log("_initDeviceID==>device uniqueid=", str)
	}

	/**输出系统信息 */
	dump() {
		sys.dump()
	}
	/** 打开一个Url 并非所有平台有效*/
	openURL(url: string) {
		sys.openURL(url)
	}

	/** 是否是wx平台 */
	isWXPlatform() {
		return this._currowPlatForm == sys.Platform.WECHAT_GAME
	}
	/** 是否是安卓平台 */
	isAndroid() {
		return this.ClientPlatform == "android";
	}
	/** 是否是windows平台 */
	isWindows() {
		return this.ClientPlatform == "windows";
	}

	/** 是否是mac平台 */
	isMac() {
		return this.ClientPlatform == "mac";
	}

	/** 是否是ios平台 */
	isIOS() {
		return this.ClientPlatform == "ios";
	}
	/** 是否支持支付 */
	isCanPay(): boolean {
		if (!this.isWXPlatform() || (this.isAndroid() == false && this.isWindows() == false)) {
			return false;
		}
		return true;
	}
	/** 检查刘海屏高度 */
	checkTopBarHeight() {
		this.TopBarHeight = 0;
		if (this._SystemInfo) {
			let model = this._SystemInfo["model"];
			let keyList = [
				["iPhone 11"],
				["iPhone 12"],
				["iPhone 13"],
				["iPhone14,5"],
				["iPhone14"],
				["iPhone", "Pro"],
				["iPhone", "mini"],
				["iPhone", "X"],
			];
			if (model && Utils.number_valueOf(this._SystemInfo["statusBarHeight"]) > 20) {
				let isFind = false;
				for (let i = 0; i < keyList.length; i++) {
					if (keyList[i].length == 1) {
						if (model.includes(keyList[i][0])) {
							isFind = true;
							break;
						}
					} else if (keyList[i].length == 2) {
						if (model.includes(keyList[i][0]) && model.includes(keyList[i][1])) {
							isFind = true;
							break;
						}
					}
				}
				if (isFind == true) {
					//刘海屏比普通屏多20像素
					this.TopBarHeight = 20;
				}
			}
		}
	}
	/**
	 *  第三方:热云
	 *  @returns {register:Function,loggedin:Function,payment:Function}
	 */
	get LibsReYun() {
		switch (this._currowPlatForm) {
			default:
				break;
		}
		return {};
	}
	/** 获取设备ID */
	get DeviceID(): string {
		this._initDeviceID();
		return this._DeviceID;
	}
	/** 获取平台语言 */
	get Lang(): string | null {
		switch (this._currowPlatForm) {
			case sys.Platform.WECHAT_GAME:
				this.SystemInfo;
				if (this._SystemInfo) {
					return this._SystemInfo["language"]
				}
				return null
			case sys.Platform.DESKTOP_BROWSER:
				return sys.language
			default:
				break;
		}
		return null
	}
	/** 获取平台版本 */
	get PlatFormVersion(): string | null {
		switch (this._currowPlatForm) {
			case sys.Platform.WECHAT_GAME: //微信版本 如:8.0.5
				if (!this._platformVer) {
					this.SystemInfo;
					if (this._SystemInfo) {
						this._platformVer = this._SystemInfo["version"];
					}
				}
				return this._platformVer
			case sys.Platform.DESKTOP_BROWSER:
				this._platformVer = sys.browserVersion;
				return this._platformVer
			default:
				this._platformVer = ""
				break;
		}
		return this._platformVer
	}
	/** 获取sdk版本 */
	get SDKVersion() {
		switch (this._currowPlatForm) {
			case sys.Platform.WECHAT_GAME: //基础库版本 如:2.24.5
				if (!this._SDKVer) {
					this.SystemInfo;
					if (this._SystemInfo) {
						this._SDKVer = this._SystemInfo["SDKVersion"];
					}
				}
				return this._SDKVer;
			case sys.Platform.DESKTOP_BROWSER:
				this._SDKVer = "";
				return this._SDKVer;
			default:
				this._SDKVer = "";
				break;
		}
		return this._SDKVer
	}
	/** 获取客户端类型 安卓 ios windows */
	get ClientPlatform() {
		switch (this._currowPlatForm) {
			case sys.Platform.WECHAT_GAME:
				if (!this._platFormClient) {
					this.SystemInfo;
					if (this._SystemInfo) {
						this._platFormClient = this._SystemInfo["platform"]
					}
				}
				return this._platFormClient;
			case sys.Platform.DESKTOP_BROWSER:
				this._platFormClient = "windows";
				return this._platFormClient;
			default:
				this._platFormClient = null;
				break;
		}
		return this._platFormClient;
	}
	/** 获取网络类型 */
	get NetWorkType() {
		return this._NetWorkType;
	}
	/** 更新网络类型 */
	updateNetWorkType(callback: Function = null) {
		switch (this._currowPlatForm) {


			default:
				this._NetWorkType = 6;
				if (callback) {
					callback();
				};
				break;
		}
		return this._NetWorkType;
	}


	/** 获取系统信息 */
	get SystemInfo() {
		let self = this
		let initInfoBase = function () {
			self._Guid = "";
			self._Machineid = "";
			self._MachineModel = "";
			self._PhoneModel = ""
			self._IMSI = "";
			self._ICCID = "";
			self._IMEI = "";
			self._PhoneCardType = -1;
			self._NetWorkType = -1;
		}

		switch (this._currowPlatForm) {
			case sys.Platform.DESKTOP_BROWSER:
				initInfoBase()

				return sys
			default:
				initInfoBase()
				break;
		}
		return null
	}
	/**
	 * 更新授权按钮的显隐
	 * @param visible 不传则销毁
	 */
	updateWxAuthSettingButtonVisible(visible: boolean = null) {
		if (visible == false) {
			if (Platform.WxAuthSettingButton && Platform.WxAuthSettingButton.hide) {
				Platform.WxAuthSettingButton.hide();
			}
		} else if (visible == true) {
			if (Platform.WxAuthSettingButton && Platform.WxAuthSettingButton.show) {
				Platform.WxAuthSettingButton.show();
			} else {
				
			}

		} else {
			if (Platform.WxAuthSettingButton && Platform.WxAuthSettingButton.destroy) {
				Platform.WxAuthSettingButton.destroy();
			}
			Platform.WxAuthSettingButton = null;
		}
	}
	/** 获取平台登录信息 isNoCheckAuthSetting：是否不检查授权*/
	reqPlatformLoginInfo(isNoCheckAuthSetting = false) {
		console.log("获取平台用户信息:>>>")
		switch (this._currowPlatForm) {

			case sys.Platform.DESKTOP_BROWSER:
				// EventDispatcher.dispatch(AppEvent.LOGIN_PLATFORM_FAIL, GConstants.LoginStateCode.platform_fail_wx_logincode)
				break;
			default:
				// EventDispatcher.dispatch(AppEvent.LOGIN_PLATFORM_FAIL, GConstants.LoginStateCode.platform_fail_wx_logincode)
				break;
		}
	}

	/** 复制 */
	copyClipboard(str: string, callback?: Function) {
		if (!str) {
			return
		}
		str = String(str);

		switch (this._currowPlatForm) {

			case sys.Platform.DESKTOP_BROWSER:
				let save = function (e) {
					e.clipboardData.setData('text/plain', str);
					e.preventDefault();
					// EventDispatcher.dispatch(AppEvent.SYS_TOAST_TIP, { content: GameTxt.copySuccess })
					callback && callback(str);
				}
				document.addEventListener('copy', save);
				document.execCommand('copy');
				document.removeEventListener('copy', save);
				break;
			default:
				callback && callback(null)
				break;
		}
	}
	// /** 请求发起支付(只支持安卓平台) */
	// reqSendPay(body: Object) {
	// 	//返回数据的格式
	// 	let respBody = { respCode: GConstants.AppPayResult.UNINE, req: body, msg: null };

	// 	if (Utils.isNull(body) || Utils.isNull(body["num"]) || Utils.isNull(body["zoneId"])) {
	// 		if (body["callback"]) {
	// 			body["callback"](respBody);
	// 		}
	// 		return;
	// 	}
	// 	if (this.isCanPay() == false) {
	// 		console.log(`${this.ClientPlatform} 不支持支付`);
	// 		//测试代码
	// 		// respBody.respCode = GConstants.AppPayResult.SUCCESS;

	// 		if (body["callback"]) {
	// 			body["callback"](respBody);
	// 		}
	// 		return;
	// 	}


	// }



	/** 设置平台云数据 */
	setPlatformCloudStorage(keyValueList: Array<any>, callback = null) {
		console.log("设置平台云数据:key>>>", keyValueList)
		if (Platform.WxAuthSettingFriends != 1) {
			if (callback) {
				callback(false);
			}
			return;
		}
		//所有键的集合
		let keys = [];

		let endFunc = function (res) {
			console.log("设置平台云数据:>>>结果", res)
			if (callback && typeof (callback) == "function") {
				//测试
				Platform.getPlatformCloudStorage(keys);
				callback(res);
			}
		}
		switch (this._currowPlatForm) {
			case sys.Platform.DESKTOP_BROWSER:
				break;
			default:
				break;
		}
	}
	/** 获取平台云数据 */
	getPlatformCloudStorage(key: Array<string>, callback = null) {
		console.log("获取平台云数据:key>>>", key)
		if (Platform.WxAuthSettingFriends != 1) {
			if (callback) {
				callback(null);
			}
			return;
		}
		let endFunc = function (res) {
			console.log("获取平台云数据:>>>结果", res)
			if (callback && typeof (callback) == "function") {
				callback(res);
			}
		}
		switch (this._currowPlatForm) {
			case sys.Platform.DESKTOP_BROWSER:
				break;
			default:
				break;
		}

	}

	/** 向开放的数据域发送消息 */
	postMessage(message: object) {
		switch (this._currowPlatForm) {
			case sys.Platform.DESKTOP_BROWSER:
				break;
			default:
				break;
		}
	}
	/** 获取消息订阅状态 */
	getSettingSubscribeMessageStates(callback: Function = null) {
		switch (this._currowPlatForm) {
			case sys.Platform.DESKTOP_BROWSER:
				break;
			default:
				break;
		}
	}
	/** 请求订阅消息 */
	requestSubscribeMessage(tmplIds: Array<string>, callback = null) {
		let callFunc = (param) => {
			if (callback) {
				callback(param);
			}
		}
		switch (this._currowPlatForm) {
			case sys.Platform.DESKTOP_BROWSER:
				break;
			default:
				break;
		}
	}
	/**
	 * 震动
	 * @param isLong 是否是长时间震动 默认false短时间
	 * @param type 短时间震动的强度 长时间则不传
	 * @param callback 成功或失败的回调
	 */
	vibrate(isLong: boolean = false, type = null, callback = null) {
		let callFunc = (param) => {
			if (callback) {
				callback(param);
			}
		}
		// let shorkOpen = LocalStorage.get(StoreKey.SYS_Shock, true);
		let shorkOpen = true;
		if (!shorkOpen) {
			return;
		}
		switch (this._currowPlatForm) {
			case sys.Platform.DESKTOP_BROWSER:
				break;
			default:
				break;
		}
	}
	// /** 初始化广告组件 */
	// initAdVideo(adUnitId: string) {
	// 	switch (this._currowPlatForm) {
	// 		case sys.Platform.DESKTOP_BROWSER:
	// 			break;
	// 		default:
	// 			break;
	// 	}
	// }
	// /**
	//  * 播放广告
	//  * @param callback 回调函数
	//  * @param callData 附加回调数据
	//  */
	// playerAdVideo(callback: Function = null, callData = null) {
	// 	let startCallFunc = function () {
	// 		EventManager.dispatch(AppEvent.SYS_CLOSE_NETLOADING);
	// 	}
	// 	let failCallFunc = function () {
	// 		EventManager.dispatch(AppEvent.SYS_CLOSE_NETLOADING);
	// 	}
	// 	let onClickCloseCallFunc = function (res: boolean) {
	// 		EventManager.dispatch(AppEvent.SYS_CLOSE_NETLOADING);
	// 		if (callback) {
	// 			callback(res == true, callData);
	// 		}
	// 	}
	// 	switch (this._currowPlatForm) {
	// 		case sys.Platform.DESKTOP_BROWSER:
	// 			if (callback) {
	// 				callback(true, callData);
	// 			}
	// 			break;
	// 		default:
	// 			if (callback) {
	// 				callback(false, callData);
	// 			}
	// 			break;
	// 	}
	// }
	/** 文件下载 */
	downloadFile(url: string, callback: Function = null) {
		console.log("文件下载")

		let isReturn = false;
		let callFunc = function (res) {
			if (callback && isReturn == false) {
				isReturn = true;
				let param = {
					url: url,
					code: res ? res.statusCode : -1,
					filePath: res ? res.tempFilePath : null
				}
				console.log(`文件下载 是否成功${param.code === 200} 所有参数:`, res)
				callback(param);
			}
		}
		switch (this._currowPlatForm) {
			case sys.Platform.DESKTOP_BROWSER:
				break;
			default:
				break;
		}
	}
	/** 获取小游戏冷启动时的参数 */
	getLaunchOptionsSync() {
		switch (this._currowPlatForm) {
			default:
				this.AppLaunchOptions = {};
				break;
		}
		console.log("获取小游戏冷启动时的参数==>", this.AppLaunchOptions);
		return this.AppLaunchOptions;
	}
	/** 获取小游戏启动/显示时的参数 */
	getEnterOptionsSync() {
		switch (this._currowPlatForm) {
			default:
				this.AppEnterOptions = {};
				break;
		}
		console.log("获取小游戏启动/显示时的参数==>", this.AppEnterOptions);
		return this.AppEnterOptions;
	}
}

export const Platform = _Platform.instance


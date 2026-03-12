/**
* @author ZaloneZeng
*/

import { assetManager, Label } from "cc";
import { ResLoader } from "./ResLoader";
let resLoader = ResLoader.getInstance()
import { BlockInputEvents, Color, Component, ImageAsset, Layers, Node, Sprite, SpriteFrame, Texture2D, UITransform, Vec2, Vec3, error, isValid, resources, sys, view } from "cc";
import { sp } from "cc";
import { Logger } from "framework/log/Logger";
import { Prefab } from "cc";
import { EMatchState, IMatchItemInfo } from "../../match/script/data/matchConst";
class Utils {
	//封装一个取消promise的函数，使用promise.race的特性
	public static stopPromise(stopP: Promise<void>) {
		let proObj = { resolve: Function = null, abort: Function = null, promise: Promise = null };
		let promise = new Promise((resolve, reject) => {
			proObj.abort = reject;
		});
		proObj.promise = Promise.race([stopP, promise]);
		proObj.promise.then(() => { });
		proObj.abort();
		stopP = null;
	}

	//加载spine动画
	public static loadSpineAsync(bundleName: string, path: string) {
		return new Promise<sp.SkeletonData>((resolve, reject) => {
			let bundle = assetManager.getBundle(bundleName);
			if (!bundle || !path)
				reject();

			bundle.load(path, sp.SkeletonData, (err, spineAsset) => {
				if (err) {
					console.log("load sp.skeletonData err: " + err);
					return;
				}
				resolve(spineAsset);
			});

		})
	}

	public static loadPrefabAsync(bundleName: string, path: string) {
		return new Promise<Prefab>((resolve, reject) => {
			let bundle = assetManager.getBundle(bundleName);
			if (!bundle || !path)
				reject();

			bundle.load(path, Prefab, (err, prefab) => {
				if (err) {
					console.error("load prefab err: " + err);
					return;
				}
				resolve(prefab);
			});
		})
	}


	public static delayWait(milliseconds: number,callbacl?:Function) {
		let timer = null;
		return new Promise<void>((resolve) => {
			timer = setTimeout(() => {
				clearTimeout(timer);
				timer = null;
				callbacl && callbacl();
				resolve();
			}, milliseconds);
		});
	}


	/**
	 * 从Bundle动态加载一个SpriteFrame，并赋值给Sprite
	 * @param sprite Sprite对象
	 * @param path 图片路径 "xxx@xxx/xxx"
	*/
	static loadSpriteFromBundle(sprite: Sprite, path: string, callback?, useRawSize = false) {
		return new Promise<void>((resolve, reject) => {
			resLoader.loadSpriteFrame(path, (err, spriteFrame: SpriteFrame) => {
				if (!sprite || !isValid(sprite.node) || err) {
					if (callback) {
						callback(false, err);
					} else if (err) {
						console.error("loadSpriteFromBundle err", path, err);
						reject(err)
					}
					return;
				}
				sprite.spriteFrame = spriteFrame;
				if (useRawSize) {
					sprite.node?.getComponent(UITransform)?.setContentSize(spriteFrame.originalSize)
				}
				if (callback) {
					callback(true);
				}
				resolve()
			});
		})
	}

	/**
	* 从远端连接加载一个SpriteFrame，并赋值给Sprite
	* @param sprite Sprite对象
	* @param remoteUrl 图片路径Url
	* @param defaultImg 默认图片路径"xxx@xxx/xxx"
	* @param callback 回调方法
	* 
   */
	static loadSpriteFromUrl(sprite: Sprite, remoteUrl: string, defaultImg?: string, callback?) {
		if (!sprite || !isValid(sprite.node)) {
			throw Error('loadSpriteFromUrl sprite Node err !');
		}


		defaultImg = defaultImg || "resources@blank4x4" //默认透明

		if (Utils.string_isHttp(remoteUrl)) {//远程资源
			//线上:将所有远端资源全部采用https
			remoteUrl = String(remoteUrl).replace("http://", "https://")
			remoteUrl = String(remoteUrl).replace("HTTP://", "https://")

			//https访问报错  先用http顶着 临时  simonfix
			remoteUrl = String(remoteUrl).replace("https://", "http://")
			remoteUrl = String(remoteUrl).replace("HTTPS://", "http://")


			let loadRemote = () => {
				let suffix = '.png'//默认.png
				if (Utils.string_endsWith(remoteUrl, '.jpg')) {
					suffix = ".jpg"
				}
				assetManager.loadRemote<ImageAsset>(remoteUrl, { ext: suffix }, function (err, imageAsset) {
					if (err) {
						if (callback) {
							callback(false, err);
						} else if (err) {
							console.error("loadSprite err", remoteUrl, err);
						}
						return;
					}
					sprite.frameUrl = remoteUrl

					let texture = new Texture2D();
					texture.image = imageAsset;
					let spriteFrame = new SpriteFrame();
					spriteFrame.texture = texture;
					spriteFrame.packable = false;
					sprite.spriteFrame = spriteFrame;

					if (callback) {
						callback(true);
					}
				});
			}

			if (sprite.frameUrl && sprite.frameUrl == remoteUrl) {
				return
			}

			Utils.loadSpriteFromBundle(sprite, defaultImg, (err, spriteFrame) => {
				sprite.frameUrl = defaultImg
				loadRemote();
			});
		} else {
			remoteUrl = Utils.string_isEmpty(remoteUrl) ? defaultImg : remoteUrl;
			sprite.frameUrl = remoteUrl
			Utils.loadSpriteFromBundle(sprite, remoteUrl, callback)

		}
	}

	/**
	 * 加载头像链接
	 * @param sprite Sprite对象
	 * @param remoteUrl 图片路径Url
	 * @param defaultImg 默认头像'CommonRes@default_guest'
	 * @param callback 回调方法
	 * 
	*/
	static loadHeadUrl(sprite: Sprite, remoteUrl: string, defaultImg = 'resources@default_guest') {
		Utils.loadSpriteFromUrl(sprite, remoteUrl, defaultImg)
	}

	static formatWithUnit(num: number, unit: string): string {
		num = num ?? 0;

		let s = num.toString();
		let size = s.length;

		for (let i = 0; i < s.length; i++) {
			if (i >= size) {
				break;
			} else if (s.charAt(i) === '.') {
				size = 5;
			}
		}

		s = s.substring(0, size);

		const dotIdx = s.indexOf('.');
		if (dotIdx !== -1) {
			while (s.charAt(s.length - 1) === '0') {
				s = s.substring(0, s.length - 1);
			}
			if (s.charAt(s.length - 1) === '.') {
				s = s.substring(0, s.length - 1);
			}
			while (s.length - dotIdx >= 4) {
				s = s.substring(0, s.length - 1);
			}
		}

		return `${s}${unit}`;
	}

	//三位隔开的数字格式化
	static formatNumber(num: number): string {
		return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
	}

	/**
	 * 格式化数量显示游戏中的前端所有数值展示规则(ID之类的数字不包括在内),
	 * 低于10000，显示实际数值；≥1万采用小数形式计数，最多2位小数，整数部分最多4位，小数+整数最多4位
	 * 例如：25000，则显示为2.5万，255000显示为25.5万；2555555显示为255.5万；56789199显示为5678万；682556789显示为6.82亿。
	*/
	static formatNumWithUnit(num: number): string {
		num = num ?? 0;

		if (num < 0) {
			return `-${Utils.formatNumWithUnit(Math.abs(num))}`;
		}

		if (num < 10000) {
			return num.toString();
		}

		if (num < Math.pow(10, 8)) {
			num /= 10000;
			return Utils.formatWithUnit(num, '万');
		}

		num /= Math.pow(10, 8);
		return Utils.formatWithUnit(num, '亿');
	}

	/**
	 * 格式化数量显示, 例如：25000，则显示为x2.5万
	*/
	static formatNumWithX(num: number) {
		let str = Utils.formatNumWithUnit(num);
		return `x${str}`;
	}

	/**
	 * 格式化数量显示, 例如：25000，则显示为+2.5万
	*/
	static formatNumWithA(num: number) {
		let str = Utils.formatNumWithUnit(num);
		return `+${str}`;
	}

	/**
	 * 将一个一维数组转换为二维数组
	 * @list 泛型一维数组
	 * @num 二维数组中每一行的数量
	*/
	static makeCellData<T>(list: T[], num: number): T[][] {
		if (!list || !num) {
			return [];
		}
		const result: T[][] = [];
		for (let i = 0; i < list.length; i += num) {
			const tmp_data = [list[i]];
			for (let j = 1; j < num; j++) {
				if (list[i + j]) {
					tmp_data.push(list[i + j]);
				}
			}
			result.push(tmp_data);
		}
		return result;
	}

	/**
	 * 一个按钮重复点击装饰器
	 * @delay 点击间隔
	*/
	static debounce(delay: number = 500) {
		return function (target: any, propertyKey: string, descriptor: PropertyDescriptor) {
			const originalMethod = descriptor.value;
			let timerId: ReturnType<typeof setTimeout> | null = null;
			descriptor.value = function (...args: any[]) {
				if (timerId == null) {
					originalMethod.apply(this, args);
					timerId = setTimeout(() => {
						timerId = null;
					}, delay);
				}
			};
			return descriptor;
		};
	}

	/**
	 * 一个节流装饰器(一段时间内，方法只会被调用一次)
	 * @delay 间隔
	*/
	static throttle(delay: number = 500) {
		let timerId: ReturnType<typeof setTimeout> | null = null;

		return function (target: any, propertyKey: string, descriptor: PropertyDescriptor) {
			const originalMethod = descriptor.value;
			descriptor.value = function (...args: any[]) {
				if (!timerId) {
					timerId = setTimeout(() => {
						timerId = null;
						if ((this instanceof Component && !isValid(this.node))) {
							return
						}
						originalMethod.apply(this, args);
					}, delay);
				}
			};
			return descriptor;
		};
	}


	/**
	 * 将小于10的num转换为两位的字符串 例如：5 -> "05"
	 * @num 要转换的数字
	*/
	static twoDigit(num: number): string {
		if (num < 10) {
			return "0" + num.toString();
		} else {
			return num.toString();
		}
	}

	/**
	 * 返回total范围内的大小为count的内容
	*/
	static getRoundIndex(centerIndex: number, total: number, need: number, minPre: number, minNext: number) {
		let startIndex: number, endIndex: number;
		//最多显示5个
		if (total <= need) {
			startIndex = 0;
			endIndex = total - 1;
		} else {
			let preCount = 0;
			let pre = centerIndex - 1;
			while (pre >= 0) {
				preCount += 1;
				pre = centerIndex - preCount - 1;
			}

			let nextCount = 0;
			let next = centerIndex + 1;
			while (next < total) {
				nextCount += 1;
				next = centerIndex + nextCount + 1;
			}

			if (preCount >= minPre && nextCount >= minNext) {
				startIndex = centerIndex - minPre;
				endIndex = centerIndex + minNext;
			} else if (preCount < minPre) {
				let needNext = minPre - preCount;
				startIndex = centerIndex - preCount;
				endIndex = centerIndex + minNext + needNext;
			} else if (nextCount < minNext) {
				let needPre = minNext - nextCount;
				startIndex = centerIndex - minPre - needPre;
				endIndex = centerIndex + nextCount;
			}
		}
		return { startIndex: startIndex, endIndex: endIndex };
	}

	/*
	* 递归搜索节点
	*/
	static visit(node: Node, call: Function) {
		if (call(node)) {
			return node;
		}
		// 遍历子节点
		for (var i = 0; i < node.children.length; ++i) {
			var childNode = node.children[i];
			Utils.visit(childNode, call);
		}
	}
	/*
	 * 根据节点名称获取Node节点内部子节点（包括自身）
	 */
	static getNodeByName(node: Node, name: string): Node {
		let pageView: Node;
		Utils.visit(node, (item: Node) => {
			if (item.name == name) {
				pageView = item;
				return true;
			}
		});
		return pageView;
	}

	/** 克隆对象 */
	static clone(data) {
		if (data == null) {
			return null;
		}
		if (typeof data === 'symbol') {           //Symbol 暂未处理
			console.log("暂未处理symbol", data);
			return data;
		} else if (typeof data != 'object') {      //基本类型
			return data;
		} else if (data instanceof Array) {      //Array
			let temp = [];
			data.forEach((item, key) => {
				if (item == null || item == undefined) {
					temp[key] = null;
				} else {
					temp[key] = Utils.clone(item);
				}
			})
			return temp;
		} else if (data instanceof Object) {   //Object
			let res = {};
			for (let key in data) {
				if (data[key] == null || data[key] == undefined) {
					res[key] = null;
				} else {
					res[key] = Utils.clone(data[key]);
				}
			}
			return res;
		} else {                                //系统对象、自定义对象
			if (data.constructor) {
				return new data.constructor(data);
			} else {
				console.log("错误", typeof data, data)
				return null
			}
		}
	}



	/** 堆栈 */
	static stack(index: number): string {
		let e = new Error();
		let lines = e.stack!.split("\n");
		let result: Array<any> = [];
		lines.forEach((line) => {
			line = line.substring(7);
			let lineBreak = line.split(" ");
			if (lineBreak.length < 2) {
				result.push(lineBreak[0]);
			}
			else {
				result.push({ [lineBreak[0]]: lineBreak[1] });
			}
		});

		let list: string[] = [];
		let splitList: Array<string> = [];
		if (index < result.length - 1) {
			let value: string;
			for (let a in result[index]) {
				let splitList = a.split(".");
				if (splitList.length == 2) {
					list = splitList.concat();
				}
				else {
					value = result[index][a];
					let start = value!.lastIndexOf("/");
					let end = value!.lastIndexOf(".");
					if (start > -1 && end > -1) {
						let r = value!.substring(start + 1, end);
						list.push(r);
					}
					else {
						list.push(value);
					}
				}
			}
		}
		if (list.length == 1) {
			return "[" + list[0] + ".ts]";
		}
		else if (list.length == 2) {
			return "[" + list[0] + ".ts->" + list[1] + "]";
		}
		return "";
	}


	/**针对this指向性问题 */
	static handler(obj: Object, func: Function) {
		return (...args: any[]) => {
			return func.call(obj, ...args)
		}
	}
	/** 判断空 */
	static isNull(param): boolean {
		if (typeof (param) == "number" && isNaN(param) == false) {
			return false;
		}
		if (param != null && param != undefined) {
			return false
		}
		return true
	}
	/** 判断都不为空 */
	static isNotNull(...args: any[]): boolean {
		let res = true;
		for (let i = 0; i < args.length; i++) {
			if (Utils.isNull(args[i])) {
				return false;
			}
		}
		return res;
	}

	/** 为空设置默认值 */
	static nullToDefault(param, del: any = null) {
		if (Utils.isNull(param)) {
			return del
		}
		return param
	}
	/**
	 * 合并数组 返回一个新数组
	 * @param args 多个 Array参数 必须全是 []
	 * @returns 
	 */
	static mergeArray(...args: any[]) {
		let params = new Array();
		let objectNum = 0;
		let formList = [];
		[].push.apply(formList, args)
		if (formList.length > 0) {
			formList.forEach((item, index) => {
				if (item instanceof Array) {
					objectNum = objectNum + 1;
					for (let i = 0; i < item.length; i++) {
						let value = item[i];
						params.push(value);
					}
				}
			})
		}
		if (objectNum == 0) {
			return params
		}
		return params
	}

	/**
	 * 合并对象 返回一个新对象
	 * @param args 多个 Object参数 必须全是 {}
	 * @returns 
	 */
	static mergeObject(...args: any[]) {
		let params = {}
		let objectNum = 0;
		let formList = [];
		[].push.apply(formList, args)
		if (formList.length > 0) {
			formList.forEach((item, index) => {
				if (item && typeof (item) == "object") {
					objectNum = objectNum + 1
					for (let key in item) {
						if (Object.prototype.hasOwnProperty.call(item, key)) {
							let value = item[key];
							if (value != null && params[key] != null) {//注意：null的类型为object
								if (typeof (value) == "object" && typeof (params[key]) == "object") {
									value = Utils.mergeObject(params[key], value)
								}
							}
							params[key] = value
						}
					}
				}
			})
		}
		if (objectNum == 0) {
			return {}
		}
		return params
	}
	/**
	 * 合并对象 返回第一个遇见的对象(原始表)
	 * @param args 多个 Object参数 必须全是 {}
	 * @returns 
	 */
	static mergeObjectSelf(...args: any[]) {
		let params = null;
		let objectNum = 0;
		let formList = [];
		[].push.apply(formList, args)
		if (formList.length > 0) {
			formList.forEach((item, index) => {
				if (item && typeof (item) == "object") {
					objectNum = objectNum + 1
					if (!params) {
						params = item;
					}
					for (let key in item) {
						if (Object.prototype.hasOwnProperty.call(item, key)) {
							let value = item[key];
							if (value != null && params[key] != null) {//注意：null的类型为object
								if (typeof (value) == "object" && typeof (params[key]) == "object") {
									value = Utils.mergeObject(params[key], value)
								}
							}
							params[key] = value;
						}
					}
				}
			})
		}
		if (objectNum == 0) {
			return {}
		}
		return params
	}

	//**number扩展 */  -15  4  = 1   -15  -4  = -3
	/**
	 * number取模
	 * @param a 
	 * @param b 
	 * @returns number
	 */
	static number_mod(a: number, b: number): number {
		let c = Math.abs(a) % Math.abs(b)
		if (a < 0) {
			if (b < 0) {
				c = 0 - c;
			} else {
				if (c != 0) {
					c = 0 - c;
					c = c + b;
				}

			}
		} else {
			if (b < 0) {
				if (c != 0) {
					c = 0 - c;
					c = c + Math.abs(b);
					c = 0 - c;
				}
			}
		}
		return c;
	}
	//转换成0x0000格式的十六进制数
	static number_formatToHex(param) {
		param = Utils.number_valueOf(param)
		let str = param.toString(16)
		return "0x" + str
	}

	/**
	 * 转换成数字，若无法转换成数字，返回默认值，没给定默认值则返回0
	 * @param param 
	 * @param d 
	 * @returns 
	 */
	static number_valueOf(param, d: any = 0) {
		let num = Number(param)
		if (isNaN(num)) {
			return d
		}
		return num
	}

	//判断数字长度，超出限制转化为文字显示
	static number_textOf(param: number, retainNum: number) {//传入一个需要保留的位数：
		if (!param) {
			return ""
		}
		let numLen: number = param.toString().length;
		let numString: string;
		if (numLen >= 3 && numLen <= 5) {
			numString = param.toString().replace(/(\d)(?=(\d{3})+$)/g, '$1,');
		} else if (numLen > 5 && numLen <= 8) {
			let a = Math.floor(param / 10000);
			let b = Math.floor((param % 10000) / Math.pow(10, 4 - retainNum));
			if (retainNum == 0) {
				numString = `${a}万`
			} else {
				numString = `${a}.${b}万`
			}

		} else if (numLen > 8) {
			let a = Math.floor(param / 100000000);
			let b = Math.floor((param % 100000000) / Math.pow(10, 8 - retainNum));
			if (retainNum == 0) {
				numString = `${a}亿`
			} else {
				numString = `${a}.${b}亿`
			}
		}
		return numString;
	}

	/**
	* @param num 要转换的数字,
	* @param limitLenth 位数限制,默认6位(10w)
	* @returns 
	* formatMoney(1234567) -> 123.46万
	* formatMoney(12300) -> 12,300
	*/
	static formatMoney(num: number, limitLenth = 6, decimalLenth = 2): string {
		num = Number(num);
		if (num == null || num == undefined || isNaN(num)) {
			return "0"
		}

		let numStr = String(num)
		let spltArr = numStr.split(".")
		let integer = spltArr[0]
		if (spltArr[0].length > limitLenth) {
			integer = this.string_moneyToShortNumber(spltArr[0], decimalLenth)
		}
		let ret = Utils.splitNum(integer)
		if (spltArr[1]) {
			ret = ret + "." + spltArr[1]
		}
		return ret
	}

	//返回插入特殊字符后的人民币 数字，88,888,888]]
	/**
	 * 数字按千分位转换 88,888,888 
	 * @param num 要转换的数字
	 * @returns 
	 */
	static splitNum(str: string | number): string {
		if (isNaN(Number(str)) || str === null || str === undefined) {
			return str?.toString() || '';
		}
		let numList = str.toString().split('.')

		let integerPart = numList[0];
		let reg = /(?=(\B\d{3})+\D*$)/g;
		if (numList.length > 1) {
			return `${integerPart.replace(reg, ",")}.${numList[1]}`
		} else {
			return integerPart.replace(reg, ",")
		}
	}

	/**
	 * 将长数值转为以“万”或“亿”结尾的数值
	 * uihelper.to_short_number(1234567) -> 123.46万
	 * uihelper.to_short_number(1230000) -> 123万
	 * @param money 
	 * @returns 
	 */
	static string_moneyToShortNumber(money, decimalLenth = 2): string {
		money = Utils.number_valueOf(money);
		let prefix = ""
		if (money < 0) {
			money = -money
			prefix = "-"
		}
		let str = "";
		let declen = decimalLenth + 1;
		if (money >= 1000000000) {
			let moneyStr = Number(money / 1000000000).toString()
			let index = moneyStr.indexOf(".")
			if (index != -1) {
				moneyStr = moneyStr.slice(0, index + declen)
			}
			moneyStr = moneyStr.replace(/\.[0]+$/g, "")
			str = prefix + moneyStr + "B";
			return str;
		}
		if (money >= 1000000) {
			let moneyStr = Number(money / 1000000).toString()
			let index = moneyStr.indexOf(".")
			if (index != -1) {
				moneyStr = moneyStr.slice(0, index + declen)
			}
			moneyStr = moneyStr.replace(/\.[0]+$/g, "")
			str = prefix + moneyStr + "M";
			return str;
		}
		if (money >= 1000) {
			let moneyStr = Number(money / 1000).toString()
			let index = moneyStr.indexOf(".")
			if (index != -1) {
				moneyStr = moneyStr.slice(0, index + declen)
			}
			moneyStr = moneyStr.replace(/\.[0]+$/g, "")
			str = prefix + moneyStr + "K";
			return str;
		}

		str = String(money);
		return str;
	}

	/**
	 * 格式化货币
	 * @param money 要格式化的数值
	 * @param isWager 是否取整
	 * @param isSimplify 是否小数去零
	 * @param isSign 是否加+ -
	 * @param isEnglish 是否英文单位
	 */
	static string_moneyToChange(money, isWager = false, isSimplify = false, isSign = false, isEnglish = true) {
		money = Utils.number_valueOf(money);
		let str = "";
		if (isSign) {
			if (money < 0) {
				money = money - (money * 2);
				str = "-";
			} else if (money > 0) {
				str = "+";
			}
		}
		//换算的位算
		let getNumberStr = function (standardNum) {
			//1234567 若standardNum = 5  a=123 b=45
			let strMoney = String(money);
			let a = strMoney.substring(0, strMoney.length - standardNum + 1);
			if (isWager) {
				return a;
			};
			//后续两位
			let b = strMoney.substring(strMoney.length - standardNum + 1, strMoney.length - standardNum + 3);
			if (isSimplify) {
				for (let i = b.length - 1; i >= 0; i--) {
					if (b.substring(i + 1, i) == "0") {
						b = b.substring(0, i);
					} else {
						break;
					}
				}
				if (b.length < 1) {
					return a;
				}
			}
			return a + "." + b;
		}
		if (money >= 1000000000) {
			str = str + getNumberStr(10) + "B";
		} else if (money >= 1000000) {
			str = str + getNumberStr(7) + "M";
		} else if (money >= 1000) {
			str = str + getNumberStr(4) + "K";
		} else {
			str = str + String(money);
		}
		return str;
	}
	//**string扩展 */
	//英文字母转成ascii数字 得到的是个十进制数
	static string_codeToASCII(param: string): number | null {
		let res = null;
		param = String(param);
		if (param && param.length) {

			for (let i = 0; i < param.length; i++) {
				let aa = param.charCodeAt(i)

				if (!isNaN(aa)) {
					if (!res) {
						res = ""
					}
					res = res + aa
				}
			}
			if (res) {
				res = Number(res)
			}
		}

		return res
	}
	//获取字符串字节长度
	static string_getBytesLength(param: string): number {
		let totalLength = 0;
		param = String(param);
		if (param && param.length) {
			let charCode;
			for (let i = 0; i < param.length; i++) {
				charCode = param.charCodeAt(i);
				if (charCode < 0x007f) {
					totalLength++;
				} else if ((0x0080 <= charCode) && (charCode <= 0x07ff)) {
					totalLength += 2;
				} else if ((0x0800 <= charCode) && (charCode <= 0xffff)) {
					totalLength += 3;
				} else {
					totalLength += 4;
				}
			}
		}

		return totalLength;
	}

	/** 判断字符串是否为空 */
	static string_isEmpty(param: string): boolean {
		if (Utils.isNull(param)) {
			return true
		}
		if (param == "") {
			return true
		}
		return false
	}

	/** 判断字符串是否为HTTP地址 */
	static string_isHttp(param: string): boolean {
		let res = Utils.string_isEmpty(param);
		if (res) {
			return false;
		}
		let str = String(param).toLowerCase();
		if (str.search("http://") > -1) {
			return true;
		} else if (str.search("https://") > -1) {
			return true;
		}
		return false
	}


	/** 当前字符串是否都是一个字节的 */
	static string_isAllOneBytes(param: string): boolean {
		if (!param) {
			return false;
		}
		param = String(param);

		let curStrTable = param.split("");

		for (let i = 0; i < curStrTable.length; i++) {
			let byteLen = this.string_getBytesLength(curStrTable[i]);
			if (byteLen > 1) {
				return false;
			}
		}
		return true
	}


	/**
	 * 指定字符长度缩略（1中文 = 1长度） 如果字符串长度大于x位，第x位后的用"..."显示;
	 * @param param 要缩略的字符串
	 * @param maxlen 最大字符(节)长度
	 * @param isByte 是否字节
	 * @param del 用来替换的字符
	 * @returns 
	 */
	static string_subString(param: string, maxlen: number, isByte: boolean = false, del: string = "...") {//传入一个数字，表示多少位后的字符串需要省略
		if (!param) {
			return ""
		}
		param = String(param);
		let byteLenth = this.string_getBytesLength(param);
		let str: string;

		if (isByte) {
			if (byteLenth > maxlen) {
				// str = param.slice(0, maxlen)
				let curLen = 0;
				let curStrTable = param.split("");
				let curStr = "";

				for (let i = 0; i < curStrTable.length; i++) {
					let byteLen = this.string_getBytesLength(curStrTable[i]);
					if ((byteLen + curLen) > maxlen) {
						break;
					} else {
						curLen = curLen + byteLen;
						curStr = curStr + curStrTable[i]
					}
				}
				str = curStr + del;
			} else {
				str = param;
			}
			return str;
		}

		if (param.length > maxlen) {
			str = param.slice(0, maxlen)
			str = str + del;
		} else {
			str = param;
		}
		return str;
	}

	/**
	 * 限制名字字符數
	 * @param str 需要格式化的字符串
	 * @param fontSize 文字大小
	 * @param length 長度限制
	 * @param withoutSuffix 是否禁用后缀...
	 * @returns
	 */
	static string_limitLength(str: string, fontSize: number, length: number, withoutSuffix: boolean) {
		//创建临时节点
		let labelNode = new Node('test');
		let labelComponent = labelNode.addComponent(Label);
		//同步Label属性
		labelComponent.string = str;
		labelComponent.fontSize = fontSize;
		labelComponent.updateRenderData(true)
		let tempWidth = labelNode.getWidth()
		if (tempWidth <= length) {
			labelNode.destroy()
			return str
		} else {
			let isBreak = false
			let i = str.length
			do {
				i = i - 1
				if (i < 0) break;
				let temp = str.substring(0, i) + (withoutSuffix ? '' : '...')
				labelComponent.string = temp;
				labelComponent.updateRenderData(true)
				if (labelNode.getWidth() < length) {
					isBreak = true
					str = temp
				}
			} while (isBreak == false);
			labelNode.destroy()
			return str
		}
	}

	//判断字符串是否违规
	static string_isViolation(param: string) {
		let violationList = [];//违规字符的示例数组
		let str: string;
		for (let violationString of violationList) {
			if (param.indexOf(violationString) != -1) {
				str = param.replace(violationString, "*");//如果含有违规字符，则替换成*
			} else {
				str = param;
			}
		}
		return str;
	}
	//字符串格式化
	static string_format(str, ...args: any[]): string {
		if (!str || args.length == 0) {
			return ""
		}
		let result = String(str);
		if (args.length == 1 && typeof (args[0]) == "object" && args[0] != null) {
			for (let key in args[0]) {
				if (Object.prototype.hasOwnProperty.call(args[0], key)) {
					let reg = new RegExp("({" + key + "})", "g");
					result = result.replace(reg, args[0][key]);
				}
			}
		} else {
			for (let i = 0; i < args.length; i++) {
				let reg = new RegExp("({[" + i + "]})", "g");
				result = result.replace(reg, String(args[i]));
			}
		}
		return result
	}

	/** 字符串格式化(str为符合lua规范的字符串) */
	static string_formatByLua(str, ...args: any[]): string {
		let keyList = { "s": true, "d": true };
		str = String(str);
		let splitTab = str.split("");
		let newStr = "";
		let newTab = [];
		let isNeedInsert = false;
		let currowIndex = 0;
		let count = 0;
		for (let i = 0; i < splitTab.length; i++) {

			isNeedInsert = false;
			let v = splitTab[currowIndex];
			if (v) {
				if (v == "%" && splitTab[currowIndex + 1] != null) {
					let nextStr = splitTab[currowIndex + 1];
					//比较小写字符串
					if (keyList[String(nextStr).toLowerCase()] != null) {
						newTab.push("{" + count + "}");
						count = count + 1;
						currowIndex = currowIndex + 1;
					} else {
						newTab.push(v);
					}
				} else {
					newTab.push(v);
				}
				currowIndex = currowIndex + 1;
				if (currowIndex > splitTab.length) {
					break;
				}
			}
		}
		for (let i = 0; i < newTab.length; i++) {
			newStr = newStr + newTab[i];
		};
		return Utils.string_format(newStr, ...args);
	}
	/**
	 * 检查字符串是否以给定字符开头 大小写敏感
	 * @param str 待搜索的字符串
	 * @param chars 要搜索的字符
	 * @param position 指定位置查找 默认0
	 * @returns boolean
	 */
	static string_startWith(str: String, chars, position: number = 0): boolean {
		str = String(str);
		chars = String(chars);
		return str.startsWith(chars, position);
	}

	/**
	 * 检查字符串是否以给定字符结尾 大小写敏感
	 * @param str 待搜索的字符串
	 * @param chars 要搜索的字符
	 * @param position 指定位置查找 默认最后一位
	 * @returns boolean
	 */
	static string_endsWith(str: String, chars, position: number = null): boolean {
		str = String(str);
		if (position == null || typeof (position) != "number") {
			position = str.length;
		}
		return str.endsWith(chars, position);
	}
	/**
	 * 字符串去除空格
	 * @param str 待处理的字符串
	 * @param type ALL:所有空格(默认) LEFT:左边空格 RIGHT:右边空格,CENTER:中间空格 LEFT-RIGHT:两端空格
	 * @returns 
	 */
	static string_trim(str: String, type: String = "ALL") {
		if (str == null && str == undefined) {
			return str;
		}
		switch (type) {
			case "LEFT":
				return str.replace(/^\s*/g, "");
			case "RIGHT":
				return str.replace(/\s*$/g, "");
			case "CENTER":
				return str.replace(/\s/g, '');
			case "LEFT-RIGHT":
				return str.replace(/(^\s*)|(\s*$)/g, "");
			default:
				return str.replace(/\s+/g, "");
		}
	};
	/** 字符串去除所有换行 */
	static string_clearBr(str: String) {
		if (str == null && str == undefined) {
			return str;
		}
		str = str.replace(/<\/?.+?>/g, "");
		str = str.replace(/[\r\n]/g, "")
		return str;
	};

	/**
	 * 查找到的字符只替换最后一位
	 * @param str 
	 * @param findStr 
	 * @param replaceStr 
	 * @returns 
	 */
	static string_replaceLast(str, findStr, replaceStr) {
		if (str == null && str == undefined) {
			return null;
		}
		str = String(str);
		let endIndex = str.lastIndexOf(String(findStr));
		if (endIndex == -1) {
			return str;
		}
		let one = str.substring(0, endIndex);
		let two = str.substring(endIndex + 1, str.length);
		return one + String(replaceStr) + two;
	}
	/**
	 * 文件路径取文件名称
	 * @param filePath 文件路径 image/file/img.png
	 * @param hasSuffix 结果是否保留后缀名 默认false 不保留
	 * @returns string
	 */
	static string_splitFileName(filePath: string, hasSuffix: boolean = false): string {
		if (filePath == null && filePath == undefined || filePath == "") {
			return filePath;
		}
		filePath = String(filePath);
		let pathName = "";
		let trim = filePath.split("/");
		if (trim.length > 0) {
			pathName = trim[trim.length - 1];
			pathName = String(pathName);
			if (hasSuffix == false) {
				let dotIndex = pathName.lastIndexOf(".");

				if (dotIndex == -1) {
					//非文件属性 可能是文件夹
					return pathName;
				}
				pathName = pathName.substring(0, dotIndex);
			}
		}
		return pathName;
	};
	/** 根据字符分割成两个字符串(不包含分割字符) */
	static string_spliteTwoByChar(input, char) {
		if (input == null) {
			return null;
		}
		let index = String(input).indexOf(String(char));
		if (index != -1) {
			let one = String(input).slice(0, index);
			let two = String(input).slice(index + 1, String(input).length);
			return [one, two, index]
		}
		return null;
	}

	/**table:map、array扩展 */
	//判断是否是一个空数组/对象
	static table_isEmpty(param): boolean {
		if (param == null || param == undefined) {
			return true;
		}
		if (typeof (param) != "object") {
			return true
		}
		let res = false;
		try {
			res = (JSON.stringify(param) == "[]" || JSON.stringify(param) == "{}");
			if (!res) {
				res = true;
				for (let key in param) {
					if (Object.prototype.hasOwnProperty.call(param, key) && res == true) {
						let v = param[key];
						if (v != null) {
							res = false;
						}
					}
				}
			}
			return res
		} catch (error) {
			return res
		}
	}
	/**
	 * 去除空数据
	 * @param obj 
	 * @returns 
	 */
	static table_delEmpty(obj) {
		if (obj == null) {
			return null;
		}
		if (typeof (obj) != "object") {
			return obj;
		}
		Object.keys(obj).forEach((key) => {
			let value = obj[key];
			if (value != null) {
				if (typeof (value) == 'object') {
					Utils.table_delEmpty(value);
				}
			} else {
				delete obj[key];
			}
		});
		return obj;
	};

	/** 判断Array  [] 或 new Array {}为Object*/
	static isArray(param): boolean {
		if (param && typeof (param) == "object") {
			if (Object.prototype.toString.call(param) === '[object Array]') {
				return true
			}
		}
		return false
	}
	/** 判断 Object */
	static isObject(param): boolean {
		if (param && typeof (param) == "object") {
			if (Object.prototype.toString.call(param) === '[object Object]') {
				return true
			}
		}
		return false
	}
	/**
	 * 在table中查找值相等 返回key
	 * @param hashtable []或者{}
	 * @param value 欲比较的值
	 * @returns 
	 */
	static table_keyof(hashtable, value): any | null {
		if (!hashtable || typeof (hashtable) != "object") {
			return null;
		}
		if (hashtable instanceof Array) {
			for (let i = 0; i < hashtable.length; i++) {
				if (value == hashtable[i]) {
					return i;
				}
			}
		} else {
			let res = null;
			for (let i in hashtable) {
				if (Object.prototype.hasOwnProperty.call(hashtable, i) && res == null) {
					if (value == hashtable[i]) {
						res = i;
					}
				}
			}
			return res;
		}
		return null;
	}
	/**
	 * Object或Array的长度
	 * @param table 
	 * @returns 
	 */
	static table_length(table): number {
		if (!table || typeof (table) != "object") {
			return 0;
		}
		if (table instanceof Array) {
			return table.length;
		} else {
			let count = 0;
			for (let i in table) {
				if (Object.prototype.hasOwnProperty.call(table, i)) {
					count = count + 1;
				}
			}
			return count;
		}
	}
	/**
	 * table校验，返回自身或者{}、[]
	 * @param param 
	 * @param isArray 默认false 为空时返回{}
	 * @returns 
	 */
	static table_verify(param, isArray = false) {
		if (!param) {
			if (isArray) {
				return [];
			} else {
				return {};
			}
		}
		let propty = Object.prototype.toString.call(param);
		if (propty === '[object Object]' || propty == "[object Array]") {
			return param
		}
		if (isArray) {
			return [];
		} else {
			return {};
		}
	}

	/**
	 * table的深拷贝，不能进行json处理的
	 * @param obj 要拷贝的实例
	 * @returns 
	 */
	static table_DeepClone(obj) {
		if (obj == null) {
			return null;
		}
		// console.log("table的深拷贝===<", typeof (obj), obj)
		if (typeof (obj) != "object") {
			return obj;
		}
		// 判断拷贝的要进行深拷贝的是数组还是对象，是数组的话进行数组拷贝，对象的话进行对象拷贝
		let objClone = null;
		if (Array.isArray(obj)) {
			objClone = [];
		} else {
			objClone = {};
		};
		// 进行深拷贝的不能为空，并且是对象或者是
		if (obj != null && typeof (obj) === 'object') {
			let Data = Object.keys(obj);
			for (let i = 0; i < Data.length; i += 1) {
				if (obj[Data[i]] != null && typeof (obj[Data[i]]) === 'object') {
					objClone[Data[i]] = Utils.table_DeepClone(obj[Data[i]]);
				} else {
					objClone[Data[i]] = obj[Data[i]];
				}
			}
		}
		return objClone;
	}
	/**
	 * table排序 按ASCII字母排序 A-Z
	 * @param table 要排序的数组
	 * @param caseIgnore 是否忽略大小写 默认不忽略
	 */
	static table_sortAscii_AtoZ(table, caseIgnore: boolean = false) {
		if (!Utils.isObject(table) || !Utils.isArray(table)) {
			return null
		}
		if (Utils.isArray(table)) {
			table.sort(function (s1, s2) {
				let x1 = s1;
				let x2 = s2;
				if (caseIgnore == true) {
					x1 = s1.toUpperCase();
					x2 = s2.toUpperCase();
				}
				if (x1 < x2) {
					return -1;
				}
				if (x1 > x2) {
					return 1;
				}
				return 0;
			});
			return table;
		}
		if (Utils.isObject(table)) {
			let map = new Map();
			for (let key in table) {
				if (Object.prototype.hasOwnProperty.call(table, key)) {
					map.set(key, table[key]);
				}
			}
			if (map.size > 0) {
				let arrayLike = Array.from(map)
				//得到的array中索引0为map中的key,索引1为map中的value
				arrayLike.sort(function (a, b) {
					let x1 = a[0];
					let x2 = b[0];
					if (caseIgnore == true) {
						x1 = x1.toUpperCase();
						x2 = x2.toUpperCase();
					}
					if (x1 < x2) {
						return -1;
					}
					if (x1 > x2) {
						return 1;
					}
					return 0;
				})
				return arrayLike;
			}
			return null;
		}
		return null;
	}

	/** 时间相关 */
	/**
	 * 获取时间戳 精确到毫秒
	 * @returns number
	 */
	static timeEx(): number {
		return new Date().getTime()
	}
	/**
	 * 获取时间戳 精确到秒
	 * @returns number
	 */
	static time(): number {
		return Math.round(Utils.timeEx() / 1000)
	}
	/**
	 * 时间戳转时间
	 * @param num 
	 * @returns object {year:?,month:?,day:?,hour:?,minutes:?,seconds:?}
	 */
	static timeToDataArray(num: number): Object {
		if (Utils.isNull(num)) {
			return null
		}
		let size = num.toString().length

		if (size != 10 && size != 13) {
			return null
		}
		//时间戳为10位需*1000，时间戳为13位的话不需乘1000
		if (size == 10) {
			num = num * 1000
		}
		let date = new Date(num);

		let array = {
			year: date.getFullYear(),
			month: date.getMonth() + 1,
			day: date.getDate(),
			hour: date.getHours(),
			minutes: date.getMinutes(),
			seconds: date.getSeconds()
		}
		return array;
	}

	static formatDateYYYYMMDD(date: Date): string {
		const year = date.getFullYear();
		const month = (date.getMonth() + 1).toString().padStart(2, '0');
		const day = date.getDate().toString().padStart(2, '0');
		const hours = date.getHours().toString().padStart(2, '0');
		const minutes = date.getMinutes().toString().padStart(2, '0');
		const seconds = date.getSeconds().toString().padStart(2, '0');

		return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
	}
	/**
	 * 获取今天星期几
	 * @returns number 1~7
	 */
	static time_getWeekday(): number {
		let weekday = new Date().getDay();
		if (weekday == 0) {
			return 7
		}
		return weekday;
	}

	/**
	 * 是否是同一天
	 * @param onetime 要比较的时间戳（可为10或13位）
	 * @param twotime 要比较的时间戳（可为10或13位）
	 * @returns boolean
	 */
	static time_isSampleDay(onetime, twotime) {
		onetime = Number(onetime)
		twotime = Number(twotime)
		if (Utils.isNull(onetime) || Utils.isNull(twotime)) {
			return false
		}
		let oneArray = Utils.timeToDataArray(onetime)
		let twoArray = Utils.timeToDataArray(twotime)

		if (Utils.isNull(oneArray) || Utils.isNull(twoArray)) {
			return false
		}
		if (oneArray["year"] == twoArray["year"] && oneArray["month"] == twoArray["month"] && oneArray["day"] == twoArray["day"]) {
			return true
		}
		return false
	}
	/**
	 * 计算出剩余时间
	 * @param time 剩余时间 按照毫秒来计算
	 * @param isToTxt 是否返回文本格式 默认为false
	 */
	static time_Remaining(time, isToTxt = false) {
		if (Utils.isNull(time)) {
			return null
		}
		time = Number(time);
		/** 返回结构 */
		let res = {
			/** 天数 */
			day: 0,
			/** 小时数 */
			hours: 0,
			/** 分钟数 */
			minutes: 0,
			/** 秒数 */
			seconds: 0
		}
		//毫秒级别
		let onDayAllTime = (24 * 3600 * 1000);
		let onHoursAllTime = (3600 * 1000);
		let onMinutesAllTime = (60 * 1000);
		let onSecondsAllTime = (1000);

		let endTime = time;
		if (endTime >= onDayAllTime) {
			res.day = Math.floor(endTime / onDayAllTime);
			endTime = endTime % onDayAllTime;    //计算天数后剩余的毫秒数
		};
		if (endTime >= onHoursAllTime) {
			res.hours = Math.floor(endTime / onHoursAllTime);
			endTime = endTime % onHoursAllTime;    //计算小时后剩余的毫秒数
		}
		if (endTime >= onMinutesAllTime) {
			res.minutes = Math.floor(endTime / onMinutesAllTime);
			endTime = endTime % onMinutesAllTime;    //计算分钟数后剩余的毫秒数
		}
		if (endTime >= onSecondsAllTime) {
			res.seconds = Math.round(endTime / onSecondsAllTime);
			endTime = endTime % onSecondsAllTime;    //计算分钟数后剩余的毫秒数
		}

		if (isToTxt) {
			let txt = "";
			if (res.day > 0) {
				txt = txt + res.day + "天";
			}
			if (res.hours > 0 || txt != "") {
				txt = txt + res.hours + "时";
			}
			if (res.minutes > 0 || txt != "") {
				txt = txt + res.minutes + "分";
			}
			if (res.seconds > 0 || txt != "") {
				txt = txt + res.seconds + "秒";
			}
			return txt;
		} else {
			return res;
		}
	}

	//**文件相关 */
	/**
	 *  保存字符串内容到文件。效果相当于从浏览器下载了一个文件到本地。
	 * @param textToWrite 要保存的文件内容
	 * @param fileNameToSaveAs 要保存的文件名
	 */
	static file_saveForBrowser(textToWrite, fileNameToSaveAs) {
		if (sys.isBrowser) {
			let textFileAsBlob = new Blob([textToWrite], { type: 'application/json' });
			let downloadLink = document.createElement("a");
			downloadLink.download = fileNameToSaveAs;
			downloadLink.innerHTML = "Download File";
			if (window.webkitURL != null) {
				// Chrome allows the link to be clicked
				// without actually adding it to the DOM.
				downloadLink.href = window.webkitURL.createObjectURL(textFileAsBlob);
			}
			else {
				// Firefox requires the link to be added to the DOM
				// before it can be clicked.
				/**
				downloadLink.href = window.URL.createObjectURL(textFileAsBlob);
				downloadLink.onclick = destroyClickedElement;
				downloadLink.style.display = "none";
				document.body.appendChild(downloadLink);
				*/
			}
			downloadLink.click();
		}
	}

	/**
	 * 将ImageAsset图片 转换成SpriteFrame
	 * @param imageAsset 
	 * @returns 
	 */
	static image_ImageAssetToSpriteFrame(imageAsset: ImageAsset): SpriteFrame | null {
		if (imageAsset) {
			let spriteFrame = new SpriteFrame();
			let texture = new Texture2D();
			texture.image = imageAsset;
			spriteFrame.texture = texture;
			return spriteFrame
		}
		return null
	}
	/**
	 * 生成精灵帧
	 * @param width 宽
	 * @param height 高
	 * @param color 颜色
	 * @returns sprite frame
	 */
	static image_CreateDefaultSpriteFrame(width: number, height: number, color: Color = new Color(255, 255, 255, 255)): SpriteFrame {
		let count = width * height * 4;
		let data: any = new Uint8Array(count);
		for (var j = 0; j < count; j += 4) {
			data[j] = color.r // r
			data[j + 1] = color.g // g
			data[j + 2] = color.b // b
			data[j + 3] = color.a // a

		}
		let imageAsset = new ImageAsset();
		imageAsset.reset({
			_data: data,
			_compressed: false,
			width: width,
			height: height,
			format: Texture2D.PixelFormat.RGBA8888
		});

		let texture = new Texture2D();
		texture.reset({
			width: width,
			height: height,
			format: Texture2D.PixelFormat.RGBA8888
		})
		texture.image = imageAsset;

		let spriteFrame = new SpriteFrame();
		spriteFrame.texture = texture;
		// let spriteFrame = Utils.image_ImageAssetToSpriteFrame(imageAsset);
		//需要禁用其纹理的 packable 选项 不参与自动合图
		spriteFrame.packable = false;
		return spriteFrame
	}

	/**
	 * 创建一个2D节点
	 * @param name 节点名称
	 * @returns 
	 */
	static create_2DNode(name: string = null): Node {
		if (name != null) {
			name = String(name);
		}
		let node = new Node(name);
		node.layer = Layers.Enum.UI_2D;

		let uiTrans: UITransform = node.addComponent(UITransform);
		uiTrans.anchorPoint = new Vec2(0.5, 0.5);
		uiTrans.enabled = true;
		return node;
	}
	/**
	 * 创建一个2D图片节点
	 * @param name 节点名称
	 * @returns 
	 */
	static create_2DSprite(spriteFrame: SpriteFrame, name = null): Node {
		let node = this.create_2DNode(name);
		if (node) {
			let sprite: Sprite = node.addComponent(Sprite);
			sprite.sizeMode = 2;
			sprite.type = 0;
			sprite.trim = true;
			sprite.spriteFrame = spriteFrame;
			sprite.enabled = true;
		}
		return node;
	}
	/**
	 * 获取一段贝塞尔曲线
	 * @param ctrlPosArr 贝塞尔曲线控制点坐标数组
	 * @param precison 精度，需要计算的该条贝塞尔曲线上的点的数目
	 * @param resArr 该条贝塞尔曲线上的点（二维坐标）
	*/
	static getBezierPos(ctrlPosArr: Array<Vec2>, precison: number): Array<Vec2> {
		console.log(ctrlPosArr)
		let resArr: Array<Vec2> = new Array<Vec2>();

		/**贝塞尔曲线控制点数目（阶数）*/
		let number: number = ctrlPosArr.length;

		if (number < 2) {
			console.warn("控制点数不能小于 2");
			return resArr;
		}

		/**杨辉三角数据 */
		let yangHuiArr: Array<number> = Utils.getYangHuiTriangle(number);

		//计算坐标
		for (let i = 0; i < precison; i++) {

			let t: number = i / precison;
			let tmpX: number = 0;
			let tmpY: number = 0;

			for (let j = 0; j < number; j++) {

				tmpX += Math.pow(1 - t, number - j - 1) * ctrlPosArr[j].x * Math.pow(t, j) * yangHuiArr[j];

				tmpY += Math.pow(1 - t, number - j - 1) * ctrlPosArr[j].y * Math.pow(t, j) * yangHuiArr[j];
			}

			// resArr[i].x = tmpX;
			// resArr[i].y = tmpY;
			resArr[i] = new Vec2(tmpX, tmpY);
		}
		return resArr;
	}

	/**
	 * 获取杨辉三角对应阶数的值
	 * @param num 杨辉三角阶数
	 */
	static getYangHuiTriangle(num: number): Array<number> {
		//计算杨辉三角
		let yangHuiArr = new Array<number>();

		if (num === 1) {
			yangHuiArr[0] = 1;
		} else {
			yangHuiArr[0] = yangHuiArr[1] = 1;

			for (let i = 3; i <= num; i++) {
				let t = new Array<number>();
				for (let j = 0; j < i - 1; j++) {
					t[j] = yangHuiArr[j];
				}

				yangHuiArr[0] = yangHuiArr[i - 1] = 1;
				for (let j = 0; j < i - 2; j++) {
					yangHuiArr[j + 1] = t[j] + t[j + 1];
				}
			}
		}
		// console.log(yangHuiArr);
		return yangHuiArr;
	}

	/**
	 * 求位于一条线段上已知Y的点
	 * @param point1 
	 * @param point2 
	 * @param insertY 
	 */
	static countPointInSegmentByY(point1: Vec2, point2: Vec2, insertPtY: number) {
		let resPoint = new Vec2();
		try {
			//斜率
			let k = 0;
			if (point1.x == point2.x)//不存在斜率x=x1为直线方程90度
			{
				resPoint.x = point1.x;
				resPoint.y = insertPtY;
				return resPoint;
			}
			else if (point1.y == point2.y && point1.y != insertPtY)//y=y1为直线方程,0度,两条直线平行没有交点
			{
				return resPoint;
			} else if (point1.y == point2.y && point1.y == insertPtY)//0度，两条直线重合，任意点即为交点
			{
				resPoint.x = point1.x;
				resPoint.y = insertPtY;
				return resPoint;
			} else {
				k = (point2.y - point1.y) / (point2.x - point1.x);
				let b = point1.y - k * point1.x;

				let x = (insertPtY - b) / k;
				resPoint.x = x;
				resPoint.y = insertPtY;
			}
		} catch (err) {
			console.log("point1:", point1, "point2:", point2, insertPtY)
			error("countPointInSegmentByY:通过两点计算直线公式失败：", err);
		}
		return resPoint;

	}

	/**
	 * 3d对象环绕某个轴旋转一定角度，并保持3d对象相对于轴的角度不变。举例如月球环绕地球
	 * @param node 
	 * @param point 
	 * @param theta 
	 * @param moon 
	 */
	static rotate3DAround(node: Node, point: Vec3, theta: Vec3, moon: boolean = true) {
		let pos = node.getPosition()
		if (theta.x != 0) { // 绕x轴旋转
			let radian = Math.PI * theta.x / 180;
			let posx = -pos.z;
			let posy = pos.y;
			let pntx = -point.z;
			let pnty = point.y;
			let radius = Vec2.distance(new Vec2(posx, posy), new Vec2(pntx, pnty)); // 旋转半径
			let radianStart = Math.atan2(posy - pnty, posx - pntx); // 被旋转的节点相对于旋转点的起始角度
			let y = radius * Math.sin(radianStart + radian);
			let x = radius * Math.cos(radianStart + radian);
			let outx = pntx + x;
			let outy = pnty + y;
			node.setPosition(pos.x, outy, -outx);
			if (moon) {
				let eulerAngles = node.eulerAngles;
				node.setRotationFromEuler(eulerAngles.x + theta.x, eulerAngles.y, eulerAngles.z);
			}
		} else if (theta.y != 0) { // 绕y轴旋转
			let radian = Math.PI * theta.y / 180;
			let posx = pos.x;
			let posy = -pos.z;
			let pntx = point.x;
			let pnty = -point.z;
			let radius = Vec2.distance(new Vec2(posx, posy), new Vec2(pntx, pnty)); // 旋转半径
			let radianStart = Math.atan2(posy - pnty, posx - pntx); // 被旋转的节点相对于旋转点的起始角度
			let y = radius * Math.sin(radianStart + radian);
			let x = radius * Math.cos(radianStart + radian);
			let outx = pntx + x;
			let outy = pnty + y;
			node.setPosition(outx, pos.y, -outy);
			if (moon) {
				let eulerAngles = node.eulerAngles;
				node.setRotationFromEuler(eulerAngles.x, eulerAngles.y + theta.y, eulerAngles.z);
			}
		} else if (theta.z != 0) { // 绕z轴旋转
			let radian = Math.PI * theta.z / 180;
			let posx = pos.x;
			let posy = pos.y;
			let pntx = point.x;
			let pnty = point.y;
			let radius = Vec2.distance(new Vec2(posx, posy), new Vec2(pntx, pnty)); // 旋转半径
			let radianStart = Math.atan2(posy - pnty, posx - pntx); // 被旋转的节点相对于旋转点的起始角度
			let y = radius * Math.sin(radianStart + radian);
			let x = radius * Math.cos(radianStart + radian);
			let outx = pntx + x;
			let outy = pnty + y;
			node.setPosition(outx, outy, pos.z);
			if (moon) {
				let eulerAngles = node.eulerAngles;
				node.setRotationFromEuler(eulerAngles.x, eulerAngles.y, eulerAngles.z - theta.z);
			}
		}
	}

	/**
	 * 3d对象环绕某个轴旋转一定角度，并保持3d对象相对于轴的角度不变。举例如月球环绕地球
	 * @param node 
	 * @param position 
	 * @param rotaionEuler 
	 * @param point 
	 * @param theta 
	 * @param moon 
	 */
	static rotate3DAroundByPositionRotaion(node: Node, position: Vec3, rotaionEuler: Vec3, point: Vec3, theta: Vec3, moon: boolean = true) {
		let pos = position;
		if (theta.x != 0) { // 绕x轴旋转
			let radian = Math.PI * theta.x / 180;
			let posx = -pos.z;
			let posy = pos.y;
			let pntx = -point.z;
			let pnty = point.y;
			let radius = Vec2.distance(new Vec2(posx, posy), new Vec2(pntx, pnty)); // 旋转半径
			let radianStart = Math.atan2(posy - pnty, posx - pntx); // 被旋转的节点相对于旋转点的起始角度
			let y = radius * Math.sin(radianStart + radian);
			let x = radius * Math.cos(radianStart + radian);
			let outx = pntx + x;
			let outy = pnty + y;
			node.setPosition(pos.x, outy, -outx);
			if (moon) {
				let eulerAngles = rotaionEuler;
				node.setRotationFromEuler(eulerAngles.x + theta.x, eulerAngles.y, eulerAngles.z);
			}
		} else if (theta.y != 0) { // 绕y轴旋转
			let radian = Math.PI * theta.y / 180;
			let posx = pos.x;
			let posy = -pos.z;
			let pntx = point.x;
			let pnty = -point.z;
			let radius = Vec2.distance(new Vec2(posx, posy), new Vec2(pntx, pnty)); // 旋转半径
			let radianStart = Math.atan2(posy - pnty, posx - pntx); // 被旋转的节点相对于旋转点的起始角度
			let y = radius * Math.sin(radianStart + radian);
			let x = radius * Math.cos(radianStart + radian);
			let outx = pntx + x;
			let outy = pnty + y;
			node.setPosition(outx, pos.y, -outy);
			if (moon) {
				let eulerAngles = rotaionEuler;
				node.setRotationFromEuler(eulerAngles.x, eulerAngles.y + theta.y, eulerAngles.z);
			}
		} else if (theta.z != 0) { // 绕z轴旋转
			let radian = Math.PI * theta.z / 180;
			let posx = pos.x;
			let posy = pos.y;
			let pntx = point.x;
			let pnty = point.y;
			let radius = Vec2.distance(new Vec2(posx, posy), new Vec2(pntx, pnty)); // 旋转半径
			let radianStart = Math.atan2(posy - pnty, posx - pntx); // 被旋转的节点相对于旋转点的起始角度
			let y = radius * Math.sin(radianStart + radian);
			let x = radius * Math.cos(radianStart + radian);
			let outx = pntx + x;
			let outy = pnty + y;
			node.setPosition(outx, outy, pos.z);
			if (moon) {
				let eulerAngles = rotaionEuler;
				node.setRotationFromEuler(eulerAngles.x, eulerAngles.y, eulerAngles.z - theta.z);
			}
		}
	}

	static CopyTextToClipBoard(text: string) {
		if (window.navigator && window.navigator.clipboard) {
			window.navigator.clipboard.writeText(text)
		} else {
			let save = function (ev: ClipboardEvent) {
				ev.clipboardData.setData('text/plain', text);
				ev.preventDefault();
			}
			document.addEventListener('copy', save);
			document.execCommand('copy');
			document.removeEventListener('copy', save);
		}
	}


	static skipMoneyAfterThreshold(money: number, interval: number, threshold?: number): string {
		money = Number(money);
		const strMoney = Math.abs(money).toString();

		if (threshold && Math.abs(money) < threshold) {
			// 小于阀值
			return money.toString();
		}

		const len = strMoney.length;
		let count = 1;
		let ret: string | undefined;
		for (let i = len; i >= 0; i -= interval) {
			const s = len - count * interval + 1;
			const e = len - (count - 1) * interval;

			if (!ret) {
				ret = strMoney.substring(s - 1, e);
			} else {
				ret = strMoney.substring(s - 1, e) + "," + ret;
			}
			count++;
		}

		if (ret.charAt(0) === ",") {
			ret = ret.substring(1);
		}

		if (money < 0) {
			ret = "-" + ret;
		}

		if (!ret) {
			ret = money.toString();
		}

		return ret;
	}



	public static skipMoney(curMoney: number, isFlag: boolean, skipPostfix: boolean, replaceUnit?: [string, string]): string {
		replaceUnit = replaceUnit || ['', ''];
		let moneyStr: string | undefined;
		let curMoneyTmp = Number(curMoney);
		if (isNaN(curMoneyTmp)) {
			return curMoney.toString();
		}

		curMoneyTmp = Math.abs(curMoneyTmp);

		let money = curMoneyTmp.toString();
		let length = money.length;
		if (length <= 5) {
			moneyStr = this.skipMoneyAfterThreshold(curMoneyTmp, 3, 0);
		} else if (length <= 8) {
			let str = (curMoneyTmp / 10000).toFixed(4).substring(0, 5);
			if (str.endsWith('.')) {
				str = str.substring(0, str.length - 2);
			}
			str = (Number(str) / 1).toString();
			if (skipPostfix) {
				moneyStr = str;
			} else {
				moneyStr = str + (replaceUnit[0] || 'W');
			}
		} else if (length > 8) {
			let str = (curMoneyTmp / 100000000).toFixed(4).substring(0, 5);
			if (str.endsWith('.')) {
				str = str.substring(0, str.length - 2);
			}
			str = (Number(str) / 1).toString();
			if (skipPostfix) {
				moneyStr = str;
			} else {
				moneyStr = str + (replaceUnit[1] || 'E');
			}
		}

		if (curMoney < 0) {
			moneyStr = '-' + moneyStr;
		} else {
			if (isFlag) {
				moneyStr = '+' + moneyStr;
			}
		}

		if (!moneyStr) {
			moneyStr = curMoney.toString();
		}

		return moneyStr;
	}



	//复制到系统剪切板
	public static webCopyString(str: string, cb?: Function) {
		let success = false;

		var input = str + '';
		const el = document.createElement('textarea');
		el.value = input;
		el.setAttribute('readonly', '');
		// el.style.contain = 'strict';
		el.style.position = 'absolute';
		el.style.left = '-9999px';
		el.style.fontSize = '12pt'; // Prevent zooming on iOS

		const selection = getSelection()!;
		var originalRange = null;
		if (selection.rangeCount > 0) {
			originalRange = selection.getRangeAt(0);
		}
		document.body.appendChild(el);
		el.select();
		el.selectionStart = 0;
		el.selectionEnd = input.length;


		try {
			success = document.execCommand('copy');
		} catch (err) {
			if (window.navigator && window.navigator.clipboard) {
				window.navigator.clipboard.writeText(str)
			} else {
				let save = function (ev: ClipboardEvent) {
					ev.clipboardData.setData('text/plain', str);
					ev.preventDefault();
				}
				document.addEventListener('copy', save);
				document.execCommand('copy');
				document.removeEventListener('copy', save);
			}
		}

		document.body.removeChild(el);

		if (originalRange) {
			selection.removeAllRanges();
			selection.addRange(originalRange);
		}

		cb && cb(success);

		return true;
	}

	static formatMothDay(timestamp: number, isShowToday: boolean = true) {
		const now = new Date();
		const today = now.toISOString().split('T')[0];
		const inputDate = new Date(timestamp);
		const inputDateStr = inputDate.toISOString().split('T')[0];

		let str = inputDate.toLocaleDateString('zh-CN', { year: 'numeric', month: 'numeric', day: 'numeric' });;
		if (isShowToday) {
			if (inputDateStr === today) {
				str = '今天';
			} else if (inputDateStr === (new Date(now.getTime() + 24 * 60 * 60 * 1000)).toISOString().split('T')[0]) {
				str = '明天';
			}
		}
		return str;

	}


	static formatYearMonthDay(timestamp: number) {
		const date = new Date(timestamp * 1000); // 将时间戳转换为毫秒
		const year = date.getFullYear(); // 获取年份
		const month = (date.getMonth() + 1).toString().padStart(2, '0'); // 获取月份，月份从0开始，所以加1
		const day = date.getDate().toString().padStart(2, '0'); // 获取日期
		return `${year}/${month}/${day}`;
	}

	//格式化时间戳,转化为年月日
	static formatYearMonthDayByChinese(timestamp: number) {
		const date = new Date(timestamp * 1000); // 将时间戳转换为毫秒
		const year = date.getFullYear(); // 获取年份
		const month = (date.getMonth() + 1).toString(); // 获取月份，月份从0开始，所以加1
		const day = date.getDate().toString(); // 获取日期
		return `${year}年${month}月${day}日`;
	}

	//传入时间的差值  返回 时：分：秒 不足两位补0
	static formatHourMinute(cha: number) {
		cha = Math.floor(cha);
		let h = Math.floor(cha / 3600);
		let m = Math.floor((cha - h * 3600) / 60);
		let s = cha - h * 3600 - m * 60;
		let hh = h < 10 ? '0' + h : h;
		let mm = m < 10 ? '0' + m : m;
		let ss = s < 10 ? '0' + s : s;
		return hh + ':' + mm + ':' + ss;
	}



	static formatTwoDigits(num: number): string {
		return num.toString().padStart(2, '0');
	}


	static numberToHexString(number) {
		let hexString = number.toString(16);
		if (hexString.length === 1) {
			hexString = '0' + hexString; // 确保单位数字前补零
		}
		return '0x' + hexString;
	}


	static getDefaultHeadUrl(sex: number) {
		let defaultIcon = "resources@default_guest"
		if (sex) {
			defaultIcon = sex == 1 ? "resources@default_male" : "resources@default_female"
		}
		return defaultIcon;
	}

	static isValidEmail(email: string): boolean {
		const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
		return emailRegex.test(email);
	}



	/**
	 * 克隆对象包含方法
	 * @param obj 
	 * @param className 类名，需要无参构造函数 
	 * @returns 
	 */
	static cloneObject<T>(obj: T, className) {
		if (obj == null) {
			return null;
		}

		let newObj = new className();
		for (let key in obj) {
			if (obj[key] == null || obj[key] == undefined) {
				newObj[key] = null;
			} else {

				newObj[key] = obj[key];
			}
		}
		return newObj;
	}



	static deepCloneArray<T>(arr: T[]): T[] {
		return arr.map((item) => {
			if (Array.isArray(item)) {
				return Utils.deepCloneArray(item); // 递归调用深拷贝数组
			} else if (typeof item === 'object' && item !== null) {
				return JSON.parse(JSON.stringify(item)); // 对象使用JSON序列化和反序列化来实现深拷贝
			} else {
				return item; // 基本类型直接返回
			}
		});
	}

	/** 日志输出 替换console.table */
	static dump(...args: any[]) {
		if (args.length < 0) {
			return;
		}
		let backLog = Logger.realLog;
		let backContent = backLog;
		let color = "color:#ee7700;";
		let deLog = Utils.stack(3) + Utils.stack(4);
		backLog.call(null, "%c%s%s:", color, Logger.getDateString(), deLog);

		if (sys.platform == sys.Platform.DESKTOP_BROWSER) {
			backContent = Logger.realTable;
		}
		for (let i = 0; i < args.length; i++) {
			let type = args[i] ? typeof (args[i]) : null;
			if (args[i] && typeof (args[i]) == "object") {
				backContent.call(null, args[i]);
			} else {
				backContent.call(null, args[i]);
			}
		}
	}


	static getMatchStatus(data: IMatchItemInfo): EMatchState {
		// let delay = 0;
		let matchState = EMatchState.processing;
		let etime = data.etime;
		let stime = data.stime;
		let now = new Date().getTime() / 1000;
		if (now < stime) {
			matchState = EMatchState.hasNotStarted;
			// delay = etime - now;
		} else if (etime && now >= etime) {
			matchState = EMatchState.finish;
		} else {
			// delay = etime - now;
		}

		let tmpFixedMatchStatus = data.fixedMatchStatus;
		if (tmpFixedMatchStatus) {
			if (tmpFixedMatchStatus == 2)
				matchState = EMatchState.finish;
			// if tmpFixedMatchStatus == 1 and tmpDelayEnter == 1 then
			// timeStr = "延遲進場"
		}
		return matchState;
	}
}




export { Utils };


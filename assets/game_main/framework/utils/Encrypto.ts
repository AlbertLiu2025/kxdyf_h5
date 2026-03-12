/**
 * Name = Encrypt
 * URL = db://assets/framework/crypto/Encrypt.ts
 * Time = Thu Apr 07 2022 15:30:42 GMT+0800 (中国标准时间)
 * Author = xueya
 * 加解密
 */

import { error } from "cc";
import { Utils } from "framework/utils/Utils";

const _base64keyStr = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";

const BASE64C = [65, 66, 67, 68, 69, 70, 71, 72, 73, 74, 75, 76, 77, 78, 79, 80, 81, 82, 83, 84, 85, 86, 87, 88, 89, 90, 97, 98, 99, 100, 101, 102, 103, 104, 105, 106, 107, 108, 109, 110, 111, 112, 113, 114, 115, 116, 117, 118, 119, 120, 121, 122, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 43, 47];
const BASE64B = [62, -1, -1, -1, 63, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61, -1, -1, -1, -1, -1, -1, -1, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, -1, -1, -1, -1, -1, -1, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51]; //'A'=65,'a'=97,'0'=48,'+'=43,'/'=47 统一减43

export module Encrypt {
    //Unicode 转中文
    export function UnicodeDecode(str: string, delFault?: any) {
        if (!str) {
            return delFault || null
        }
        return eval("'" + str + "'");

    }
    //中文 转 Unicode 
    export function UnicodeEncode(convertStr: string, delFault?: any) {
        let stringBytes = stringToByte(convertStr)
        if (!stringBytes) {
            return delFault || null
        }
        return escape(convertStr).replace(/\%u/g, '\\u')
    }

    /**
     * 字符串转字节数组序列
     * @param str 要转换的字符串
     * @param isUTF8 是否UTF8编码 默认true
     * @returns 
     */
    export function stringToByte(str: string, isUTF8 = true): Array<number> | null {
        if (!str) {
            return null
        }
        str = String(str);
        let bytes = new Array();
        let len, c;
        len = str.length;
        if (isUTF8 == true) {
            for (let i = 0; i < len; i++) {
                c = str.charCodeAt(i);
                if (c >= 0x010000 && c <= 0x10FFFF) {
                    bytes.push(((c >> 18) & 0x07) | 0xF0);
                    bytes.push(((c >> 12) & 0x3F) | 0x80);
                    bytes.push(((c >> 6) & 0x3F) | 0x80);
                    bytes.push((c & 0x3F) | 0x80);
                } else if (c >= 0x000800 && c <= 0x00FFFF) {
                    bytes.push(((c >> 12) & 0x0F) | 0xE0);
                    bytes.push(((c >> 6) & 0x3F) | 0x80);
                    bytes.push((c & 0x3F) | 0x80);
                } else if (c >= 0x000080 && c <= 0x0007FF) {
                    bytes.push(((c >> 6) & 0x1F) | 0xC0);
                    bytes.push((c & 0x3F) | 0x80);
                } else {
                    bytes.push(c & 0xFF);
                }
            }
        } else {
            for (let i = 0; i < len; i++) {
                c = null;
                c = str.charCodeAt(i);
                bytes.push(c);
            }
            return bytes;
        }
        return bytes;
    }
    /**
     * 字节数组序列转字符串 默认UTF8编码 [0x24, 0x26, 0x28, 0x2A] ==> "$&C*"
     * @param bytes 要转换的字节数组
     * @param isUTF8 是否UTF8编码  默认true
     * @returns 
     */
    export function bytesToString(bytes: Array<number> | string | null, isUTF8 = true): string | null {
        if (!bytes) {
            return null
        }
        if (typeof bytes === 'string') {
            return bytes;
        }
        let str = [];
        let _arr = bytes;

        if (isUTF8 == true) {
            for (let i = 0; i < _arr.length; i++) {
                let one = _arr[i].toString(2);
                let v = one.match(/^1+?(?=0)/);
                if (v && one.length == 8) {
                    let bytesLength = v[0].length;
                    let store = _arr[i].toString(2).slice(7 - bytesLength);
                    for (let st = 1; st < bytesLength; st++) {
                        store += _arr[st + i].toString(2).slice(2);
                    }

                    str.push(String.fromCharCode(parseInt(store, 2)));

                    i += bytesLength - 1;
                } else {
                    str.push(String.fromCharCode(_arr[i]));
                }
            }
        } else {
            for (let i = 0; i < bytes.length; i++) {
                str.push(String.fromCharCode(bytes[i]));
            }
        }

        return str.join("");
    }

    /**
     * 字节数组转16进制字符串
     * @param arrBytes 字节数组
     * @return 转化后的字符串
     */
    export function bytesToHexString(arrBytes: any[]): string {
        let str = "";
        for (var i = 0; i < arrBytes.length; i++) {
            let tmp;
            let num: number = arrBytes[i];
            if (num < 0) {
                //此处填坑，当byte因为符合位导致数值为负时候，需要对数据进行处理
                tmp = (255 + num + 1).toString(16);
            } else {
                tmp = num.toString(16);
            }
            if (tmp.length == 1) {
                tmp = "0" + tmp;
            }
            str += tmp;
        }
        return str;
    }
    /**
     * 字符串转16进制
     * @param arr 
     * @returns 
     */
    export function stringToHex(arr: string) {
        if (!arr) {
            return null
        }
        arr = String(arr);
        let val = "";
        for (let i = 0; i < arr.length; i++) {
            if (val == "") {
                val = arr.charCodeAt(i).toString(16);
            }
            else {
                val += arr.charCodeAt(i).toString(16);
            }
        }
        return val;

    }

    /**
     * 将16进制转为字符串
     * @param str 
     */
    export function hexStringToString(arr: string): string {
        if (!arr) {
            return null
        }
        arr = String(arr);
        let val = "", len = arr.length / 2;
        for (var i = 0; i < len; i++) {
            val += String.fromCharCode(parseInt(arr.substring(i * 2, 2), 16));
        }
        console.log('16进制转字符串', val)
        return val;
    }
    /**
     * 将16进制字符串转为字节
     * @param arr 
     * @returns 
     */
    export function hexToByte(arr: string): number {
        return parseInt(arr, 16)
    }
    /**
     * 将16进制字符串转为字节数组
     * @param str 
     */
    export function hexStringToBytes(arr: string): [] {
        let hexlen = arr.length;
        let uint8Array: Uint8Array;

        if (hexlen % 2 == 1) {
            // 奇数
            hexlen++;
            uint8Array = new Uint8Array(hexlen / 2);
            arr = "0" + arr;
        } else {
            // 偶数
            uint8Array = new Uint8Array(hexlen / 2);
        }
        let j = 0;
        for (let i = 0; i < hexlen; i += 2) {
            uint8Array[j] = hexToByte(arr.substring(i, i + 2));
            j++;
        }
        let result: any = []; // byte队列
        for (let index = 0; index < uint8Array.byteLength; index++) {
            result.push(uint8Array[index])
        }
        return result;
    }

    //处理中文乱码问题
    export function utf8to16(str) {
        var out, i, len, c;
        var char2, char3;
        out = "";
        len = str.length;
        i = 0;
        while (i < len) {
            c = str.charCodeAt(i++);
            switch (c >> 4) {
                case 0: case 1: case 2: case 3: case 4: case 5: case 6: case 7:
                    out += str.charAt(i - 1);
                    break;
                case 12: case 13:
                    char2 = str.charCodeAt(i++);
                    out += String.fromCharCode(((c & 0x1F) << 6) | (char2 & 0x3F));
                    break;
                case 14:
                    char2 = str.charCodeAt(i++);
                    char3 = str.charCodeAt(i++);
                    out += String.fromCharCode(((c & 0x0F) << 12) |
                        ((char2 & 0x3F) << 6) |
                        ((char3 & 0x3F) << 0));
                    break;
            }
        }

        console.log('out:', out)
        return out;
    }
    //----------------UTF8 start---------------
    /**
     * utf8编码
     * @param str 
     * @returns 
     */
    export function utf8_encode(str: string): string {
        if (!str || !str.replace) {
            return;
        }
        str = str.replace(/\r\n/g, "\n");
        let utftext = "";
        for (let n = 0; n < str.length; n++) {
            let c = str.charCodeAt(n);
            if (c < 128) {
                utftext += String.fromCharCode(c);
            } else if ((c > 127) && (c < 2048)) {
                utftext += String.fromCharCode((c >> 6) | 192);
                utftext += String.fromCharCode((c & 63) | 128);
            } else {
                utftext += String.fromCharCode((c >> 12) | 224);
                utftext += String.fromCharCode(((c >> 6) & 63) | 128);
                utftext += String.fromCharCode((c & 63) | 128);
            }
        }
        return utftext;
    }
    /**
     * utf8解码
     * @param utftext 
     * @returns 
     */
    export function utf8_decode(utftext: string) {
        if (!utftext) {
            return ""
        }
        utftext = String(utftext);

        let str = "";
        let i = 0;
        let c = 0;
        let c1 = c;
        let c2 = c;
        while (i < utftext.length) {
            c = utftext.charCodeAt(i);
            if (c < 128) {
                str += String.fromCharCode(c);
                i++;
            } else if ((c > 191) && (c < 224)) {
                c1 = utftext.charCodeAt(i + 1);
                str += String.fromCharCode(((c & 31) << 6) | (c1 & 63));
                i += 2;
            } else {
                c1 = utftext.charCodeAt(i + 1);
                c2 = utftext.charCodeAt(i + 2);
                str += String.fromCharCode(((c & 15) << 12) | ((c1 & 63) << 6) | (c2 & 63));
                i += 3;
            }
        }
        return str;
    }
    //----------------base64 start---------------
    /**
     * base64 编码
     * @param input 
     * @param isUtf8Encode 
     * @returns 
     */
    export function base64_encode(input: string, isUtf8Encode?: boolean) {
        if (!input) {
            return null
        }
        input = String(input);
        let output = "";
        let chr1, chr2, chr3, enc1, enc2, enc3, enc4;
        let i = 0;
        if (isUtf8Encode) {
            input = utf8_encode(input);
        }
        while (i < input.length) {
            chr1 = input.charCodeAt(i++);
            chr2 = input.charCodeAt(i++);
            chr3 = input.charCodeAt(i++);
            enc1 = chr1 >> 2;
            enc2 = ((chr1 & 3) << 4) | (chr2 >> 4);
            enc3 = ((chr2 & 15) << 2) | (chr3 >> 6);
            enc4 = chr3 & 63;
            if (isNaN(chr2)) {
                enc3 = enc4 = 64;
            } else if (isNaN(chr3)) {
                enc4 = 64;
            }
            output = output +
                _base64keyStr.charAt(enc1) + _base64keyStr.charAt(enc2) +
                _base64keyStr.charAt(enc3) + _base64keyStr.charAt(enc4);
        }
        if (input.length > 0 && output.length < 1) {
            return null
        }
        return output;
    }

    /**
     * base64解密
     * @param input 
     * @param isUtf8Decode 
     * @returns 
     */
    export function base64_decode(input: string, isUtf8Decode?: boolean) {
        if (!input) {
            return null
        }
        input = String(input);

        let output = "";
        let outBytes = [];
        let chr1, chr2, chr3;
        let enc1, enc2, enc3, enc4;
        let i = 0;
        input = input.replace(/[^A-Za-z0-9\+\/\=]/g, "");
        while (i < input.length) {
            enc1 = _base64keyStr.indexOf(input.charAt(i++));
            enc2 = _base64keyStr.indexOf(input.charAt(i++));
            enc3 = _base64keyStr.indexOf(input.charAt(i++));
            enc4 = _base64keyStr.indexOf(input.charAt(i++));
            chr1 = (enc1 << 2) | (enc2 >> 4);
            chr2 = ((enc2 & 15) << 4) | (enc3 >> 2);
            chr3 = ((enc3 & 3) << 6) | enc4;
            output = output + String.fromCharCode(chr1);
            if (enc3 != 64) {
                output = output + String.fromCharCode(chr2);
            }
            if (enc4 != 64) {
                output = output + String.fromCharCode(chr3);
            }
        }
        if (isUtf8Decode) {
            output = utf8_decode(output);
        }

        if (input.length > 0 && output.length < 1) {
            return null
        }
        return output;
    };
    /**
     * base64转无符号字节数组
     * @param base64String 
     * @returns 
     */
    export function base64ToUint8Array(base64String) {
        let padding = '='.repeat((4 - base64String.length % 4) % 4);
        let base64 = (base64String + padding)
            .replace(/\-/g, '+')
            .replace(/_/g, '/');

        let rawData = base64_decode(base64);
        let outputArray = new Uint8Array(rawData.length);

        for (let i = 0; i < rawData.length; ++i) {
            outputArray[i] = rawData.charCodeAt(i);
        }
        return outputArray;
    }
    /**
     * 无符号字节数组转base64字符串
     * @param buffer 
     * @returns 
     */
    export function arrayBufferToBase64(buffer) {
        let binary = '';
        let bytes = new Uint8Array(buffer);
        let len = bytes.byteLength;
        for (var i = 0; i < len; i++) {
            binary += String.fromCharCode(bytes[i]);
        }
        return base64_encode(binary);
    }

    /**
     * ArrayBuffer转字符串
     * @param buffer 待转换的ArrayBuffer
     * @param isSymbol 是否有符号 默认false 无符号
     * @param isUTF 是否UTF编码 默认 false 非UTF编码
     * @returns 
     */
    export function arrayBufferToString(buffer: ArrayBuffer, isSymbol: boolean = false, isUTF = false): string | null {
        if (!buffer || buffer?.byteLength == null) {
            return null;
        }
        let bytes = [];
        let byteArray;
        let str = "";
        if (isSymbol == true) {
            byteArray = new Int8Array(buffer);
            for (let index = 0; index < byteArray.byteLength; index++) {
                bytes[index] = byteArray[index]
            }
        } else {
            byteArray = new Uint8Array(buffer);
            for (let index = 0; index < byteArray.byteLength; index++) {
                bytes[index] = byteArray[index]
            }
        }
        if (bytes.length > 0) {
            str = bytesToString(bytes, isUTF);
        }
        return str;
    }

    /**
     * 字符串转ArrayBuffer
     * @param str 待转换的字符串
     * @param isSymbol 是否有符号 默认false 无符号
     * @param isUTF 是否UTF编码 默认 false 非UTF编码
     * @returns ArrayBuffer
     */
    export function stringToArrayBuffer(str: string, isSymbol: boolean = false, isUTF = false): ArrayBuffer | null {
        if (!str) {
            return null;
        }
        str = String(str);
        let bytes = stringToByte(str, isUTF);
        //构建正文数据
        let newBuffer = new ArrayBuffer(bytes.length);
        let newDataView = new DataView(newBuffer);
        //写正文
        if (isSymbol == true) {
            for (let index = 0; index < bytes.length; index++) {
                newDataView.setInt8(index, bytes[index]);
            }
        } else {
            for (let index = 0; index < bytes.length; index++) {
                newDataView.setUint8(index, bytes[index]);
            }
        }
        let arrayBuffer = newDataView.buffer.slice(0, newDataView.buffer.byteLength)
        return arrayBuffer;
    }

    /**
     * 字节数组转Uint8数组
     * @param bytes 待转换的字节数组 Array<number>
     * @param isSymbol 是否带符号 默认false不带
     * @returns Uint8Array | Int8Array | null
     */
    export function bytesToUint8Array(bytes: Array<number>, isSymbol: boolean = false): Uint8Array | Int8Array | null {
        if (!bytes || bytes.length == null) {
            return null;
        }
        //构建正文数据
        let newBuffer = new ArrayBuffer(bytes.length);
        let newDataView = new DataView(newBuffer);
        let array: Uint8Array | Int8Array;
        if (isSymbol == true) {
            for (let index = 0; index < bytes.length; index++) {
                newDataView.setInt8(index, bytes[index]);
            }
            let arrayBuffer = newDataView.buffer.slice(0, newDataView.buffer.byteLength)
            array = new Int8Array(arrayBuffer);
        } else {
            for (let index = 0; index < bytes.length; index++) {
                newDataView.setUint8(index, bytes[index]);
            }
            let arrayBuffer = newDataView.buffer.slice(0, newDataView.buffer.byteLength)
            array = new Uint8Array(arrayBuffer);
        }
        return array
    }
    //-------------------------------AES-----------------------------------------
    export function createWordArray(): WordArray {
        return utf8Parse("");
    }

    /**
     * AES 加密
     * @param msg 
     * @param key 
     * @param iv 
     * @returns 
     */
    export function aesEncrypt(msg: string, key: string, iv: string): string {
        // msg = String(msg);
        // key = String(key);
        // iv = String(iv);

        let encrypt = CryptoJS.AES.encrypt(msg, utf8Parse(key), {
            iv: utf8Parse(iv),
            mode: CryptoJS.mode.CBC,
            padding: CryptoJS.pad.Pkcs7
        });
        return encrypt.toString(); //base64输出的
    }

    /**
     * AES 解密
     * @param str 
     * @param key 
     * @param iv 
     * @returns 
     */
    export function aesDecrypt(str: string, key: string, iv: string): string {
        // str = String(str);
        // key = String(key);
        // iv = String(iv);
        let decrypt = CryptoJS.AES.decrypt(str, utf8Parse(key), { 
            iv: utf8Parse(iv),
            mode: CryptoJS.mode.CBC,
            padding: CryptoJS.pad.Pkcs7
        });
        // let HexData = CryptoJS.enc.Hex.stringify(decrypt);
        let HexData = decrypt.toString(CryptoJS.enc.Utf8);
        return HexData //Hex输出的
    }


    /**
     * 字符串转WordArray
     * @param utf8Str 
     * @returns 单词集合 WordArray
     */
    function utf8Parse(utf8Str: any): WordArray {
        return CryptoJS.enc.Utf8.parse(utf8Str);
    }
    /**
     * 字节加密
     * @param bytes 要加密的正文字节数组,hex的bytes,
     * @param key 加密密钥
     * @returns 
     */
    export function bufferBytesEncodeAES(hexBytes: any[], key: string): [] {
        if (!hexBytes || hexBytes?.length == 0) {
            return null;
        }
        key = String(key);
        let wordArray_key = utf8Parse(key);    //十六位十六进制数作为密钥

        let random_iv = String(Utils.timeEx());
        let random_ivBytes = stringToByte(random_iv);
        let iv_Bytes = random_ivBytes.slice(0, 16);
        //测试
        // iv_Bytes = [0]//[111, 213, 154, 102, 11, 69, 249, 218, 251, 165, 244, 207, 253, 215, 152, 200]
        if (iv_Bytes.length < 16) {
            let iv_padding = 16 - iv_Bytes.length;
            for (let i = 0; i < iv_padding; i++) {
                iv_Bytes[iv_Bytes.length] = 0;
            };
        }
        //真实的数据WordArray
        let wordArray_iv = CryptoJS.enc.Hex.parse(bytesToHexString(iv_Bytes));  //十六位十六进制数作偏移量(字节转十六进制字符串 再转WordArray)
        // console.log("IV字节：", iv_Bytes);
        // console.log("输出IV这个字节：", wordArray_iv.toString(), hexStringToBytes(wordArray_iv.toString()));

        let hexString = bytesToHexString(hexBytes);

        let encrypt = CryptoJS.AES.encrypt(CryptoJS.enc.Hex.parse(hexString), wordArray_key, {
            iv: wordArray_iv,
            mode: CryptoJS.mode.CBC,
            padding: CryptoJS.pad.Pkcs7
        });
        let res_Base64Data = encrypt.toString();
        let res_BytesData = base64ToUint8Array(res_Base64Data);

        let enBytes: any = [];

        for (let i = 0; i < iv_Bytes.length; i++) {
            enBytes[enBytes.length] = iv_Bytes[i];
        }
        for (let i = 0; i < res_BytesData.length; i++) {
            enBytes[enBytes.length] = res_BytesData[i];
        }
        // console.log("加密后的正文 base64：", res_Base64Data)
        // console.log("加密后的正文 字节数组：", res_BytesData)
        // console.log("加密的IV数组：", iv_Bytes)
        // console.log("加密后的数组：", enBytes)
        // console.log("=============DECODE开始解密=================")
        // let res = byteToString(bufferBytesDecodeAES(enBytes, key));
        // console.log("解密结果:", res)
        return enBytes;
    }
    /**
     * 字节解密
     * @param bytes 要解密的正文字节数组,hex的bytes,
     * @param key 解密密钥
     * @returns 字节数组或空
     */
    export function bufferBytesDecodeAES(hexBytes: any[], key: string): any[] | null {
        if (hexBytes.length <= 16) {
            error("bufferBytesDecodeAES：解密字节出错 字节长度小于16")
            return null;
        }
        let IV_Bytes = hexBytes.slice(0, 16);  //IV字节
        let new_HexBytes = hexBytes.slice(16, hexBytes.length);
        key = String(key);
        //真实的数据WordArray
        let wordArray_key = utf8Parse(key);    //十六位十六进制数作为密钥
        let wordArray_iv = CryptoJS.enc.Hex.parse(bytesToHexString(IV_Bytes));  //十六位十六进制数作偏移量(字节转十六进制字符串 再转WordArray)

        // console.log("剩余的Bytes：", new_HexBytes);
        // console.log("解密的IV数组：", IV_Bytes, wordArray_iv)

        let base64EnCode = arrayBufferToBase64(new_HexBytes)//arrayBufferToBase64(new_HexBytes);
        // console.log("Base64加密的字节：", base64EnCode);

        let decrypt = CryptoJS.AES.decrypt(base64EnCode, wordArray_key, {
            iv: wordArray_iv,
            mode: CryptoJS.mode.CBC,
            padding: CryptoJS.pad.Pkcs7
        });

        let HexData = decrypt.toString();
        let res_BytesData: any[] = hexStringToBytes(HexData)

        let hex_IV = wordArray_iv.toString();
        let bytes_IV = hexStringToBytes(hex_IV);


        // console.log("解密后的正文 Hex：", HexData)
        // console.log("解密后的正文 字节数组：", res_BytesData)
        // console.log("解密的IV数组：必须相等：", IV_Bytes, bytes_IV)

        let content_Bytes = [];
        content_Bytes = res_BytesData.slice(0, res_BytesData.length);
        // console.log("正确的正文字节：", content_Bytes)

        // let res = byteToString(content_Bytes);
        // console.log("解密结果:", res)

        return content_Bytes
    }

    //-------------------------------Json扩展-----------------------------------------
    /**
     * json编码,通常将一个对象或数组编码成字符串的形式,等价于 json.stringify
     * @param value 值要转换的JavaScript值，通常是对象或数组。
     * @param replacer 替换用于转换结果的函数。
     * @param space 空格将缩进、空格和换行字符添加到返回值JSON文本中，以便于阅读。
     * @returns 结果:字符串
     */
    export function JsonEncode(value: any, replacer?: (this: any, key: string, value: any) => any, space?: string | number): string {
        let res = ""
        try {
            res = JSON.stringify(value, replacer, space)
        } catch (error) {
            console.error("JsonEncode Error:" + error)
        }
        return res
    }
    export function JsonEncode2(value: any, replacer?: (number | string)[] | null, space?: string | number): string {
        let res = ""
        try {
            return JSON.stringify(value, replacer, space)
        } catch (error) {
            console.error("JsonEncode Error:" + error)
        }
        return res
    }
    /**
     * json解码，将一个json格式的字符串解码成对象的形式,等价于 json.parse
     * @param text json字符串
     * @param reviver 
     */
    export function JsonDecode(text: string, reviver?: (this: any, key: string, value: any) => any): any {
        if (!text || text == "") {
            return text
        }
        let res = null
        try {
            return JSON.parse(text, reviver)
        } catch (error) {
            console.error("解析Json出错,", text)
            console.error("JsonDecode Error:" + error)
        }
        return res
    }

    /**
     * pako.js基于zlib实现的inflate解压 有 {head+扩展数据} 组成
     * @param str 
     * @returns 
     */
    export function UnZlibZip(str) {
        if (!str) {
            return null
        }
        let data = null
        try {
            // @ts-ignore
            data = pako.inflate(str, { to: 'string' });
        } catch (error) {
            console.error(error)
        }
        return data;
    }
    /**
     * pako.js基于zlib实现的deflate压缩 有 {head+扩展数据} 组成
     * @param data 要压缩的数据 支持 Uint8Array | String
     * @param level 默认 9 压缩等级 0~9 0表示不压缩 数字越大压缩率越高 时间越久
     * @returns 
     */
    export function ZlibZip(data, level?: number) {
        if (!data) {
            return null
        }
        let binaryString = null
        try {
            //@ts-ignore
            binaryString = pako.deflate(data, {
                to: 'string',
                level: level || 9
            });
        } catch (error) {
            console.error(error)
        }
        return binaryString;
    }

    /**
     * pako.js基于zlib实现的inflateRaw解压 无格式头
     * @param str 
     * @returns 
     */
    export function UnZlibZipRaw(str) {
        if (!str) {
            return null
        }
        let data = null
        try {
            // @ts-ignore
            data = pako.inflateRaw(str, { to: 'string' });
        } catch (error) {
            console.error(error)
        }
        return data;
    }
    /**
     * pako.js基于zlib实现的deflateRaw压缩 无格式头
     * @param data 要压缩的数据 支持 Uint8Array | String
     * @param level 默认 9 压缩等级 0~9 0表示不压缩 数字越大压缩率越高 时间越久
     * @returns 
     */
    export function ZlibZipRaw(data, level?: number) {
        if (!data) {
            return null
        }
        let binaryString = null
        try {
            //@ts-ignore
            binaryString = pako.deflateRaw(data, {
                to: 'string',
                level: level || 9
            });
        } catch (error) {
            console.error(error)
        }
        return binaryString;
    }

    /**
     * pako.js基于zlib实现的unzip解压
     * @param str 
     * @returns 
     */
    export function UnGZip(str) {
        if (!str) {
            return null
        }
        let data = null
        try {
            // @ts-ignore
            data = pako.ungzip(str, { to: 'string' });
        } catch (error) {
            console.error(error)
        }
        return data;
    }
    /**
     * pako.js基于zlib实现的gzip压缩  有 {head+扩展数据} 组成
     * 用gzip压缩的内容,infalte和ungzip都是可以解压的，因为解压的内容只包含数据
     * @param data 要压缩的数据 支持 Uint8Array | String
     * @param level 默认 9 压缩等级 0~9 0表示不压缩 数字越大压缩率越高 时间越久
     * @returns 
     */
    export function GZip(data, level?: number) {
        if (!data) {
            return null
        }
        let binaryString = null
        try {
            //@ts-ignore
            binaryString = pako.gzip(data, {
                gzip: true,
                to: 'string',
                level: level || 9
            });
        } catch (error) {
            console.error(error)
        }
        return binaryString;
    }

    export function consoleStr(data) {
        let startIndex = 0
        let endIndex = data.byteLength
        let code = [] // Unicode编码字符
        for (let index = startIndex; index < endIndex; index++) {
            code.push(data[index])
        }
        // UTF.Decode_UTF8(()=>{
        //     if(startIndex < endIndex){
        //         return data[startIndex++]
        //     }else{
        //         return null  // 返回null时会退出此转换函数
        //     }
        // },(resCode)=>{
        //     code.push(resCode)
        // });
        // UTF.Decode_UTF8_to_UTF16(function () {
        //     console.log(`startIndex:${startIndex}  endIndex:${endIndex}`)
        //     if(startIndex < endIndex){
        //         return data[startIndex++]
        //     }else{
        //         return null  // 返回null时会退出此转换函数
        //     }
        // }, (char) => {
        //     if(char){
        //         code.push(char);
        //     }else{
        //         // console.log("空数据==>")
        //     }
        // })
        let strData: string = code.reduce((prev, next) => {
            return prev + String.fromCharCode(next);
        }, '');
        console.log("输出字符串>>>")
        console.log(utf8_decode(strData))
        return strData
    }

    //解压方法：将php返回的数据先 unBase64 再 unGzip
    export function syncUnBase64UngzipCheckJsonFormatForTs(str:string) {
        
        let gzipBuffer:string = base64_decode(str);
        if (gzipBuffer){
            let ret:string =  UnGZip(gzipBuffer);
            if (ret){
                return {isSuccess:true,jsonStr:ret};
            }
        }

        return {isSuccess:false,jsonStr:""};
    }

    //压缩方法：将数据先Gzip后 再 unBase64
    export function syncZipBase64CheckJsonFormatForTs(str:string) {
        let gzipBuffer:string = ZlibZip(str);
        if (gzipBuffer){
            let ret:string = base64_encode(gzipBuffer);
            if (ret){
                return {isSuccess:true,jsonStr:ret};
            }
        }

        return {isSuccess:false,jsonStr:""};
    }

}


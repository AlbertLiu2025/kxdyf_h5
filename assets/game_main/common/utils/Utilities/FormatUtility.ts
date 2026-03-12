

export class FormatUtility {

    // TODO 测试6000时有bug
    // 将数字格式化为每三位加一个逗号的格式
    public static FormatThousand0(num: number, dig: number = 2) {
        if (dig == undefined || dig < 0) {
            dig = 2;
        }
        let n = num;
        let r = "";
        let mod = 0;
        do {
            mod = n % 1000;
            n = n / 1000;
            r = ~~mod + (!!r ? "," + r : "")
        } while (n > 1)

        if (dig == 0) {
            return r;
        }

        let strNumber = num + "";
        let index = strNumber.indexOf(".");
        if (index > 0) {
            // let val = strNumber.substring(index, index + dig + 1);
            // let lastChar: string;
            // while (true) {
            //     lastChar = val.substring(val.length - 1, val.length);
            //     if (lastChar != "0" && lastChar != ".") {
            //         break;
            //     }
            //     val = val.substring(0, val.length - 1);
            // }
            r += strNumber.substring(index);
        }
        return r;
    }

    // 将数字格式化为每三位加一个逗号的格式
    public static FormatThousand(num: number, decimals: number = 2) {
        let numberStr = (num + '').replace(/[^0-9+-Ee.]/g, '');

        let n = !isFinite(+numberStr) ? 0 : +numberStr,
            prec = !isFinite(+decimals) ? 0 : Math.abs(decimals),
            sep = ',',
            dec = '.',
            s,
            toFixedFix = function (n: number, prec: number) {
                let k = Math.pow(10, prec);
                // return '' + Math.ceil(n * k) / k; // 四舍五入
                return '' + Math.floor(n * k + 0.000001) / k; // 向下取整
            };

        s = (prec ? toFixedFix(n, prec) : '' + Math.round(n)).split('.');

        let re = /(-?\d+)(\d{3})/;
        while (re.test(s[0])) {
            s[0] = s[0].replace(re, '$1' + sep + '$2');
        }

        // 小数为不足要求个数时，是否补足0
        // if ((s[1] || '').length < prec) {
        //   s[1] = s[1] || '';
        //   s[1] += new Array(prec - s[1].length + 1).join('0');
        // }

        return s.join(dec);
    }

    // 将数字格式化为每三位加一个逗号的格式，并保留指定位数的有效数字
    // 注意点：取整方式是截断取整，因此仅支持向下取整方式。不支持四舍五入和向上取整。
    public static FormatThousand11(num: number, decimals: number = 2) {
        decimals = !isFinite(+decimals) ? 0 : Math.abs(decimals);
        // 转换为字符串类型
        let str = String(num);

        // 判断是否有小数部分
        if (str.indexOf('.') !== -1) {
            let parts = str.split('.');

            // 获取整数部分
            let integerPart = parts[0];

            // 添加千分位分隔符
            for (let i = integerPart.length; i > 3; i -= 3) {
                integerPart = integerPart.slice(0, i) + ',' + integerPart.slice(i);
            }

            // 不需要小数则直接返回整数部分
            if (decimals <= 0) {
                return integerPart;
            }

            // 返回结果（包含小数点）
            return integerPart + '.' + parts[1].substring(0, decimals);
        } else {
            // 没有小数部分则直接返回原值
            return str;
        }
    };


    public static HasKeyInObj(t: object, k: string): boolean {
        if (t === undefined || t === null) {
            return false;
        }
        if (k === undefined || k === null || k === '') {
            return false;
        }
        return t.hasOwnProperty(k);
        // return k in t;
    }

    /** 获取number */
    public static GetNumFromObj(t: object, k: string): number {
        if (!FormatUtility.HasKeyInObj(t, k)) {
            return;
        }
        if (t[k] == '') {
            return;
        }
        return Number(t[k]);
    }

    /** 获取string */
    public static GetStrFromObj(t: object, k: string): string {
        if (!FormatUtility.HasKeyInObj(t, k)) {
            return;
        }
        return t[k];
    }

    /** 获取字典 */
    public static GetMapFromObj(t: object, k: string): any {
        if (!FormatUtility.HasKeyInObj(t, k)) {
            return;
        }
        if (t[k].constructor.toString().indexOf("Object") === -1) {
            return;
        }
        return t[k];
    }

    /** 获取数组 */
    public static GetArrFromObj(t: object, k: string): Array<any> {
        if (!FormatUtility.HasKeyInObj(t, k)) {
            return;
        }
        // if (!Array.isArray(t[k])) {
        if (t[k].constructor.toString().indexOf("Array") === -1) {
            return;
        }
        return t[k];
    }

}
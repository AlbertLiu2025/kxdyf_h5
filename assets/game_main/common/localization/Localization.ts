import { Utils } from 'framework/utils/Utils';
import * as i18n from '../../../../extensions/i18n/assets/LanguageData'
import { log } from 'cc';
export enum I18nCode {
    ZH = 'zh', // 中文
    TH = 'th', // 泰语
    ID = 'id', // 印尼
    VN = 'vn', // 越南
}
export class Localization {

    public static getPath(path:string) {
        return Utils.string_format(path, i18n._language)
    }

    public static changeLanguage(code: I18nCode) {
        if (i18n._language !== code) {
            i18n.init(code);
            i18n.updateSceneRenderers();
        }
    }

    static getString(key:string, ...args: string[]) {
        let str = i18n.t(key)
        if (args && args.length > 0) {
            let [a,b,c,d,e,f,g] = args
            str = Utils.string_format(str, a,b,c,d,e,f,g)
        }
        return str
    }

}
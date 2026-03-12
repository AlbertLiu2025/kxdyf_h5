import { AnimationClip, Color, error, resources, Sprite, sys } from "cc";
import AppConst from "common/config/AppConst";

let AppUtils = {
  _sv_console_1_logOri: null,
  _sv_console_2_logOri: null,
  _sv_console_err_logOri: null,


  hackSysLog() {
    if (this._initHackLog) { return; }; this._initHackLog = true;

    let _logArr = []

    // 每条最大长度
    let MAX_STR_LEN = 1300

    // 排除字符串
    let excludeStr = { ["Can't find letter definition in texture"]: 1 }

    // 记录日志
    let push_log = function (...arg) {
      // 切割为小段
      let ignore = false
      let logStr = arg.join(" ")
      let strLen = logStr.length
      for (let idx = 0; idx < strLen;) {
        let endIdx = idx + MAX_STR_LEN

        let splitStr = logStr.slice(idx, endIdx)
        for (let excStr in excludeStr) {
          if (splitStr.indexOf(excStr, 0) == 0) {
            ignore = true
            break
          }
        }
        if (!ignore) {
          _logArr.push("_" + _logArr.length + "_=> " + splitStr + (endIdx < strLen ? "-->" : ""))
        }
        idx = endIdx
      }
      return ignore
    }

    let consoleLogErrDef = function (...arg) {
      if (AppUtils._sv_console_err_logOri) { AppUtils._sv_console_err_logOri.call(console, ...arg) }
    }

    let consoleLogDef = function (...arg) {
      // let ignore = push_log(...arg) !ignore &&
      let isShowConsoleLog = AppConst.isShowLog;
      if (isShowConsoleLog) {
        if (AppUtils._sv_console_1_logOri) { AppUtils._sv_console_1_logOri.call(console, ...arg) }
        if (AppUtils._sv_console_2_logOri) { AppUtils._sv_console_2_logOri.call(console, ...arg) }
      }
    }

    if (!AppUtils._sv_console_1_logOri) { AppUtils._sv_console_1_logOri = window['log'] }
    if (!AppUtils._sv_console_2_logOri) { AppUtils._sv_console_2_logOri = console.log }
    if (!AppUtils._sv_console_err_logOri) { AppUtils._sv_console_err_logOri = console.error }

    console.error = consoleLogErrDef;
    console.log = consoleLogDef
  }
}



export default AppUtils;

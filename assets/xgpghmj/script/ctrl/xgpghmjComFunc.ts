import { find } from "cc";
import { IChiPengGangGroup } from "../config/xgpghmjProtoInterface";
import { UITransform } from "cc";
import { audioCfg } from "../config/xgpghmjConst";
import { kAudioMrg } from "common/base/audioManager";
import { xgpghmjGameData } from "../data/xgpghmjGameData";
import { EXGPGHMJOPCODE } from "../config/xgpghmjOpcode";

let xgpghmjComFunc = {

    //判断是否是操作人 所有牌加起来==14
    checkIsOperator(cardCount: number, groups: IChiPengGangGroup[] = []) {
        if (cardCount >= 14)
            return true
        let gCount = 0;
        // if(groups.length){
        // groups.forEach(( group )=>{
        //     gCount += group.cards.length;
        // })
        gCount += groups.length * 3;
        // }
        console.log("gCount:", cardCount, gCount, groups)

        if (cardCount + gCount >= 14)
            return true

        return false
    },


    playCardAudio(card: number, userId: number) {
        let sex = 1;
        let userInfo: any = xgpghmjGameData.getInstance().getPlayerInfo(userId) || {}
        if (userInfo)
            sex = userInfo.sex || 1;

        let name = "majiangzi/";
        if (card >= 0x01 && card <= 0x09) {
            name += `m_wan_${card - 0x00}_1`
        } else if (card >= 0x11 && card <= 0x19) {
            name += `m_tong_${card - 0x10}_1`
        } else if (card >= 0x21 && card <= 0x29) {
            name += `m_tiao_${card - 0x20}_1`
        } else if (card >= 0x31 && card <= 0x43) {
            let index = card - 0x30
            if (index < 5) {
                name += `m_feng_${index}_1`
            } else {
                index = card - 0x40
                name += `m_zi_${index}_1`
            }
        }

        if (sex == 2)
            name = name.replace("m_", "w_")

        let path = audioCfg.getAudioPath(name, sex);
        kAudioMrg.playSound(path);
    },


    playOperatorAudio(opCode: EXGPGHMJOPCODE, userId: number) {
        let sex = 1;
        let userInfo: any = xgpghmjGameData.getInstance().getPlayerInfo(userId) || {}
        if (userInfo)
            sex = userInfo.sex || 1;

        let name = "";
        switch (opCode) {
            case EXGPGHMJOPCODE.OPE_LEFT_CHI:
                name = 'chi_1'
                break;
            case EXGPGHMJOPCODE.OPE_GANG:
            case EXGPGHMJOPCODE.OPE_AN_GANG:
            case EXGPGHMJOPCODE.OPE_BU_GANG:
                name = 'gang_1'
                break;
            case EXGPGHMJOPCODE.OPE_HUA_GANG:
                name = 'gang_shang_hua_1'
                break;
            case EXGPGHMJOPCODE.OPE_HU:
                name = 'hu_1'
                break;
            case EXGPGHMJOPCODE.OPE_PENG:
                name = 'peng_1'
                break;
            case EXGPGHMJOPCODE.OPE_ZI_MO:
                name = 'zimo_1'
                break;
            default:
                break;
        }

        if(!name){
            console.error("playOperatorAudio error  opCode:",opCode)
            return
        }

        let path = audioCfg.getAudioPath(name, sex);
        kAudioMrg.playSound(path);
    },


    getIsHorizontal() {
        let n_Canvas = find('Canvas');
        if (!n_Canvas.isValid)
            return
        let width = n_Canvas.getComponent(UITransform).width;
        return width > 1500
    }

}

export default xgpghmjComFunc;
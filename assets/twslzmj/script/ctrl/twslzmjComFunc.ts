import { find } from "cc";
import { IHandOpGroup, IPlayerInfo } from "../config/twslzmjProtoInterface";
import { UITransform } from "cc";
import { audioCfg } from "../config/twslzmjConst";
import { kAudioMrg } from "common/base/audioManager";
import { twslzmjGameData } from "../data/twslzmjGameData";
import { EtwslzmjOPCODE } from "../config/twslzmjOpcode";

let twslzmjComFunc = {

    //判断是否是操作人 所有牌加起来==14
    checkIsOperator(cardCount: number, groups: IHandOpGroup[] = []) {
        if (cardCount >= 17)
            return true
        let gCount = 0;
        if(groups.length)
        groups.forEach(( group )=>{
            if(group.opCode !== EtwslzmjOPCODE.OPE_HUA_GANG)
            gCount += group.opCards.length;
        })
        
        // console.log("gCount:", cardCount, gCount, groups)

        if (cardCount + gCount >= 17)
            return true

        return false
    },


    playCardAudio(_card: number, userId: number) {
        let sex = 1;
        let userInfo: any = twslzmjGameData.getInstance().getUserInfo(userId) || {}
        if (userInfo)
            sex = userInfo.sex || 1;

        let card = _card >> 8;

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


    checkIsHua(card: number) {
        if(!card)
            return
        return (card >> 8) >= 0x51 && (card >> 8) <= 0x58;
    },

    // //标记最后一个花 因为最后一个包含了前面所有的
    // tagLastHua( players : IPlayerInfo[]){
    //     for(let i = 0; i<players.length;i++){
    //         //标记最后一个花牌
    //         for(let j = players[i].groups.length-1 ; j>=0; j--){
    //             let group = players[i].groups[j];
    //             if(group.opCode == EtwslzmjOPCODE.OPE_SHA_BAO){
    //                 group.extern = 'last'
    //                 break
    //             }
    //         }
    //     }
    // },


    playOperatorAudio(opCode: EtwslzmjOPCODE, userId: number) {
        let sex = 1;
        let userInfo: any = twslzmjGameData.getInstance().getUserInfo(userId) || {}
        if (userInfo)
            sex = userInfo.sex || 1;

        let name = "";
        switch (opCode) {
            case EtwslzmjOPCODE.OPE_LEFT_CHI:
                name = 'chi_1'
                break;
            case EtwslzmjOPCODE.OPE_GANG:
            case EtwslzmjOPCODE.OPE_AN_GANG: 
            case EtwslzmjOPCODE.OPE_BU_GANG:
                name = 'gang_1'
                break;
            case EtwslzmjOPCODE.OPE_HUA_GANG:
                name = 'gang_shang_hua_1'
                break;
            case EtwslzmjOPCODE.OPE_HU:
                name = 'hu_1'
                break;
            case EtwslzmjOPCODE.OPE_PENG:
                name = 'peng_1'
                break;
            case EtwslzmjOPCODE.OPE_ZI_MO:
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

export default twslzmjComFunc;
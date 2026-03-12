import { Utils } from "framework/utils/Utils";

//德州快速入口数据
export class TexasEntryData {
    roomUserCount: number = 0;//实时人数
    roomIcon: string = '' ;//房间图标

    roomType: number = 0;
    roomID: number = 0; 
    roomName: string = '';
    roomMinBlind: number = 0;
    roomMaxBlind: number = 0;
    roomMinMoney: number = 0;
    roomMaxMoney: number = 0;

    public constructor(data)
    {
        this.roomUserCount = data.players;
        this.roomIcon = data.pic;

        this.roomMinBlind = data.tblindmin;
        this.roomMaxBlind = data.tblindmax;
        this.roomMinMoney = data.tbuyMin;
        this.roomMaxMoney = data.tbuyMax;
    }

    getBlindStr() {
        let blind = Utils.string_moneyToChange(this.roomMinBlind,true) + "/" + Utils.string_moneyToChange(this.roomMinBlind*2,true)
        return blind
    }

    getMoneyStr() {
        let buyIn = Utils.string_moneyToChange(this.roomMinMoney,true) + "~" + Utils.string_moneyToChange(this.roomMaxMoney,true)
        return buyIn
    }
}

//小游戏快速入口
export class SGameEntryData {
    roomUserCount: number = 0;//实时人数
    roomIcon: string = '' ;//房间图标

    type: number = 0;//0老虎机 1 飞龙
    themeId: number = 0;
    constructor(data) {
        this.roomUserCount = data.players;
        this.roomIcon = data.pic;

        this.type = data.type;
        if (data.extend){
            this.themeId = data.extend.themeId || 0
        }
    }

    isXCRASH() {
        return this.type == 1
    }
}

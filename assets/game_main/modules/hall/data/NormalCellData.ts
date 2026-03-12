import { Utils } from "framework/utils/Utils";

//德州房间列表数据
export class NormalCellData {
    roomUserCount: number = 0;//实时人数
    roomIcon: string = '' ;//房间图标

    roomType: number = 0;
    roomID: number = 0; 
    roomName: string = '';
    roomMinBlind: number = 0;
    roomMaxBlind: number = 0;
    roomMinMoney: number = 0;
    roomMaxMoney: number = 0;

    roomUserMax: number = 9;//桌子人数
    isLastRoom:boolean = false;

    public constructor(data)
    {
        this.roomType = data.type
        this.roomUserCount = data.count;
        this.roomUserMax = data.maxCount;

        this.roomIcon = data.icon;
        this.roomID = data.tid
        this.roomName = data.name

        this.roomMinBlind = data.minBilnd;
        this.roomMaxBlind = data.maxBilnd;
        this.roomMinMoney = data.minMoney;
        this.roomMaxMoney = data.maxMoney;

        this.isLastRoom = data.lastTid == data.tid
    }

    getBlindStr() {
        let blind = Utils.string_moneyToChange(this.roomMinBlind,true) + "/" + Utils.string_moneyToChange(this.roomMaxBlind,true)
        return blind
    }

    getMoneyStr() {
        let buyIn = Utils.string_moneyToChange(this.roomMinMoney,true) + "~" + Utils.string_moneyToChange(this.roomMaxMoney,true)
        return buyIn
    }
}


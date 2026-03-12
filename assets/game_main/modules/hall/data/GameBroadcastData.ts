import { Utils } from "framework/utils/Utils";

//德州快速入口数据
export class GameBroadcastData {
    game_icon: string = '' ;//主题图标
    rewards: number = 0;//中奖金额
    rate: number = 0; //中奖赔率

    userIcon: string = '';//用户头像
    userNnick: string = '';
    userID: number = 0; //用户id
   

    public constructor(data)
    {
        this.game_icon = data.game_icon;
        this.rewards = Number(data.boradcast.rewards);
        this.rate = data.boradcast.rate;

        if (data.users && data.users[0]) {
            this.userIcon = data.users[0].micon;
            this.userNnick = data.users[0].mnick;
            this.userID = data.users[0].mid;
        }
    }
}

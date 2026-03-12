

// 聊天类型
export enum ChatType {
    NORMAL = 1, // 普通聊天 
    AT = 2, //@某人 
    PROP    = 3, // 道具
    SPEAKER = 4, // 小喇叭
    VOICE = 5, // 语音 
    SYSTEM = 6, // 系统消息 
    PRIVATE = 7, // 私聊
    COUPLE = 8, // 情侣
    FACE = 9, // 表情
    TRACK = 10, // 追踪（非小喇叭）
    REDENVELOPES = 11, // 发红包 
    RECEIVED_REDENVELOPE = 12, // 文本提示类（如红包被领取、领取红包）
    TIPS = 13, // 提示类消息如私聊被禁
    ADD_FRIEND = 14, // 添加好友
    BECOME_FRIEND = 15, // 成为好友
}
export class ChatData {
    chatType: ChatType = ChatType.NORMAL; // 聊天类型
    msg: string = ''// 聊天内容
    sendTime: number = 0; // 发送时间
    toMid: number = -1; // 接收者 -1:频道内所有人
    seatId: number = -1; // 发送者的座位id 房间内使用
    showTime: boolean = false // 是否显示时间
    
    uid: number = 0;// 發送者的uid
    nick: string = ''; // 發送者的昵稱
    icon: string = ''; // 發送者的頭像
    gender: number = 2; // 性别 0：男 1:女 2:保密
    propId: number; // 道具ID
    
}
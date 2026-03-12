import { EventDispatcher } from "framework/event/EventDispatcher";
import { LogicEvent } from "common/event/LogicEvent";
import { ChatData, ChatType } from "./data/ChatData";
import { UserField } from "common/consts/ServerConst";
import { Utils } from "framework/utils/Utils";
import { HttpResultData } from "common/net/Http/HttpResultData";
import { NetManager } from "common/net/Http/NetManager";
import { HttpCmd } from "common/net/Http/HttpCmd";


export class ChatManager {
    
    private declare static _instance: ChatManager;
    private chatRecord:Map<string, ChatData[]> = new Map<string, ChatData[]>();
    private userIcon:Map<number, string> = new Map<number, string>(); // 缓存用户头像

    public static getInstance(): ChatManager {
        if(this._instance == null) {
            this._instance = new ChatManager();
        }
        return this._instance;
    }


    /**
     * 加入某个频道（暂时不用）
     * @param channelId 频道id
     */
    public joinChannel(channelId:string) {

    }

    public exitChannel(channelId:string) {
        this.chatRecord.set(channelId, [])
    }

    /**
     * 收到聊天信息
     * @param channelId 频道id
     * @param uid 发送者的uid
     * @param chatData 聊天数据
     */
    onReceiveMsg(channelId:string, uid: number, chatData: ChatData){
        if (!this.chatRecord.has(channelId)) {
            this.chatRecord.set(channelId, [])
        }
        this.chatRecord.get(channelId).push(chatData)
        this.updateUserInfo(chatData)
        EventDispatcher.dispatch(LogicEvent.CHAT_RECEIVE, channelId, uid, chatData)
    }

    /**
     * 通过频道id获取聊天历史记录
     * @param channelId 频道id
     * @returns 
     */
    getChatRecordByChannelId(channelId:string): ChatData[] {
        return this.chatRecord.get(channelId) || null
    }


    public async updateUserInfo(chatData: ChatData) {

        if (chatData.chatType == ChatType.PROP || chatData.uid == 0) {
            return;
        }
        let icon = chatData?.icon
        if(!Utils.string_isEmpty(icon)) {
            this.userIcon[chatData.uid] = icon
            return;
        }
        if (this.userIcon[chatData.uid]) {
            chatData.icon = this.userIcon[chatData.uid]
            return;
        }
        let uid = chatData.uid
        let field1 = UserField.USER_FIELD_ICON | UserField.USER_FIELD_GENDER
        let param = {
            uid: uid,
            fields:[field1],
        }
        let resultData:HttpResultData = await NetManager.doRequest(HttpCmd.GetUserInfo, param)
        if(resultData.isSuccess && resultData.response) {
            if(chatData) {
                let icon = resultData.response.micon
                chatData.icon = icon;
                chatData.gender = resultData.response.mgender
                this.userIcon[chatData.uid] = icon;
            }
            
        }
    }
}
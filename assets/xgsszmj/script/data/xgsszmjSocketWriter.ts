import { _decorator, Component, Node } from 'cc';
import { SocketWriter } from 'framework/net/socket/SocketWriter';
import { xgsszmjSocketCmd } from './xgsszmjSocketCmd';
const { ccclass, property } = _decorator;

@ccclass('xgsszmjSocketWriter')
export class xgsszmjSocketWriter extends SocketWriter {

    init(): void {
        super.init();

        this.s_clientCmdFunMap = {
            [xgsszmjSocketCmd.OUT_CARD_C2S]:this.onOutCardC2S.bind(this),
            [xgsszmjSocketCmd.OPERATION_C2S]:this.onOperationC2S.bind(this),
        };

    }

    onOutCardC2S(packet_id:number, sendData:any){
        const buffer  = mahjong.OutCard.encode(sendData).finish();
        this.m_socket.writeBody(buffer);
        return buffer;
    }

    onOperationC2S(packet_id:number, sendData:any){
        const buffer  = mahjong.Operation.encode(sendData).finish();
        this.m_socket.writeBody(buffer);
        return buffer;
    }

}
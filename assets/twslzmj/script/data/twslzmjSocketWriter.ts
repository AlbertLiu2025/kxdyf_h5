import { _decorator, Component, Node } from 'cc';
import { SocketWriter } from 'framework/net/socket/SocketWriter';
import { twslzmjSocketCmd } from './twslzmjSocketCmd';
const { ccclass, property } = _decorator;

@ccclass('twslzmjSocketWriter')
export class twslzmjSocketWriter extends SocketWriter {

    init(): void {
        super.init();

        this.s_clientCmdFunMap = {
            // [twslzmjSocketCmd.USER_OPERATION_RESULT]:this.onOutCardC2S.bind(this),
            // [twslzmjSocketCmd.OPERATION_C2S]:this.onOperationC2S.bind(this),
            [twslzmjSocketCmd.USER_OPERATION_RESULT]:this.onOperationResult.bind(this),
        };

    }

    onOperationResult(packet_id:number, sendData:any){
        const buffer  = Game.OperationResult.encode(sendData).finish();
        this.m_socket.writeBody(buffer);
        return buffer;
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
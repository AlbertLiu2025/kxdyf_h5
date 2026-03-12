import { SocketData } from "./SocketData";

export interface SocketInterface {
    onReconnectFailed(): void;
    onReconnectError(): void;
    onReconnectAttempt(): void;
    onConnected(): void;
    onDisconnect(): void;
    onError(): void;
    onConnectErr(): void;
    onConnectTimeOut(): void;
    onReceiveMsg(cmd: number, socketData: SocketData): void;
}
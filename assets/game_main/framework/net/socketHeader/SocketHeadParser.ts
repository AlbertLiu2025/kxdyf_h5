import { SocketData } from "../socket/SocketData";

export interface SocketHeadParser {
    headLength: number; // 包头固定长度

    // 解析包头
    // 返回值为[命令字, 包长度]
    unpackingHead(buff: string):[number, number];

    // 包头封包
    packingHead(...args: any[]);

    // 写入包体数据
    packingBodyInfo(socketData: SocketData,isPb?:boolean);

    getIsBigEndian():boolean;

    toString():string;

    //写入数据
    writeBody( buffer:number[] )
}
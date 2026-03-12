/**
 * socket数据相关封装
 */
import { SocketHeadParser } from "../socketHeader/SocketHeadParser";
import { CryptoBy } from "./CryptoBy";
import { LByteBuffer } from "./LByteBuffer";


export class SocketData extends LByteBuffer{
    private declare socketHeadParser: SocketHeadParser;

    constructor(socketHeadParser: SocketHeadParser) {
        super(socketHeadParser.getIsBigEndian());
        this.socketHeadParser = socketHeadParser;
    }

    public writeBegin(cmd: number):number {
        return this.socketHeadParser.packingHead([cmd])
    }

    public writeEnd(cmd:number,isPb?:boolean) {
        // this.writeBegin(cmd)
        this.socketHeadParser.packingBodyInfo(this,isPb);

    }

    public writeBody( buffer:number[]){
        this.writeInt(buffer.length);
        this.writeUnit8Array(buffer);
    }

    public toString(): string {
        return this.socketHeadParser.toString() + super.toString()
    }

    public toString2(): string {
        return  super.toString()
    }

    public decodeBody(begin:number) {
        CryptoBy.decodeBytes( this, begin);
    }

}
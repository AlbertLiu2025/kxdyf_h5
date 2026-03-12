import { CryptoBy } from "../socket/CryptoBy";
import { LByteBuffer } from "../socket/LByteBuffer";
import { SocketData } from "../socket/SocketData";
import { SocketHeadParser } from "./SocketHeadParser";

/**
 * PB包包头解析数据类
 */
export class QEHeadParser extends LByteBuffer implements SocketHeadParser{
    headLength: number = 15;
    private ver: number = 1;

    constructor(isBigEndian:boolean = true, ver: number = 1) {
        super(isBigEndian);
        this.ver = ver;
    }

    unpackingHead(buff: string): [number, number] {
        this.initData(buff);
        // let bodyLen = this.readShort() - this.headLength + 2;
        this.postion = 0;
        let bodyLen = this.readInt(); //0.1.2.3
        let q = this.readByte(); //4
        let e = this.readByte();//5
        let ver = this.readByte();//6
        let extend = this.readByte();//7
        let cmd = this.readInt();//8.9.10.11
        let gameId = this.readShort();//12.13
        let checkCode = this.readByte();//14
        this.postion+=4;
        // console.log("QEHeadParser unpackingHead cmd:0x", cmd.toString(16));
        // console.log("QEHeadParser unpackingHead bodyLen:", bodyLen);

        return [cmd, bodyLen < 0 ? 0 : bodyLen];
    }

    packingHead(...args: any[]) {
        this.reset()
        let cmd = args[0]
        //0,1,2,3 : len
        //4,5 : QE
        //6 : ver
        //7 : extend
        //8,9,10,11 : cmd
        //12,13 : gameId
        //14 : check

        this.writeInt(0); //长度 占位,toString的时候补上
        this.writeChar('Q');
        this.writeChar('E');
        this.writeByte(this.ver);
        this.writeByte(0);//extend
        // console.log("QEHeadParser packingHead cmd:", cmd);
        this.writeInt(cmd);
        this.writeShort(this.ver);//gameId
        this.writeByte(0);//checkCode
    }

    packingBodyInfo(socketData: SocketData,isPb?:boolean) {
        //计算包体长度,写回
        //写入校验
        // console.log("QEHeadParser packingBodyInfo socketData:", socketData.toString())
        let len = socketData.length + this.headLength;
        len = len - 4;//包头长度加包体长度-4(为什么-4,不知道,配合SVR)
        // console.log("QEHeadParser packingBodyInfo len:", len)
        this.postion = 0
        //设置长度
        this.setValue( 0,len >> 24 & 0xff);
        this.setValue( 1,len >> 16 & 0xff);
        this.setValue( 2,len >> 8 & 0xff)
        this.setValue( 3,len & 0xff)
        let checkCode:number = 0
        // this.showHex()
        // console.log("QEHeadParser packingBodyInfo toString:", this.toString())
        //加密
        // socketData.showHex()
        if(socketData.length > 0) {
            checkCode = CryptoBy.encodeBytes(socketData, 0)
            // for( let i:number = 0; i < socketData.length ;i++ )
            // {
            //     // checkCode = checkCode + socketData.getValue(i);
            //     this.setValue( i+15,socketData.getValue(i));
            // }
        }

        if(isPb){
            // console.log("server.......packingBodyInfo:")
            // this.setValue( 14,len >> 24 & 0xff);
            // this.setValue( 15,len >> 16 & 0xff);
            // this.setValue( 16,len >> 8 & 0xff)
            // this.setValue( 17,len & 0xff)
            this.setValue( 14, checkCode)
        }else{
            this.setValue( 14, checkCode)
        }
        // socketData.showHex()

        // this.showHex()
        // console.log("QEHeadParser packingBodyInfo showHex:", this.showHex())
        // console.log("QEHeadParser packingBodyInfo toString:", this.toString())
        // console.log("QEHeadParser packingBodyInfo socketData.length:", this.length)
    }

    public writeBody( buffer:number[] ){
        buffer.forEach( bf => this._buffer.push(bf) )
    }

}
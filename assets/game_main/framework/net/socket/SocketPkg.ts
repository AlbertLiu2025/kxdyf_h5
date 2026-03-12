 
 
import { CryptoBy } from './CryptoBy';
import { LByteBuffer } from './LByteBuffer';

/**
 * 这个是一个socket网络包的基类
 * 进行写的网络包需要对这个类进行继承
 */
export class SocketPkg extends LByteBuffer
{
    public cmd:number;
    public ver:number;//版本号
    public subver:number; //子版本号
    public checkCode:number; //校验码
    public bodyLen:number; //数据包的大小
    public seq:number; //条目数量,当前是第几条数据
    public static seq:number = 0;
    public data:any ;
    constructor( steam:string = null ){
        
        if( steam != null ){
            super(false, steam);
        }else{
            super(false, null);  
        }
        this.data = {};
    } 


    /**写包需要覆写这个方法 */
    public  write(   ){
        // writer.writeBegin( this.cmd,RCommand.SERVER_PACKET_VER,RCommand.SERVER_SUBPACKET_VER2);
        // writer.writeEnd();
    }

    /**读包需要覆写这个方法 */
    public  read(   ){
        // writer.writeBegin( this.cmd,RCommand.SERVER_PACKET_VER,RCommand.SERVER_SUBPACKET_VER2);
        // writer.writeEnd();
    }
    // protected _cmd:number = 0;
    protected writeBegin(cmd, ver, subver)
    {
        this.writeChar('I').writeChar('C');
        this.writeShort(cmd);
        this.writeByte(ver);
        this.writeByte(subver);
        this.writeShort(0); //长度 占位,toString的时候补上
        this.writeByte(0);//用于校验的位
        this.writeInt(++SocketPkg.seq); //seq 记录消息发送的次数
        return this;
    }



    public writeEnd() {
        //计算包体长度,写回
        //写入校验
        let len = this.length - 13;
        // this.printf(this._cmd.toString(16),len);
        //设置长度
        this.setValue( 6,len & 0xff);
        this.setValue( 7,len >> 8 & 0xff);
        //加密
        let checkcode:number = CryptoBy.encodeBytes( this,13 );
        this.setValue( 8,checkcode);
        return this;
    }

    public pad(num) {
        for (let i = 0; i < num; i++) {
            this.writeByte(0);
        }
        return this;
    }

    public readBegin( ):void
    {
        this.postion = 2;
        this.cmd = this.readShort();
        this.ver = this.readByte();
        this.subver = this.readByte();
        this.bodyLen = this.readShort();
        this.checkCode = this.readByte();
        this.seq = this.readInt();
        //解密
        CryptoBy.decodeBytes( this,13 );
    }

    public readEnd( ):void
    {
        this.reset();
    }

    /**
     * 提供拓展性的数据，保证未来server加减字段更加简单和直接
     * 功能：把一段字符 转化为json 并且和并到 this.data 里面去
     * */
    public  mergeJsonToData( str:string ):void
    {
        if( !str ) return ;
        if( this.data == null ) this.data = {};
        var value:object = JSON.parse( str );	 
        for( let s in value ){
            this.data[s] = value[s];
        }   
    }


 
}
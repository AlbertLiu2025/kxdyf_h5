import { IByteBuffer } from './IByteBuffer';
import { Utils } from "../../utils/Utils";
/**
 * 自制使用的ByteBuffer,主要用于小小端读写
 * 支持读取8,16,32,64位的Int的数据
 * 需要知道的是js 计算大于17位的大数会有误差 2^53方的整形属于安全范围内
 * 代码中对整型的读取有详细介绍 8 16 32 64
 * 呕心沥血整理,欢迎学习参考
 */
export class LByteBuffer implements IByteBuffer
{
    protected _buffer:number[];
    public postion:number;
    protected declare isBigEndian: boolean;
    public constructor(isBigEndian: boolean, data:string = null){
        this.isBigEndian = isBigEndian;
        this.initData(data);
    }

    public initData(data: string = null) {
        this._buffer = [];
        this.postion = 0;
        //如果存在data,初始化写入
        if( data != null ){
            let len:number = data.length;
            for( let i:number = 0 ; i < len ; i++ ){ 
                this._buffer.push( data.charCodeAt(i) );
            }
            // console.log("_buffer.len:",this._buffer.length)
        }
    }
    
    getIsBigEndian(): boolean {
        return this.isBigEndian
    }

    public reset(){
        this._buffer =  [];
        this.postion = 0;
 
    }
    //写包--------------------------------------------------------------
    protected setInt(v, bits) {
        let val = [];
        switch (bits) {
        case 8:
            val.push(v);
            break;
        case 16:
            if (this.isBigEndian) {
                /*解释:大段端读写
                v >> 8 & 0x000000ff 表示截取高位两个字节的数据 放入数组高位(1)
                v & 0x000000ff 表示截取低位两个字节的数据 放入数组低位(0)
                */
                val.push( v >> 8 & 0x000000ff , v & 0x000000ff);
            } else {
                /*解释:小段端读写
                    v & 0x000000ff 表示截取低位两个字节的数据 放入数组低位(0)
                    v >> 8 & 0x000000ff 表示截取低位两个字节的数据 放入数组高位(1)
                */
                val.push(v & 0x000000ff, v >> 8 & 0x000000ff);
            }
            break;
        case 32:
            if (this.isBigEndian) {
                /*解释:大段端读写
                假设一个32位数据如下表示
                ff(编号3) ff(编号2)  ff(编号1)  ff(编号0)
                v & 0xff 表示截取 编号0放入数组(0)
                v >> 8 & 0xff 表示截取 编号1 的数据 放入数组(1)
                v >> 16 & 0xff 表示截取 编号2的数据 放入数组(2)
                v >> 32 & 0xff 表示截取 编号3的数据 放入数组(3) */
                val.push( v >> 24 & 0xff, v >> 16 & 0xff, v >> 8 & 0xff,v & 0xff);
            } else {
                /*解释:小段端读写
                    假设一个32位数据如下表示
                    ff(编号3) ff(编号2)  ff(编号1)  ff(编号0)
                    v & 0xff 表示截取 编号0放入数组(0)
                    v >> 8 & 0xff 表示截取 编号1 的数据 放入数组(1)
                    v >> 16 & 0xff 表示截取 编号2的数据 放入数组(2)
                    v >> 32 & 0xff 表示截取 编号3的数据 放入数组(3) */
                val.push(v & 0xff, v >> 8 & 0xff, v >> 16 & 0xff, v >> 24 & 0xff);
            }
            break;
        default:
            throw new Error('bits is wrong!!');
        }

        //将数据追加到最后
        for (let i = 0; i < val.length; i++) {
            //this.buffer.push(val[i]);
            this._buffer.push(  val[i]  );
        }
        return this;
    }



    /**写入一个字节,8位的整形带符号数据 */
    public writeByte(v:number) {
        return this.setInt(v, 8);
    }

     /**写入一个字节,16位的整形带符号数据 */
    public writeShort(v:number) {
        return this.setInt(v, 16);
    }

    /**写入一个字节,32位的整形带符号数据 */
    public writeInt(v:number) {
        return this.setInt(v, 32);
    }


     /**写入一个字节,64位的整形带符号数据 */
    public writeInt64(v:number) {
        if(this.isBigEndian) {
            let low = v % Math.pow(2, 32),
                high = v / Math.pow(2, 32);
            this.writeInt(high);
            this.writeInt(low);
        } else {
            let low = v % Math.pow(2, 32),
                high = v / Math.pow(2, 32);
            this.writeInt(low);
            this.writeInt(high);
        }
        return this;
    }

    /**写入一个字节*/
    public writeChar(_char:string) {
       // console.log( _char.charCodeAt(0) );
        this._buffer.push( _char.charCodeAt(0));
        return this;
    }

     /**
      * 写入一个串,需要进行编码,因为可能写入中文
      * 有时候服务端传过来的字符串也可能有中文,所以读取的时候需要解码一次
     */
    public writeString(str:string) {
        str = unescape(encodeURIComponent(str));
        this.setInt(str.length + 1, 32);
        let len:number = str.length;
        for( let i:number=0 ; i < len ; i++ ){
           this._buffer.push( str.charCodeAt(i));
        }
        this._buffer.push(0);
    }

    /**写入一个无符号整型数组 */
    public writeUnit8Array(arr:number[])
    {
        if(!arr) return;
        let len:number = arr.length;
        for( let i:number=0 ; i < len ; i++ ){
           this._buffer.push( arr[i]);
        }
    }

    /**
     * websock在网络中读取写入的是字符串
     * 所以缓冲区中的数据需要字符串的形式发送到服务器
     * 这个函数的作用是为了把缓冲区的数据转化程字符串 并且发送
     * to String
     */
    public toString():string {
        let len:number = this._buffer.length;
        let ret:string = "";
        for( let i:number = 0 ; i < len ; i++ ){ 
            ret += String.fromCharCode(this._buffer[i]) ;
        }
        return ret;
    }
 
    /**调试使用,可以打印当前缓冲区的数据 */
    public showHex():void{
        let tmp = [];
        let str = "";
        for(let n = 0; n<this._buffer.length; n++){
            let m = this._buffer[n];
            if( m.toString(16).length <= 1 ){
                tmp.push( "0"+m.toString(16));
            }else{
                tmp.push( m.toString(16));  
            }
        }

        str = tmp.toString();
        console.log(str);
    }
 
    /**获取缓冲区的长度  */
    public get length():number{
        return this._buffer.length;
    }


    /**缓冲去进行修改,一般很少用*/
    public setValue( index:number,value:number )
    {
        this._buffer[index] = value;
    }
    /**直接读取 缓冲区某一个节点的数据,一般很少使用*/
    public getValue( index:number ):number
    {
        return this._buffer[index];
    }

    //解包------------------------
    /**
     * 从缓冲区中读取一个无符号整形数,读取的字节数根据length来确定
     * 一般是
     * @param length 
     */
    protected readUint8(length:number):number {
        let ret:number = 0;
        if(this.isBigEndian) {
            for(let i=0; i<length; i++){
            // console.log( Math.pow(2,8*i) +"- "+(i==0?1:1<<8*(i)))
                ret += this._buffer[ i+this.postion] * (i==0?1:1<<8*( length - i -1));
            }
        } else {
            for(let i=0; i<length; i++){
            // console.log( Math.pow(2,8*i) +"- "+(i==0?1:1<<8*(i)))
                ret += this._buffer[i+this.postion] * (i==0?1:1<<8*(i));
            }
        }
        this.postion += length;
        return ret;  
    }

    public readByte():number
    {
        let ret:number = this._buffer[this.postion] 
        if( (this._buffer[this.postion] & 0x80) > 0 )ret = -(~(--ret) & 0xff);
        this.postion++;
        return ret
    }

    public readShort():number
    {
        let ret:number;
        if (this.isBigEndian) {
            ret = (this._buffer[this.postion ]<<8 | this._buffer[this.postion+ 1] ) 
            if( (this._buffer[0] & 0x80)> 0 )ret = -(~(--ret) & 0xffff);
            
        } else {
            ret = (this._buffer[this.postion + 1]<<8 | this._buffer[this.postion] ) 
            if( (this._buffer[1] & 0x80)> 0 )ret = -(~(--ret) & 0xffff);
        }
        this.postion+=2;
        return ret
    }

    public readInt():number{
        let ret:number
        if (this.isBigEndian) {
            ret = this._buffer[this.postion]<<24 | this._buffer[this.postion+1]<<16 | this._buffer[this.postion+2]<<8 | this._buffer[this.postion+3] ;
            if( (this._buffer[this.postion] & 0x80)> 0 ) ret = -(~(--ret) & 0xffffffff);
        } else {
            ret = this._buffer[this.postion+3]<<24 | this._buffer[this.postion+2]<<16 | this._buffer[this.postion+1]<<8 | this._buffer[this.postion] ;
            if( (this._buffer[this.postion+3] & 0x80)> 0 ) ret = -(~(--ret) & 0xffffffff);
        }
        this.postion+=4;
        return ret;
    }
 
    public readInt64(){
        let ret:number
        if (this.isBigEndian) {
            ret = (this._buffer[this.postion]<<24 
                | this._buffer[this.postion+1]<<16 
                | this._buffer[this.postion+2]<<8 
                | this._buffer[this.postion+3]) * 0x100000000 + this._buffer[this.postion+4]*0x1000000 + 
                this._buffer[this.postion+5]*0x10000 + 
                this._buffer[this.postion+6]*0x100 + 
                this._buffer[this.postion+7] ;  
        } else {
            ret = (this._buffer[this.postion+7]<<24 
                            | this._buffer[this.postion+6]<<16 
                            | this._buffer[this.postion+5]<<8 
                            | this._buffer[this.postion+4]) * 0x100000000 + this._buffer[this.postion+3]*0x1000000 + 
                            this._buffer[this.postion+2]*0x10000 + 
                            this._buffer[this.postion+1]*0x100 + 
                            this._buffer[this.postion] ;
        }
        this.postion+=8;   
        return ret;
    }

    public readUnSignShort (){
        return this.readUint8(2);
    }

    public readUnSignByte(){
        return this.readUint8(1);
    }

    public readUnSignInt (){
        return this.readUint8(4);
    }
 
    public readString(   ) {
        let str_len:number = this.readInt() - 1;
        let str:string = ''; 
        // server发送tableinfo时数据错误的情况处理
        if(str_len + this.postion <= this._buffer.length){
            for( let i:number = this.postion; i< str_len + this.postion  ; i++ ){
                str += String.fromCharCode(this._buffer[i]);
            }
            this.postion += str_len + 1;
            str = decodeURIComponent( escape(str) );
        }else{
        }
        return str;
    }

    /***读取比特段,len 指定多少个 */
	public readBytes( length:number ):number[] {
        let buf:number[] = [];
        for( let i:number = 0; i < length; i++ ){
            buf.push(this.readByte());
        }
        return buf;
    }

    /**读取二进制流*/    
	public readBinary( ):number[] {
        let len:number = this.readInt();
        return this.readBytes( len );
    }
    /**获取还没读的数据*/
    public getUnReadBuffer():Uint8Array
    {
        let ret:Uint8Array = new Uint8Array(this.length-this.postion);
        for(let i=0; i<this.length-this.postion; i++)
        {
            ret[i] = this._buffer[i+this.postion];
        }
        this.postion = this.length;
        return ret;
    }
    
    public isEnd(){
        if(this.postion >= this._buffer.length){
            return true;
        }else{
            return false;
        }
    }

    public get bytesAvailable(){
        return this._buffer.length - this.postion;
    }

    public getBuffer(){
        return this._buffer;
    }

    public getPbBuffer(){
        // this.readInt();
        // this._buffer.splice(0,4);
        // return this._buffer;
        let binary = this.readBinary();
        let buffer = new Uint8Array(binary);
        return buffer
    }
}
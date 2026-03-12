/**
 * 自制使用的ByteBuffer
 * 支持读取8,16,32,64位的Int的数据
 * 需要知道的是js 计算大于17位的大数会有误差 2^53方的整形属于安全范围内
 * 代码中对整型的读取有详细介绍 8 16 32 64
 * 呕心沥血整理,欢迎学习参考
 */
export interface IByteBuffer 
{
    writeByte(v:number) 
    writeShort(v:number) 
    writeInt(v:number)  
    writeInt64(v:number) 
    writeChar(_char:string) 
    writeString(str:string);
    toString():string 
    showHex():void 
    setValue( index:number,value:number ) 
    getValue( index:number ):number;
    readByte():number 
    readShort():number 
    readInt():number  
    readInt64() 
    readUnSignShort () 
    readUnSignByte() 
    readString()  
	readBytes( length:number ):number[]   
	readBinary( ):number[] 
    isEnd();
    length;
}
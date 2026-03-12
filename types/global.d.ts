export {};
import {Node} from "cc"
declare global {
    type Properties<T> = { [P in keyof T]?: T[P] };
    interface window {
        io(url: string,obj?:any): Socket;
    }
    interface Socket {
        on(event: string, callback: (data: any) => void );
        emit(event: string, data: any);
        disconnect();
        send(data:string);
        close();
    }
}

declare module "cc" {
    interface Node {
        setAnchorPoint(x:number, y:number): void
        getAnchorPoint(): Vec2
        setContentSize(size: Size): void
        getContentSize(): Size
        setContentSize(width: number, height:number): void
        // width:number;
        // height:number;
        getWidth():number;
        setWidth(v:number):void;
        getHeight():number;
        setHeight(v:number):void;
        setX(v:number);
        getX():number;
        setY(v:number);
        getY():number;
    }

    interface Label {
        setMoney(money: number, limitLenth?:number, prefix?: string): void;
        setNick(money: string, maxWidth?:number, withoutSuffix?: boolean): void;
    }

    interface Sprite {
        /**
         * @zh
         * 资源路径(远程。
         */
        frameUrl;
    }
}



export {}; 

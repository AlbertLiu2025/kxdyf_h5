import { _decorator, Component, Node,sp } from 'cc';

export class  State {
    public  enter( entity: any, ...args) {
    }

    public  execute( entity: any, ...args) {
    }
    
    public  exit(entity:any , ...args) {
    }
    
    public onMessage(entity:any ,...args) : boolean {
        return true;
    }
}



import { _decorator, Component, Node } from 'cc';
import { PageBase } from './PageBase';

const { ccclass, property } = _decorator;

@ccclass('PageHome')
export class PageHome extends PageBase {

    start() {

    }


    init(args: any): void {
        super.init(args);

        
    }

    onBtn_click(event: any, data: string) {
        let name = event.target.name;

        switch (name) {
            case 'lbl_report':
                break;
        }
    }


}



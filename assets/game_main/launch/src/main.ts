import { sys } from 'cc';
import { _decorator, Component, log } from 'cc';
import { HTML5 } from 'cc/env';
import { HttpData } from 'common/net/Http/HttpData';
import AppUtils from 'common/utils/Utilities/AppUtils';
import { } from 'extension/EditBoxEx';
import { } from 'extension/LabelEx';
import { } from 'extension/nodeEx';
const { ccclass, property } = _decorator;

@ccclass('main')
export class main extends Component {

    constructor() {
        super();

        if (sys.isBrowser) {
            let urlParams = new URLSearchParams(window.location.search);
            let url = urlParams.get("httpurl")
            HttpData.setUrl(url)
        }
        
        AppUtils.hackSysLog();




        //HttpData.setUrl('https://pclpthpk03.boyaagame.com/texas/api/h5.php' )

        // //'https://pclpthpk03-static.boyaagame.com/texas/api/h5.php'
        // log('-----------------main=', "ws://192.168.204.13:3600");
        // var ws = new WebSocket("ws://192.168.204.13:3600"); 
        // ws.onopen = function(evt) { 
        //     log("Connection open ..."); 
        //     ws.send("Hello WebSockets!");
        //   };

        //   ws.onmessage = function(evt) {
        //     log( "Received Message: " + evt.data);
        //     ws.close();
        //   };

        //   ws.onclose = function(evt) {
        //     log("Connection closed.");
        //   };      
    }


    update(deltaTime: number) {

    }


}



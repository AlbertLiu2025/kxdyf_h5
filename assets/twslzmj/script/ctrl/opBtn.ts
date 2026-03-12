import { _decorator, Component, Node } from 'cc';
import { EtwslzmjOPCODE } from '../config/twslzmjOpcode';
import { twslzmjDataInterface } from '../data/twslzmjDataInterface';
import { IOperation, IOperationResult, IOpGroup } from '../config/twslzmjProtoInterface';
import { kUserInfoData } from 'common/data/UserData/UserInfoData';
import { twslzmjGameData } from '../data/twslzmjGameData';
import { EventDispatcher } from 'framework/event/EventDispatcher';
import { twslzmjEvent } from '../config/twslzmjEvent';
import { twslzmjScene } from '../twslzmjScene';
import { find } from 'cc';
const { ccclass, property } = _decorator;



@ccclass('opBtn')
export class opBtn extends Component {

    @property(Node)
    n_btn_pass: Node = null;

    @property(Node)
    n_btn_chi: Node = null;

    @property(Node)
    n_btn_peng: Node = null;

    @property(Node)
    n_btn_gang: Node = null;

    @property(Node)
    n_btn_hu: Node = null;

    @property(Node)
    n_btn_ting: Node = null;

    @property(Node)
    n_btn_cencel: Node = null;

    // private m_sceneCtrl:twslzmjScene;

    private m_gropDataObj: {
        [key: string]: IOpGroup;
    };

    private m_lastData: IOpGroup[] = [];

    protected onLoad(): void {
        // this.reset(0);
    }

    protected start(): void {
        // this.m_sceneCtrl = find('Canvas/gameLayer').getComponent(twslzmjScene);
    }

    reset(tag?: number) {
        console.log("关闭op按钮:", this.node.active, tag)
        this.node.active = false;

        this.node.children.forEach((node) => {
            node.active = false;
        })

        // this.n_btn_pass.active = false;
        // this.n_btn_peng.active = false;
        // this.n_btn_chi.active = false;
        // this.n_btn_gang.active = false;
        // this.n_btn_ting.active = false;
        // this.n_btn_hu.active = false;
        // this.n_btn_cencel.active = false;

        this.m_gropDataObj = {};

    }

    showOpBtn(data: IOpGroup[]) {
        console.log("展示opa按钮:", data)
        this.reset();
        this.node.active = true;
        this.m_lastData = data;

        this.m_gropDataObj = {};
        data.forEach((grop: IOpGroup) => {
            if (grop.opCode == EtwslzmjOPCODE.OPE_PASS) {
                this.n_btn_pass.active = true
                this.m_gropDataObj['pass'] = grop;
            } else if (grop.opCode == EtwslzmjOPCODE.OPE_LEFT_CHI || grop.opCode == EtwslzmjOPCODE.OPE_RIGHT_CHI || grop.opCode == EtwslzmjOPCODE.OPE_MIDDLE_CHI) {
                this.n_btn_chi.active = true
                this.m_gropDataObj['chi'] = grop;
            } else if (grop.opCode == EtwslzmjOPCODE.OPE_PENG) {
                this.n_btn_peng.active = true
                this.m_gropDataObj['peng'] = grop;
            } else if (grop.opCode == EtwslzmjOPCODE.OPE_GANG || grop.opCode == EtwslzmjOPCODE.OPE_AN_GANG || grop.opCode == EtwslzmjOPCODE.OPE_BU_GANG) {
                this.n_btn_gang.active = true
                this.m_gropDataObj['gang'] = grop;
            } else if (grop.opCode == EtwslzmjOPCODE.OPE_HU || grop.opCode == EtwslzmjOPCODE.OPE_GANG_HU || grop.opCode == EtwslzmjOPCODE.OPE_ZI_MO) {
                this.n_btn_hu.active = true;
                this.m_gropDataObj['hu'] = grop;
            } else if (grop.opCode == EtwslzmjOPCODE.OPE_TING) {
                this.n_btn_ting.active = true;
                this.m_gropDataObj['ting'] = grop;
            } else {
                console.error("不需要展示的类型:", grop.opCode)
            }
        })
    }


    showCancelBtn() {
        this.reset();
        this.node.active = true;
        this.n_btn_cencel.active = true;
    }

    recoverState() {
        this.showOpBtn(this.m_lastData);
    }


    onBtn_click(event) {
        let name = event.target.name;
        console.log("onBtn_click__name:", name)
        let opData: IOperationResult = {};
        opData.userId = kUserInfoData.getUserId(),
        opData.seatId = twslzmjGameData.getInstance().getMySeat()


        let key = name.replace("btn_", "");

        if (key == 'cencel') {
            opData.opCode = EtwslzmjOPCODE.OPE_CANCEL;

            if(opData.opCode == EtwslzmjOPCODE.OPE_CANCEL){
                this.recoverState();
                EventDispatcher.dispatch(twslzmjEvent.CENCEL_HAND_CARD_MASK);
                twslzmjGameData.getInstance().setUserTingOpCode(kUserInfoData.getUserId(),0);
            }

        } else {
            let gropData = this.m_gropDataObj[key];
            if (!gropData) {
                console.log("没有找到对应的数据")
                return;
            }
            opData.opCode = gropData.opCode;

            if(opData.opCode == EtwslzmjOPCODE.OPE_TING){
                this.showCancelBtn();
                EventDispatcher.dispatch(twslzmjEvent.SHOW_HAND_CARD_MASK,gropData)
                twslzmjGameData.getInstance().setUserTingOpCode(kUserInfoData.getUserId(),opData.opCode);
            }

            if (gropData.cardsList.length)
                opData.opCards = gropData.cardsList[0].cards;

            if (opData.opCards)
                opData.opCard = opData.opCards[0];
        }


        console.log("____sendUserOperation:", opData)
        twslzmjDataInterface.getInstance().sendUserOperation(opData);

        if(opData.opCode !== EtwslzmjOPCODE.OPE_CANCEL && opData.opCode !== EtwslzmjOPCODE.OPE_TING)
        this.node.active = false;
    }
}



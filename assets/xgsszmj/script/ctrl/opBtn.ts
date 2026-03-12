import { _decorator, Component, Node } from 'cc';
import { ExgsszmjOPCODE } from '../config/xgsszmjOpcode';
import { xgsszmjDataInterface } from '../data/xgsszmjDataInterface';
import { IOperation, IOpGroup } from '../config/xgsszmjProtoInterface';
const { ccclass, property } = _decorator;

@ccclass('opBtn')
export class opBtn extends Component {

    @property(Node)
    n_btn_pass:Node = null;

    @property(Node)
    n_btn_chi:Node = null;

    @property(Node)
    n_btn_peng:Node = null;

    @property(Node)
    n_btn_gang:Node = null;

    @property(Node)
    n_btn_hu:Node = null;

    @property(Node)
    n_btn_ting:Node = null;


    private m_peng_data:IOpGroup = null;
    private m_gang_data:IOpGroup = null;
    private m_hu_data:IOpGroup = null;
    private m_chi_data:IOpGroup = null;

    protected onLoad(): void {
        // this.reset(0);
    }

    reset(tag?:number){
        console.log("关闭op按钮:",this.node.active,tag)
        this.node.active = false;
        this.n_btn_pass.active = false;
        this.n_btn_peng.active = false;
        this.n_btn_chi.active = false;
        this.n_btn_gang.active = false;
        this.n_btn_ting.active = false;
        this.n_btn_hu.active = false;

        this.m_hu_data = null;
        this.m_gang_data = null;
        this.m_peng_data = null;
        this.m_chi_data = null;
    }

    showOpBtn( data:IOpGroup[] ){
        console.log("展示opa按钮:",data)
        this.reset(100);
        this.node.active = true;
        data.forEach(( grop:IOpGroup )=>{
            if(grop.opCode == ExgsszmjOPCODE.OPE_PASS){
                this.n_btn_pass.active = true
            }else if(grop.opCode == ExgsszmjOPCODE.OPE_LEFT_CHI || grop.opCode == ExgsszmjOPCODE.OPE_RIGHT_CHI || grop.opCode == ExgsszmjOPCODE.OPE_MIDDLE_CHI){
                this.n_btn_chi.active = true
                this.m_chi_data = grop;
            }else if(grop.opCode == ExgsszmjOPCODE.OPE_PENG){
                this.n_btn_peng.active = true
                this.m_peng_data = grop;
            }else if(grop.opCode == ExgsszmjOPCODE.OPE_GANG || grop.opCode == ExgsszmjOPCODE.OPE_AN_GANG || grop.opCode == ExgsszmjOPCODE.OPE_BU_GANG){
                this.n_btn_gang.active = true
                this.m_gang_data = grop;
            }else if(grop.opCode == ExgsszmjOPCODE.OPE_HU || grop.opCode == ExgsszmjOPCODE.OPE_GANG_HU || grop.opCode == ExgsszmjOPCODE.OPE_ZI_MO){
                this.n_btn_hu.active = true;
                this.m_hu_data = grop;
            }
        })
    }



    onBtn_click( event ){
        let name = event.target.name;
        console.log("onBtn_click__name:",name)
        let opData:IOperation = {};
        switch (name) {
            case "btn_pass" :
                opData.opCode = ExgsszmjOPCODE.OPE_PASS
                break
            case "btn_chi" :
                opData.opCode = this.m_chi_data.opCode;
                opData.opCards = this.m_chi_data.cardsList[0].cards;
                break
            case "btn_peng" :
                opData.opCode = this.m_peng_data.opCode;
                opData.opCards = this.m_peng_data.cardsList[0].cards;
                break
            case "btn_gang" :
                opData.opCode = this.m_gang_data.opCode;
                opData.opCards = this.m_gang_data.cardsList[0].cards;
                break
            case "btn_hu" :
                opData.opCode = this.m_hu_data.opCode;
                break
        }
        if(opData.opCards)
            opData.opCard = opData.opCards[0];
        xgsszmjDataInterface.getInstance().sendOp(opData);
        this.node.active = false;
    }


}



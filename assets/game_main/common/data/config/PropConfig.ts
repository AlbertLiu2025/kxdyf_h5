export interface IPropItem {
    tagDesc?: string;
    treePropType?: number;
    isTreeProps?: number;
    treeUseType?: number;
    treeBindPropId?: number;
    sort?: number;
    item_type?: number;
    type_desc?: string;
    item_access?: string;
    smallType?: number;
    use_desc_2?: string;
    item_icon?: string;
    item_desc_th?: string;
    item_desc?: string;
    use_desc_1?: string;
    item_name_th?: string;
    item_name?: string;
    timestamp?: number;
    item_desc_en?: string;
    item_name_en?: string;
}

export class PropConfig {

    m_propCfg: { [key: number]: IPropItem } = {}

    constructor() { }

    getPropCfgById(propId?: number): IPropItem {
        return this.m_propCfg[propId] || {};
    }

    setPropCfgById(propId?:number , info?: IPropItem) {
        this.m_propCfg[propId] = info;
    }

}

export const kPropConfig = new PropConfig()
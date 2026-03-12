
const PREFABIDSTART = 1000;
const bundleName = 'xgpghmj'

//普通prefab和弹窗prefab放在一起 是为了避免id重复
export enum xgpghmjPrefabId {
    //上面是普通的prefab
    DETAILS = PREFABIDSTART,
    CHAT,
    TING,//听牌

    //下面是弹窗popPrefab
    RESULT,
    JIANGMA,


}

export let xgpghmjPrefabInfo = {
    [xgpghmjPrefabId.DETAILS] : [xgpghmjPrefabId.DETAILS,bundleName,'prefab/desk/xgpghmjDetail'],
    [xgpghmjPrefabId.CHAT] : [xgpghmjPrefabId.CHAT,bundleName,'prefab/desk/xgpghmjChat'],
    [xgpghmjPrefabId.JIANGMA] : [xgpghmjPrefabId.JIANGMA,bundleName,'prefab/desk/xgpghmjjiangma'],
    [xgpghmjPrefabId.TING] : [xgpghmjPrefabId.TING,bundleName,'prefab/desk/xgpghmjTing'],
    [xgpghmjPrefabId.RESULT] : [xgpghmjPrefabId.RESULT,bundleName,'prefab/desk/xgpghmjResult'],
}


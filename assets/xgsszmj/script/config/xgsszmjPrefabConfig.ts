
const PREFABIDSTART = 1000;
const bundleName = 'xgsszmj'

//普通prefab和弹窗prefab放在一起 是为了避免id重复
export enum xgsszmjPrefabId {
    //上面是普通的prefab
    DETAILS = PREFABIDSTART,
    CHAT,
    TING,//听牌

    //下面是弹窗popPrefab
    RESULT,
    JIANGMA,

    MATCH_RESULT,


}

export let xgsszmjPrefabInfo = {
    [xgsszmjPrefabId.DETAILS] : [xgsszmjPrefabId.DETAILS,bundleName,'prefab/desk/xgsszmjDetail'],
    [xgsszmjPrefabId.CHAT] : [xgsszmjPrefabId.CHAT,bundleName,'prefab/desk/xgsszmjChat'],
    [xgsszmjPrefabId.JIANGMA] : [xgsszmjPrefabId.JIANGMA,bundleName,'prefab/desk/xgsszmjjiangma'],
    [xgsszmjPrefabId.TING] : [xgsszmjPrefabId.TING,bundleName,'prefab/desk/xgsszmjTing'],
    [xgsszmjPrefabId.RESULT] : [xgsszmjPrefabId.RESULT,bundleName,'prefab/desk/xgsszmjResult'],
    [xgsszmjPrefabId.MATCH_RESULT] : [xgsszmjPrefabId.MATCH_RESULT,bundleName,'match/prefab/xgsszmjMatchResult'],
}


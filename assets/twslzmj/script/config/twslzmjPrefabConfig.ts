
const PREFABIDSTART = 1000;
const bundleName = 'twslzmj'

//普通prefab和弹窗prefab放在一起 是为了避免id重复
export enum twslzmjPrefabId {
    //上面是普通的prefab
    DETAILS = PREFABIDSTART,
    CHAT,
    TING,//听牌

    //下面是弹窗popPrefab
    RESULT,
    JIANGMA,

    MATCH_RESULT,


}

export let twslzmjPrefabInfo = {
    [twslzmjPrefabId.DETAILS] : [twslzmjPrefabId.DETAILS,bundleName,'prefab/desk/twslzmjDetail'],
    [twslzmjPrefabId.CHAT] : [twslzmjPrefabId.CHAT,bundleName,'prefab/desk/twslzmjChat'],
    [twslzmjPrefabId.JIANGMA] : [twslzmjPrefabId.JIANGMA,bundleName,'prefab/desk/twslzmjjiangma'],
    [twslzmjPrefabId.TING] : [twslzmjPrefabId.TING,bundleName,'prefab/desk/twslzmjTing'],
    [twslzmjPrefabId.RESULT] : [twslzmjPrefabId.RESULT,bundleName,'prefab/desk/twslzmjResult'],
    [twslzmjPrefabId.MATCH_RESULT] : [twslzmjPrefabId.MATCH_RESULT,bundleName,'match/prefab/twslzmjMatchResult'],
}


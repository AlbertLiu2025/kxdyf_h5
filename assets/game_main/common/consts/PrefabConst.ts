
const PREFABIDSTART = 9999;
const bundleName = 'resources'

//普通prefab和弹窗prefab放在一起 是为了避免id重复
export enum PrefabConstId {
    //上面是普通的prefab
    CHAT = PREFABIDSTART,

    //下面是弹窗popPrefab


}

export let PrefabConstInfo = {

    [PrefabConstId.CHAT] : [PrefabConstId.CHAT,bundleName,'prefab/chat/ChatLayer'],

}


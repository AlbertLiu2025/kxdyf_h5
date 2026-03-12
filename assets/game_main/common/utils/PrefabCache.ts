import { log } from 'cc';
import { _decorator, Component, Node,Prefab,resources,sp,Sprite, SpriteFrame, Texture2D,assetManager } from 'cc';
import { PrefabId, PrefabPath } from 'common/data/config/PrefabConfig';


const { ccclass, property } = _decorator;


export class PrefabCache {

    private static _inst: PrefabCache;
    public static get instance(): PrefabCache {
        if (this._inst == null) {
            this._inst = new PrefabCache();
        }
        return this._inst;
    }
    
    private  _cachePrefabs:Map<string,Prefab> = new Map<string,Prefab>();

     m_curPrefabId = PrefabId.TEST
    public  loadAllPrefab() {
        this.loadPrefab(this.m_curPrefabId)
    }

    public  loadPrefab(id) {
        let key = id+'resources'
       let path = PrefabPath[id] 
       if(path) {
        resources.load(PrefabPath[id],(err,p:Prefab)=> {
            this._cachePrefabs[key] = p
            this.m_curPrefabId = this.m_curPrefabId + 1
            this.loadPrefab( this.m_curPrefabId)
        })
       } 
    }

    getPrefab(id: PrefabId, bundleName='resources') {
        let key = id+bundleName;
        return new Promise<Prefab>((resolve, reject) => {
            let p = this._cachePrefabs[key];
        if(p) {
            resolve(p);
        } else {
            if(bundleName == 'resources' || bundleName == null) {
                resources.load(PrefabPath[id],(err,p2:Prefab)=>{
                    if(err) {
                        reject(err);
                    } else {
                        resolve(p2);
                        this._cachePrefabs[key] = p2;
                    }
                })
            } else {
                let playFunc = function() {
                    let bundle = assetManager.getBundle(bundleName);
                    bundle.load(PrefabPath[id],(err,p2:Prefab)=>{
                        if(err) {
                            reject(err);
                        } else {
                            resolve(p2);
                            this._cachePrefabs[key] = p2;
                        }
                    })
                }

                if(assetManager.bundles.has(bundleName)) {
                    playFunc.bind(this)()
                } else {
                    assetManager.loadBundle(bundleName, (err, bundle) => {
                        if (err) {
                            return console.error(err);
                        }
                        
                        playFunc.bind(this)()
                    });
                }
            }
            
        }
        })
        
    }

    public getPrefabAsyn(id,callback,bundleName='resources',prefabPath?:string) {
        let key = id+bundleName;
        console.log('getPrefabAsyn:'+key)
        let p = this._cachePrefabs[key];
        prefabPath = prefabPath || PrefabPath[id];
        if(p) {
            callback(p);
        } else {
            if(bundleName == 'resources' || bundleName == null) {
                resources.load(prefabPath,(err,p2:Prefab)=>{
                    if(err) {
                        log(err);
                    } else {
                        callback(p2);
                        this._cachePrefabs[key] = p2;
                    }
                })
            } else {
                let playFunc = function() {
                    let bundle = assetManager.getBundle(bundleName);
                    bundle.load(prefabPath,(err,p2:Prefab)=>{
                        if(err) {
                            log(err);
                        } else {
                            callback(p2);
                            this._cachePrefabs[key] = p2;
                        }
                    })
                }

                if(assetManager.bundles.has(bundleName)) {
                    playFunc.bind(this)()
                } else {
                    assetManager.loadBundle(bundleName, (err, bundle) => {
                        if (err) {
                            return console.error(err);
                        }
                        
                        playFunc.bind(this)()
                    });
                }
            }
            
        }
    }

}



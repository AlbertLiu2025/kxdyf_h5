import { AudioClip } from "cc";
import { AssetManager, SpriteFrame, assetManager, resources, warn } from "cc";

/**
 * 9人桌座位简写
 */
export type SeatPosition = "BTN" | "SB" | "BB" | "UTG" | "UTG_1" | "UTG_2" | "LJ" | "HJ" | "CO";

export class SpriteFrameLoader {

    public static ByteToCard(b: number): [number, number] {
        let color = b >> 4, value = b & 0x0F;
        if (color >= 4 || value == 0 || value > 13) {
            warn("invalid card: " + b);
            return [0, 0];
        }
        return [color, value];
    }

    private readonly CARD_COLOR_NAMES = ["diamond", "club", "heart", "spade"];
    private readonly CARD_VALUE_NAMES = ["err", "a", "2", "3", "4", "5", "6", "7", "8", "9", "10", "j", "q", "k"];
    private CardToFileName(card: number): string {
        let [color, value] = SpriteFrameLoader.ByteToCard(card);
        return `nomal_${this.CARD_COLOR_NAMES[color]}_${this.CARD_VALUE_NAMES[value]}`;
    }

    /**
     * 扑克牌数值定义：
     * 一个byte的高4位是花色，低4位是牌值
     * 花色定义: 0:方块、1:梅花、2:红桃、3:黑桃
     * 牌值定义: 1:A, 2:2, 3:3, ... 10:10, 11:J, 12:Q, K:13
     */
    public async GetCardSprite(bundleName:string,path:string) {
        // console.log("GetCardSprite")
        let bundle = await this.getBundle(bundleName);
        return new Promise<SpriteFrame>((resolve, reject) => {
            bundle.load(path, SpriteFrame, (err, spriteFrame) => {
                if (!!err) {
                    warn(err);
                    resolve(null);
                    return;
                }
                resolve(spriteFrame);
            });
        });
    }


    // 获取打牌记录中玩家位置的资源，如庄家位、大盲位、小盲位等
    public async GetPositionSprite(pos: SeatPosition) {
        let bundle = await this.getBundle("texas");
        return new Promise<SpriteFrame>((resolve, reject) => {
            bundle.load(`history/res/history/profile_op_${pos.toLowerCase()}/spriteFrame`, SpriteFrame, (err, spriteFrame) => {
                if (!!err) {
                    warn(err);
                    resolve(null);
                    return;
                }
                resolve(spriteFrame);
            });
        });
    }


    private static GENDER_DICT = ["male", "female"];
    // 获取玩家头像
    public async GetProfileSprite(gender: number) {
        console.log("GetProfileSpriteGetProfileSprite")
        // let bundle = await this.getBundle("CommonRes");
        // return new Promise<SpriteFrame>((resolve, reject) => {
        //     let filename = SpriteFrameLoader.GENDER_DICT[gender] || "female";
        //     bundle.load(`default_${filename}/spriteFrame`, SpriteFrame, (err, spriteFrame) => {
        //         if (!!err) {
        //             warn(err);
        //             resolve(null);
        //             return;
        //         }
        //         resolve(spriteFrame);
        //     });
        // });
        return new Promise<SpriteFrame>((resolve, reject) => {
            resources.load(`default_guest/spriteFrame`, SpriteFrame, (err, spriteFrame) => {
                if (!!err) {
                    warn(err);
                    resolve(null);
                    return;
                }
                resolve(spriteFrame);
            });
        });
    }

    public async GetGenderSprite(gender: number) {
        // let bundle = await this.getBundle("hall");
        return new Promise<SpriteFrame>((resolve, reject) => {
            let filename = SpriteFrameLoader.GENDER_DICT[gender] || "female";
            resources.load(`res/icon_${filename}/spriteFrame`, SpriteFrame, (err, clip) => {
                if (!!err) {
                    warn(err);
                    resolve(null);
                    return;
                }
                resolve(clip);
            });
        });
    }

    // 获取音效
    public async GetAudioClip(filename: string) {
        let bundle = await this.getBundle("hall");
        return new Promise<AudioClip>((resolve, reject) => {
            bundle.load(`${filename}`, AudioClip, (err, clip) => {
                if (!!err) {
                    warn(err);
                    resolve(null);
                    return;
                }
                resolve(clip);
            });
        });
    }

    private async getBundle(name: string) {
        return new Promise<AssetManager.Bundle>((resolve, reject) => {
            let bundle = assetManager.getBundle(name);
            if (bundle != null) {
                resolve(bundle);
                return;
            }
            assetManager.loadBundle(name, (err, data) => {
                if (!!err) {
                    warn(err);
                    return;
                }
                resolve(data);
            });
        });
    }

}

export const g_SpriteFrameLoader = new SpriteFrameLoader();

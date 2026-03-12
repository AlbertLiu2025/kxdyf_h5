
export enum EmojiAnimType {
    FRAME, // 帧动画
    SPINE, // spine动画
}

// 表情帧动画 【id, [重复次数， 速度]】
export const EmojiConfig = new Map([
    [0, [9, 4]],
    [1, [2, 1]],
    [2, [2, 1]],
    [3, [9, 4]],
    [4, [9, 4]],
    [5, [2, 1]],
    [6, [2, 1]],
    [7, [2, 1]],
    [8, [5, 3]],
    [9, [4, 2]],
    [10, [1, 0.5]],
    [11, [3, 1]],
    [12, [4, 1]],
    [13, [2, 1]],
    [14, [4, 1]],
    [15, [4, 2]],
    [16, [5, 2]],
    [17, [4, 2]],
    [18, [9, 4]],
    [19, [9, 3.5]],
    [20, [9, 4]],
    [21, [2, 0.8]],
    [22, [3, 2]],
    [23, [2, 1]],
    [24, [4, 2]],
    [25, [3, 1.5]],
    [26, [5, 2]]
]);


/**
 * 表情数据
 */
export class EmojiData {
    declare id:number;
    declare thumbnail:string; // 缩略图 
    declare animType:EmojiAnimType;// 动画类型


    /**
     * 获取表情对应的缩略图
     * @returns 缩略图路径
     */
    public getThumbnail():string {

        return '';
    }

    public getAnimPath(): string {

        return '';
    }
}
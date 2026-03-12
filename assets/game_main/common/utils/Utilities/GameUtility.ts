
export class GameUtility {

    /** 将服务端牌值定义转位客户端内部牌值定义 */
    public static ServerCardToClientCard(card: number) {
        let color = card & 0x0f00; // high 8bits[1-4]
        let value = card & 0x0f; // low 8bits[2-13,14] 依次对应2,3,...10,J,Q,K
        color = (color >> 4) - 0x10; // mapping [1-4] to [0-3]
        if (value == 0x0e) {
            return color | 1; // A
        }
        return color | value; // 2..10,J,Q,K
    }

}

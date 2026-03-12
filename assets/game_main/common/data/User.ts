import { GenderKind } from "../consts/ServerConst"
import { gAccountData } from "./AccountData/AccountData"

export class User {
    uid: number
    headIcon: string
    name: string
    gender: GenderKind = GenderKind.GenderMale

    isSelf() {
        return this.uid == gAccountData.uid
    }
}

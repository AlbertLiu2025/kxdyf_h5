import { Component, _decorator} from "cc";
const {ccclass, property, requireComponent, menu} = _decorator;
const CC_INVALID_INDEX: number = -1;
@ccclass
export  class TableViewCell extends Component {
    private _idx: number = CC_INVALID_INDEX;
    public getIdx = (): number => this._idx;
    public setIdx = (idx: number) => this._idx = idx;
    public reset = () => this._idx = CC_INVALID_INDEX;
    public updateCell(data: any, idx: number, dataList?: any[]): void{};
}
import { Size } from 'cc';
import { _decorator, Component, Node } from 'cc';
import { BaseView } from 'common/base/BaseView';
const { ccclass, property } = _decorator;

@ccclass('TableViewAbstract')
export abstract class TableViewAbstract extends BaseView {
    abstract  numberOfCellsInTableView():number;
    abstract  tableCellSizeForIndex():Size;
    abstract  updateItem():void;
}



import { Prefab } from "cc";
import { instantiate } from "cc";
import { Mask } from "cc";
import { Vec3 } from "cc";
import { _decorator, CCInteger, Component, Enum, error, Node, ScrollView, Size, UITransform, v2, Vec2 } from "cc";
import { TableViewCell } from "./TableViewCell";
import { CCBoolean } from "cc";
import { ScrollViewEX } from "./ScrollViewEX";

/**
 * 翻译的 cocos2dx TableView
 * 注意：
 *      1. cell 的锚点是 0.5, 0.5
 *      2. 只支持垂直滚动或水平滚动，不支持双向滚动
 * 函数：
 *      设置单元格间距的 setInterval(0, 0, 0)
 *      重新加载数据 reloadData(false)            添加参数(isUseLastOffset:是否使用上一次的容器偏移量)
 *      查找索引处的单元格 cellAtIndex(0)
 *      更新索引处的单元格 updateCellAtIndex(0)
 *      滚动到索引处的单元格 scrollToIndex(0)
 * 未实现：
 *      指定索引处插入新单元格 insertCellAtIndex
 *      删除指定索引处的单元格 removeCellAtIndex
 * 用法：
 *      import TableView, {TableViewCellNode} from "./TableView";
 *      export default class Helloworld extends Component {
 *          tableData: number[] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
 *          @property({type: TableView})
 *          tableView: TableView = null;
 *          start() {
 *              this.tableView.reloadData();
 *          }
 *          tableCellCount(): number {
 *              return this.tableData.length;
 *          }
 *          tableCellSize(idx: number): Size {
 *              return size(300, 100);// 通过idx可为每个cell设置单独size
 *          }
 *          tableCellUpdate(idx: number, cell: TableViewCellNode) {
 *              log("idx = " + idx, "data = " + this.tableData[idx]);
 *          }
 *      }
 */
const { ccclass, property, requireComponent, menu } = _decorator;
const CC_INVALID_INDEX: number = -1;
export enum VerticalFillOrder {
    TOP_DOWN = 0,
    BOTTOM_UP = 1,
    LEFT_RIGHT = 2,
    RIGHT_LEFT = 3,
}

@ccclass
export class TableViewCellNode extends Node {
}


@ccclass
@menu("Extend/TableView")
@requireComponent(ScrollViewEX)
export default class TableView extends Component {
    private scrollView: ScrollView = null;

    private maskNode: Node = null

    @property({ type: Enum(VerticalFillOrder), tooltip: "单元格垂直填充顺序" })
    private vordering: VerticalFillOrder = VerticalFillOrder.TOP_DOWN;

    @property({ visible: true, tooltip: "列表内容是否为固定宽高" })
    private isFixedSize: boolean = true;

    @property({ type: CCInteger, tooltip: "第一个单元格和边框的间隔" })
    private starInterval: number = 0;
    @property({ type: CCInteger, tooltip: "单元格之间的间隔" })
    private midInterval: number = 0;
    @property({ type: CCInteger, tooltip: "最后一个单元格和边框的间隔" })
    private endInterval: number = 0;
    @property({ type: Prefab, tooltip: "cell" })
    private cellPrefab: Prefab;

    @property({ type: Component.EventHandler, tooltip: "单元格的数量\n函数形参 () => number" })
    private handlerCellCount = null;

    @property({ type: Component.EventHandler, tooltip: "单元格的大小\n函数形参 (idx: number) => Size" })
    private handlerCellSize = null;

    @property({ type: Component.EventHandler, tooltip: "更新单元格\n函数形参 (idx: number, cell: TableViewCellNode) => void" })
    private handlerCellUpdate = null;


    @property({ visible: true, tooltip: "TableView是否吞并触摸事件" })
    private isSwallowTouches: boolean = false;


    private _indices: boolean[] = [];                                       //索引集用于查询所使用单元格的索引
    private _cellsPositions: Vec2[] = [];                                 //所有单元格位置
    private _cellsUsed: Node[] = [];                           //当前在表中的单元格
    private _cellsFreed: Node[] = [];                          //未使用的单元格
    private _isUsedCellsDirty: boolean = false;                             //使用的单元格是否进行排序
    private _cellsSize: Size[] = []; //缓存所有单元格大小

    private _startIdx: number = 0;
    private _endIdx: number = 0;
    dataList: any[];

    private onInit() {
        this.scrollView = this.node.getComponent(ScrollView)
        if (!this.scrollView) {
            this.scrollView = this.node.addComponent(ScrollView);
            let content = new Node()
            content.addComponent(UITransform)
            this.scrollView.node.addChild(content)
            this.scrollView.content = content
            this.scrollView.content.setContentSize(new Size(this.node.getContentSize()))
            this.scrollView.vertical = this.vordering == VerticalFillOrder.TOP_DOWN || this.vordering == VerticalFillOrder.BOTTOM_UP
            this.scrollView.horizontal = this.vordering == VerticalFillOrder.LEFT_RIGHT || this.vordering == VerticalFillOrder.RIGHT_LEFT
            this.scrollView.inertia = true
            this.scrollView.brake = 0.5
        }
        this.node.addComponent(Mask);
        this.maskNode = this.node
    }

    //索引的单元格更新回调函数
    tableCellUpdate(idx: number, cell: TableViewCellNode) {
        let handler = this.handlerCellUpdate
        if (handler && handler.target) {
            let componentName = handler["_componentName"];
            let funcName = handler.handler;
            let component = handler.target.getComponent(componentName);
            component[funcName].bind(component)(idx, cell);
            return
        }
        cell.getComponent(TableViewCell).updateCell(this.dataList[idx], idx, this.dataList);
    }

    //索引的单元格大小获取函数
    tableCellCount() {
        if (this.dataList) {
            return this.dataList.length
        }
        let handler = this.handlerCellCount
        let componentName = handler["_componentName"];
        let funcName = handler.handler;
        let component = handler.target.getComponent(componentName);
        return component[funcName].bind(component)();
    }

    //单元格数量获取函数
    tableCellSize(idx: number) {
        let size = this._cellsSize[idx]
        if (size == null) {
            let handler = this.handlerCellSize
            if (handler && handler.target) {
                let componentName = handler["_componentName"];
                let funcName = handler.handler;
                let component = handler.target.getComponent(componentName);
                return component[funcName].bind(component)();
            }
            let cell: Node = this._dequeueCell();
            if (!cell) {
                cell = this._createCellNode()
            }
            if (!this.isFixedSize) {
                cell.getComponent(TableViewCell).updateCell(this.dataList[idx], idx, this.dataList)
            }
            size = cell.getContentSize().clone();
            this._cellsSize[idx] = size;
            this._moveCellOutOfSight(cell)
        }
        return size;
    }

    __preload() {
        this.onInit();
    }

    onEnable() {
        this.node.on('scrolling', this._scrollViewDidScroll, this);
    }

    onDisable() {
        this.node.off('scrolling', this._scrollViewDidScroll, this);
    }

    //设置垂直填充顺序
    public setVerticalFillOrder(fillOrder: VerticalFillOrder) {
        this.vordering = fillOrder;
    }

    //设置间隔
    public setInterval(midInterval: number = 0, starInterval: number = 0, endInterval: number = 0) {
        this.midInterval = midInterval;
        this.starInterval = starInterval;
        this.endInterval = endInterval;
    }

    setData(data: any[]) {
        this.dataList = data
        return this
    }

    getData() {
        return this.dataList
    }

    //加载数据
    public reloadData(isUseLastOffset: boolean = false, isAutoElastic: boolean = false) {
        this.onInit();
        if (this.scrollView.horizontal === this.scrollView.vertical) {
            error("TableView only vertical or horizontal scrolling is supported");
            return;
        }
        for (let k in this._cellsUsed) {
            this._cellsFreed.push(this._cellsUsed[k]);
            this._cellsUsed[k].getComponent(TableViewCell).reset();
            this._cellsUsed[k].active = false;
        }
        this._indices = [];
        this._cellsUsed = [];
        this._cellsSize = [];
        this._updateCellPositions();
        this._updateContentSize(isUseLastOffset);
        if (this.tableCellCount() > 0) {
            this._scrollViewDidScroll();
        }
        if (isAutoElastic) {
            let ssize = this.scrollView.node.getContentSize()
            let csize = this.scrollView.content.getContentSize()
            this.scrollView.elastic = this.scrollView.vertical ? (ssize.height < csize.height) : (ssize.width < csize.width)
        }
    }

    //查找索引处的单元格
    public cellAtIndex(idx: number) {
        if (this._indices[idx]) {
            for (let k in this._cellsUsed) {
                if (this._cellsUsed[k].getComponent(TableViewCell).getIdx() === idx)
                    return this._cellsUsed[k];
            }
        }
        return null;
    }

    //更新索引处的单元格
    public updateCellAtIndex(idx: number) {
        if (idx <= CC_INVALID_INDEX)
            return;
        let countOfItems = this.tableCellCount();
        if (0 === countOfItems || idx > countOfItems - 1)
            return;
        let cell = this.cellAtIndex(idx);
        if (cell)
            this._moveCellOutOfSight(cell);
        cell = this._createCellAtIndex(idx);
        this._setIndexForCell(idx, cell);
        this._addCellIfNecessary(cell);
    }

    //滚动到索引处的单元格(顶部)
    public scrollToIndex(index: number, timeInSecond: number = 0.01) {
        let cellPos: Vec2 = this._cellsPositions[index];
        if (!cellPos)
            return;
        if (this.scrollView.horizontal) {
            if (this.vordering === VerticalFillOrder.LEFT_RIGHT) {
                this.scrollView.scrollToOffset(v2(cellPos.x - this.midInterval, 0), Math.max(timeInSecond, 0.01));
            } else {
                this.scrollView.scrollToOffset(v2(this.scrollView.getMaxScrollOffset().x - cellPos.x - this.midInterval, 0), Math.max(timeInSecond, 0.01));
            }
        } else {
            if (this.vordering === VerticalFillOrder.TOP_DOWN) {
                this.scrollView.scrollToOffset(v2(0, cellPos.y - this.midInterval), Math.max(timeInSecond, 0.01));
            } else {
                this.scrollView.scrollToOffset(v2(0, this.scrollView.getMaxScrollOffset().y - cellPos.y + this.midInterval), Math.max(timeInSecond, 0.01));
            }
        }
    }

    /** 下面是私有函数 */

    //更新单元格位置
    private _updateCellPositions() {
        let cellsCount = this.tableCellCount();
        this._cellsPositions = [];
        if (cellsCount > 0) {
            let currentPos = this.starInterval;
            for (let i = 0; i < cellsCount; ++i) {
                let size = this.tableCellSize(i);
                if (this.scrollView.horizontal) {
                    this._cellsPositions[i] = new Vec2(currentPos, 0);
                    currentPos += size.width;
                } else {
                    this._cellsPositions[i] = new Vec2(0, currentPos);
                    currentPos += size.height;
                }
                if (i < cellsCount - 1 && this.midInterval != 0)
                    currentPos += this.midInterval;
            }
            currentPos += this.endInterval;
            if (this.scrollView.horizontal) {
                this._cellsPositions[cellsCount] = new Vec2(currentPos, 0);
            } else {
                this._cellsPositions[cellsCount] = new Vec2(0, currentPos);
            }
        }
    }

    //更新内部容器大小
    private _updateContentSize(isUseLastOffset: boolean) {
        let size = new Size(this.maskNode.getComponent(UITransform).contentSize)
        let cellsCount = this.tableCellCount();
        if (cellsCount > 0) {
            let maxPosition = this._cellsPositions[cellsCount];
            if (this.scrollView.horizontal && maxPosition.x > size.width)
                size = new Size(maxPosition.x, size.height);
            else if (this.scrollView.vertical && maxPosition.y > size.height)
                size = new Size(size.width, maxPosition.y);
        }
        let contentSize = (this.scrollView.content.getComponent(UITransform) as UITransform).contentSize
        if (size.width != contentSize.width || size.height != contentSize.height) {
            (this.scrollView.content.getComponent(UITransform) as UITransform).setContentSize(size)
        }
        if (!isUseLastOffset) {
            if (this.scrollView.horizontal)
                this.scrollView.scrollToLeft(0.01);
            else {
                if (this.vordering === VerticalFillOrder.TOP_DOWN)
                    this.scrollView.scrollToTop(0.01);
                else
                    this.scrollView.scrollToBottom(0.01);
            }
        } else {
            this.scrollView.scrollToOffset(this.scrollView.getScrollOffset(), 0.01);
        }
    }

    //索引转坐标
    private _positionFromIndex(index): Vec2 {
        let pos = this._cellsPositions[index].clone();
        let size = this.tableCellSize(index);
        //转换坐标（cocos2dx的原点始终在左下角，而creator的原点是基于锚点来的）
        let contentSize = (this.scrollView.content.getComponent(UITransform) as UITransform).contentSize
        let anchorPoint = (this.scrollView.content.getComponent(UITransform) as UITransform).anchorPoint
        if (this.scrollView.vertical) {
            if (this.vordering === VerticalFillOrder.BOTTOM_UP)
                pos.y = pos.y + size.height / 2;
            else
                pos.y = contentSize.height - pos.y - size.height / 2;
        } else
            pos.x = pos.x + size.width / 2;
        if (this.scrollView.vertical) {
            pos.x = contentSize.width * (0.5 - anchorPoint.x);
            pos.y = pos.y - contentSize.height * anchorPoint.y;
        } else {
            pos.x = pos.x - contentSize.width * anchorPoint.x;
            pos.y = contentSize.height * (0.5 - anchorPoint.y);
        }
        return pos;
    }

    //偏移量转索引
    private _indexFromOffset(offset: Vec2): number {
        let maxIdx = this.tableCellCount() - 1;
        let index = this.__indexFromOffset(offset);
        if (index != CC_INVALID_INDEX) {
            index = Math.max(0, index);
            if (index > maxIdx)
                index = CC_INVALID_INDEX;
        }
        return index;
    }

    //偏移量转索引的二分查找法
    private __indexFromOffset(offset: Vec2): number {
        let low = 0;
        let high = this.tableCellCount() - 1;
        let search = this.scrollView.horizontal ? offset.x : offset.y;
        while (high >= low) {
            let index = Math.floor(low + (high - low) / 2);
            let cellStart = this.scrollView.horizontal ? this._cellsPositions[index].x : this._cellsPositions[index].y;
            let cellEnd = this.scrollView.horizontal ? this._cellsPositions[index + 1].x : this._cellsPositions[index + 1].y;
            if (search >= cellStart && search <= cellEnd)
                return index;
            else if (search < cellStart)
                high = index - 1;
            else
                low = index + 1;
        }
        if (low <= 0)
            return 0;
        return CC_INVALID_INDEX;
    }

    //把单元格移除视线
    private _moveCellOutOfSight(cell: TableViewCellNode) {
        this._cellsFreed.push(cell);
        let idx = this._cellsUsed.indexOf(cell);
        if (idx != -1)
            this._cellsUsed.splice(idx, 1);
        this._isUsedCellsDirty = true;
        this._indices[cell.getComponent(TableViewCell).getIdx()] = null;
        cell.getComponent(TableViewCell).reset();
        cell.active = false;
    }

    //设置单元格索引
    private _setIndexForCell(index: number, cell: TableViewCellNode) {
        cell.setAnchorPoint(0.5, 0.5);
        let v2 = this._positionFromIndex(index)
        cell.setPosition(new Vec3(v2.x, v2.y, 0))
        cell.getComponent(TableViewCell).setIdx(index);
    }

    //必要时添加单元格
    private _addCellIfNecessary(cell: TableViewCellNode) {
        if (!cell.parent)
            this.scrollView.content.addChild(cell)
        this._cellsUsed.push(cell);
        this._isUsedCellsDirty = true;
        this._indices[cell.getComponent(TableViewCell).getIdx()] = true;
        cell.active = true;
    }

    //滚动时调用计算显示位置
    private _scrollViewDidScroll() {
        let countOfItems = this.tableCellCount();
        if (0 === countOfItems)
            return;
        if (this._isUsedCellsDirty) {
            this._isUsedCellsDirty = false;
            this._cellsUsed.sort((a: TableViewCellNode, b: TableViewCellNode) => {
                return a.getComponent(TableViewCell).getIdx() - b.getComponent(TableViewCell).getIdx();
            })
        }

        //计算在显示范围的单元格的起始 startIdx 和结束 endIdx
        let startIdx = 0;
        let endIdx = 0;
        let maxIdx = Math.max(countOfItems - 1, 0);
        let offset = this.scrollView.getScrollOffset();
        offset.x *= -1

        if (this.vordering === VerticalFillOrder.BOTTOM_UP)
            offset.y = this.scrollView.content.getHeight() - offset.y - this.maskNode.getHeight();
        startIdx = this._indexFromOffset(offset.clone());
        if (startIdx === CC_INVALID_INDEX)
            startIdx = countOfItems - 1;

        offset.x += this.maskNode.getWidth();
        offset.y += this.maskNode.getHeight();

        endIdx = this._indexFromOffset(offset.clone());
        if (endIdx === CC_INVALID_INDEX)
            endIdx = countOfItems - 1;

        this._startIdx = startIdx;
        this._endIdx = endIdx;
        //移除不在 startIdx 和 endIdx 范围的 cell
        if (this._cellsUsed.length > 0) {
            let cell = this._cellsUsed[0];
            let idx = cell.getComponent(TableViewCell).getIdx();
            while (idx < startIdx) {
                this._moveCellOutOfSight(cell);
                if (this._cellsUsed.length > 0) {
                    cell = this._cellsUsed[0];
                    idx = cell.getComponent(TableViewCell).getIdx();
                } else
                    break;
            }
        }
        if (this._cellsUsed.length > 0) {
            let cell = this._cellsUsed[this._cellsUsed.length - 1];
            let idx = cell.getComponent(TableViewCell).getIdx();
            while (idx <= maxIdx && idx > endIdx) {
                this._moveCellOutOfSight(cell);
                if (this._cellsUsed.length > 0) {
                    cell = this._cellsUsed[this._cellsUsed.length - 1];
                    idx = cell.getComponent(TableViewCell).getIdx();
                } else
                    break
            }
        }

        //更新未在区域显示的cell
        for (let i = startIdx; i <= endIdx; ++i) {
            if (!this._indices[i])
                this.updateCellAtIndex(i);
        }
    }

    //空闲的单元格离队
    private _dequeueCell(idx?: number): Node | null {
        let cell: Node | null = null;
        if (this._cellsFreed.length > 0) {
            if (idx) {
                cell = this._cellsFreed.find((v) => {
                    v.getComponent(TableViewCell).getIdx() == idx
                })
            }
            cell = cell ?? this._cellsFreed.shift();
        }
        return cell;
    }

    //创建索引处的单元格
    private _createCellAtIndex(idx): Node {
        let cell: Node = this._dequeueCell(idx);
        if (!cell) {
            cell = this._createCellNode()
        }
        cell.setContentSize(this.tableCellSize(idx));
        this.tableCellUpdate(idx, cell);
        return cell;
    }

    private _createCellNode(): Node {
        let cell: Node
        if (this.cellPrefab) {
            cell = instantiate(this.cellPrefab)
            if (!cell.getComponent(TableViewCell)) {
                throw new Error("cellPrefab must contains TableViewCell")
            }
        } else {
            cell = new TableViewCellNode()
            cell.addComponent(TableViewCell)
        }
        return cell
    }

    public scrollToTop(duration: number = 0) {
        this.scrollToIndex(0, duration)
    }

    public scrollToBottom(duration: number = 0) {
        let countOfItems = this.tableCellCount();
        this.scrollToIndex(countOfItems > 0 ? countOfItems - 1 : 0, duration)
    }

    public getShowStartIdx() {
        return this._startIdx
    }

    public getShowEndIdx() {
        return this._endIdx
    }

    protected onLoad(): void {
        if (!this.isSwallowTouches)
            return;
        this.node.on(Node.EventType.TOUCH_START, this.touchStart, this);
        this.node.on(Node.EventType.TOUCH_MOVE, this.touchMove, this);
        this.node.on(Node.EventType.TOUCH_END, this.touchEnd, this);
        this.node.on(Node.EventType.TOUCH_CANCEL, this.touchCancel, this);
    }

    protected onDestroy(): void {
        if (!this.isSwallowTouches)
            return;
        this.node.off(Node.EventType.TOUCH_START, this.touchStart, this);
        this.node.off(Node.EventType.TOUCH_MOVE, this.touchMove, this);
        this.node.off(Node.EventType.TOUCH_END, this.touchEnd, this);
        this.node.off(Node.EventType.TOUCH_CANCEL, this.touchCancel, this);
    }

    private m_startUIPos: Vec2 = v2(0, 0);
    private m_moveUIPos: Vec2 = v2(0, 0);
    //滚动方向 //1表示左右滑动  2上下滑动
    private m_ScrollDriction: number = 0;

    protected touchStart(event: any) {
        event.preventSwallow = true;
        this.m_startUIPos = event.getUILocation();
    }

    protected touchMove(event: any) {
        this.m_moveUIPos = event.getUILocation();
        let deltaX = this.m_moveUIPos.x - this.m_startUIPos.x;
        let deltaY = this.m_moveUIPos.y - this.m_startUIPos.y;

        let absDetaX = Math.abs(deltaX);
        let absDetaY = Math.abs(deltaY);

        if (!this.m_ScrollDriction) {
            this.m_ScrollDriction = absDetaX > absDetaY ? 1 : 2;
        }

        //1表示左右滑动  2上下滑动
        if (this.m_ScrollDriction == 1) {
            event.preventSwallow = false;
        }
        else if (this.m_ScrollDriction == 2) {
            event.preventSwallow = true;
            this.scrollView.horizontal = false;
        }
    }

    private resetScroll(){
        this.scrollView.horizontal = true;
        this.m_ScrollDriction = 0;
    }

    protected touchEnd(event: any) {
        event.preventSwallow = true;
        this.resetScroll();
    }

    protected touchCancel(event: any) {
        event.preventSwallow = true;
        this.resetScroll();
    }
}

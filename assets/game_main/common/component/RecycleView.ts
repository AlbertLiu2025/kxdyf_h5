// Learn TypeScript:
//  - https://docs.cocos.com/creator/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/manual/en/scripting/life-cycle-callbacks.html

import { _decorator, CCInteger, Component, Enum, Node,ScrollView, Vec2, isValid, instantiate, UITransform } from "cc";
import { Widget } from "cc";
import { CCBoolean } from "cc";
const {ccclass, property, requireComponent} = _decorator;
import { Prefab } from "cc";
import { Mask } from "cc";



/**列表排列方式 */
export enum RecycleViewType {
    /**水平排列 */
    Horizontal = 1,
    /**垂直排列 */
    Vertical = 2,
    /**网格排列 */
    Grid = 3
}

/**网格布局中的方向 */
export enum GridDirection {
    /**水平排列 */
    Horizontal = 1,
    /**垂直排列 */
    Vertical = 2,
}

export  class RecycleViewCell extends Component {
     /**数据 */
     public data:any = null;
     /**索引 0表示第一项*/
     public itemIndex:number = 0;
     public onCellClickDelegate:Function = null;
 
     /**数据改变时调用 */
     public dataChanged(){};

     public setCellClickDelegate(delegate: Function) {
        this.onCellClickDelegate = delegate;
     }

     public __onCellClicked() {
        if(this.onCellClickDelegate != null) {
            this.onCellClickDelegate(this.itemIndex, this.data)
        }   
     }
}

/**
 * 可复用列表组件支持水平、垂直、网格布局
 * 使用方式：1、Node节点挂上RecycleView组件设置相关属性；
 *          2、列表项继承RecycleViewCell,数据更新时会调用dataChanged方法更改data对应的内容
 */
@ccclass
@requireComponent([ScrollView,Mask])
export default class RecycleView extends Component {

    //==================== 属性面板 =========================
    /**列表选项 */
    @property({ type: Prefab, tooltip: "列表项" })
    public itemRender: Prefab = null;

    /**排列方式 */
    @property({ type: Enum(RecycleViewType), tooltip: "排列方式" })
    public type: RecycleViewType = RecycleViewType.Vertical;

     /**网格布局中的方向 */
     @property({ type: Enum(GridDirection), tooltip: "网格布局中的方向", visible() { return this.type == RecycleViewType.Grid } })
     public gridDirection: GridDirection = GridDirection.Horizontal;
 
     @property({ visible:true, tooltip: "列表是否在父容器内横向居中", visible() { return (this.type == RecycleViewType.Grid && this.gridDirection == GridDirection.Vertical) } })
     public isGridCenterHorizontal: boolean = true;

    /**列表项之间X间隔 */
    @property({ type: CCInteger, tooltip: "列表项X间隔", visible() { return (this.type == RecycleViewType.Horizontal || this.type == RecycleViewType.Grid) } })
    public spaceX: number = 0;

    /**列表项之间Y间隔 */
    @property({ type: CCInteger, tooltip: "列表项Y间隔", visible() { return this.type == RecycleViewType.Vertical || this.type == RecycleViewType.Grid } })
    public spaceY: number = 0;

    /**上间距 */
    @property({ type: CCInteger, tooltip: "上间距", visible() { return (this.type == RecycleViewType.Vertical || this.type == RecycleViewType.Grid) } })
    public padding_top: number = 0;

    /**下间距 */
    @property({ type: CCInteger, tooltip: "下间距", visible() { return (this.type == RecycleViewType.Vertical || this.type == RecycleViewType.Grid) } })
    public padding_buttom: number = 0;

    /**左间距 */
    @property({ type: CCInteger, tooltip: "左间距", visible() { return (this.type == RecycleViewType.Horizontal || this.type == RecycleViewType.Grid) } })
    public padding_left: number = 0;


    @property(CCInteger)
    public _padding: number = 0;

    /**右间距 */
    @property({ type: CCInteger, tooltip: "右间距", visible() { return (this.type == RecycleViewType.Horizontal || this.type == RecycleViewType.Grid) } })
    public padding_right: number = 0;

    //====================== 滚动容器 ===============================
    /**列表滚动容器 */
    public scrollView: ScrollView = null;
    /**scrollView的内容容器 */
    private content: Node = null;

    //======================== 列表项 ===========================
    /**列表项数据 */
    private itemDataList: Array<any> = [];
    /**应创建的实例数量 */
    private spawnCount: number = 0;
    /**存放列表项实例的数组 */
    private itemList: Array<Node> = [];
    /**item的高度 */
    private itemHeight: number = 0;
    /**item的宽度 */
    private itemWidth: number = 0;

    //======================= 计算参数 ==========================
    /**距离scrollView中心点的距离，超过这个距离的item会被重置，一般设置为 scrollVIew.getHeight()/2 + item.heigt/2 + space，因为这个距离item正好超出scrollView显示范围 */
    private halfScrollView: number = 0;
    /**上一次content的X值，用于和现在content的X值比较，得出是向左还是向右滚动 */
    private lastContentPosX: number = 0;
    /**上一次content的Y值，用于和现在content的Y值比较，得出是向上还是向下滚动 */
    private lastContentPosY: number = 0;
    /**网格行数 */
    private gridRow: number = 0;
    /**网格列数 */
    private gridCol: number = 0;
    /**刷新时间，单位s */
    private updateTimer: number = 0;
    /**刷新间隔，单位s */
    private updateInterval: number = 0.1;
    /**是否滚动容器 */
    private bScrolling: boolean = false;
    /**刷新的函数 */
    private updateFun: Function = function () { };

    public onCellClickDelegate:Function = null;

    onLoad() {
        let item = this.getItem();
        item.parent = this.content;
        this.itemHeight = item.getHeight();
        this.itemWidth = item.getWidth();

        this.scrollView = this.node.getComponent(ScrollView);
        let container = new Node()
        container.addComponent<UITransform>(UITransform);
        this.scrollView.node.addChild(container)
        this.scrollView.content = container
        this.content = this.scrollView.content;
        this.content.setAnchorPoint(0, 1)
        this.content.removeAllChildren();
    }

    onEnable() {
        this.scrollView.node.on('scrolling', ()=>{
            this.updateFun()
        }, this);
    }
    
    onDisable() {
        this.scrollView.node.targetOff(this);
    }

    /**
     * 列表数据 (列表数据复制使用，如果列表数据改变，则需要重新设置一遍数据)
     * @param itemDataList item数据列表
     */
    public setData(itemDataList: Array<any>) {
        this.clean()
        this.itemDataList = itemDataList.slice();
        this.updateContent();
    }

    /**计算列表的各项参数 */
    private countListParam() {
        let dataLen = this.itemDataList.length;
        if (this.type == RecycleViewType.Vertical) {
            this.scrollView.horizontal = false;
            this.scrollView.vertical = true;
            this.content.setWidth(this.content.parent.getWidth());
            this.content.setHeight(dataLen * this.itemHeight + (dataLen - 1) * this.spaceY + this.padding_top + this.padding_buttom);
            this.spawnCount = Math.ceil(this.scrollView.node.getHeight() / (this.itemHeight + this.spaceY)) + 1; //计算创建的item实例数量，比当前scrollView容器能放下的item数量再加上2个
            this.halfScrollView = this.scrollView.node.getHeight() / 2 + this.itemHeight / 2 + this.spaceY; //计算bufferZone，item的显示范围
            this.updateFun = this.updateV;
        } else if (this.type == RecycleViewType.Horizontal) {
            this.scrollView.horizontal = true;
            this.scrollView.vertical = false;
            this.content.setWidth(dataLen * this.itemWidth + (dataLen - 1) * this.spaceX + this.padding_left + this.padding_right);
            this.content.setHeight(this.content.parent.getHeight());
            this.spawnCount = Math.ceil(this.scrollView.node.getWidth() / (this.itemWidth + this.spaceX)) + 1;
            this.halfScrollView = this.scrollView.node.getWidth() / 2 + this.itemWidth / 2 + this.spaceX;
            this.updateFun = this.udpateH;
        } else if (this.type == RecycleViewType.Grid) {
            if (this.gridDirection == GridDirection.Vertical) {
                this.scrollView.horizontal = false;
                this.scrollView.vertical = true;
                let parentWidth = this.content.parent.getWidth()
                //如果left和right间隔过大，导致放不下一个item，则left和right都设置为0，相当于不生效
                if (this.padding_left + this.padding_right + this.itemWidth + this.spaceX > parentWidth) {
                    this.padding_left = 0;
                    this.padding_right = 0;
                    console.error("padding_left或padding_right过大");
                }

                this.gridCol = Math.floor((parentWidth - this.padding_left - this.padding_right) / (this.itemWidth + this.spaceX));
                this.gridRow = Math.ceil(dataLen / this.gridCol);
                this.content.setHeight(this.gridRow * this.itemHeight + (this.gridRow - 1) * this.spaceY + this.padding_top + this.padding_buttom);
                if (this.isGridCenterHorizontal) {
                    let contentWidth = this.gridCol * this.itemWidth + (this.gridCol * (this.spaceX -1)) + this.padding_left + this.padding_right
                    this.content.setWidth(contentWidth)
                    let parentAnchorPointX = this.content.parent.getAnchorPoint().x
                    this.content.setPosition(-parentWidth * parentAnchorPointX + (parentWidth - contentWidth)/2, 0)
                } else {
                    this.content.setWidth(parentWidth)
                }


                this.spawnCount = Math.ceil(this.scrollView.node.getHeight() / (this.itemHeight + this.spaceY)) * this.gridCol + this.gridCol * 1;
                this.halfScrollView = this.scrollView.node.getHeight() / 2 + this.itemHeight / 2 + this.spaceY;
                this.updateFun = this.updateGrid_V;
            } else if (this.gridDirection == GridDirection.Horizontal) {
                this.scrollView.horizontal = true;
                this.scrollView.vertical = false;
                //计算高间隔
                this.content.setHeight(this.content.parent.getHeight());
                //如果left和right间隔过大，导致放不下一个item，则left和right都设置为0，相当于不生效
                if (this.padding_top + this.padding_buttom + this.itemHeight + this.spaceY > this.content.getHeight()) {
                    this.padding_top = 0;
                    this.padding_buttom = 0;
                    console.error("padding_top或padding_buttom过大");
                }

                this.gridRow = Math.floor((this.content.getHeight() - this.padding_top - this.padding_buttom) / (this.itemHeight + this.spaceY));
                this.gridCol = Math.ceil(dataLen / this.gridRow);
                this.content.setWidth(this.gridCol * this.itemWidth + (this.gridCol - 1) * this.spaceX + this.padding_left + this.padding_right);
                this.spawnCount = Math.ceil(this.scrollView.node.getWidth() / (this.itemWidth + this.spaceX)) * this.gridRow + this.gridRow * 1;
                this.halfScrollView = this.scrollView.node.getWidth() / 2 + this.itemWidth / 2 + this.spaceX;
                this.updateFun = this.updateGrid_H;
            }
        }
    }

    /**
     * 创建列表 
     * @param startIndex 起始显示的数据索引 0表示第一项
     * @param offset     scrollView偏移量
     */
    private createList(startIndex: number, offset: Vec2) {
        //当需要显示的数据长度 > 虚拟列表长度， 删除最末尾几个数据时，列表需要重置位置到scrollView最底端
        if (this.itemDataList.length > this.spawnCount && (startIndex + this.spawnCount - 1) >= this.itemDataList.length) {
            // startIndex = this.itemDataList.length - this.spawnCount;
            offset = this.scrollView.getMaxScrollOffset();

            //当需要显示的数据长度 <= 虚拟列表长度， 隐藏多余的虚拟列表项 
        } else if (this.itemDataList.length <= this.spawnCount) {
            startIndex = 0;
        }

        for (let i = 0; i < this.spawnCount; i++) {
            let item: Node;
            //需要显示的数据索引在数据范围内，则item实例显示出来
            if (i + startIndex < this.itemDataList.length) {
                if (this.itemList[i] == null) {
                    item = this.getItem();
                    this.itemList.push(item);
                    item.parent = this.content;
                } else {
                    item = this.itemList[i];
                }
                //需要显示的数据索引超过了数据范围，则item实例隐藏起来
            } else {
                //item实例数量 > 需要显示的数据量
                if (this.itemList.length > (this.itemDataList.length - startIndex)) {
                    item = this.itemList[i];
                    item.active = false
                    // item = this.itemList.pop();
                    // item.removeFromParent();
                    // this.itemPool.push(item);
                }
                continue;
            }

            let itemRender: RecycleViewCell = item.getComponent(RecycleViewCell);
            itemRender.itemIndex = i + startIndex;
            itemRender.data = this.itemDataList[i + startIndex];
            itemRender.dataChanged();

            if (this.type == RecycleViewType.Vertical) {
                //因为content的锚点X是0，所以item的x值是content.with/2表示居中，锚点Y是1，所以item的y值从content顶部向下是0到负无穷。所以item.y= -item.getHeight()/2时，是在content的顶部。
                item.setPosition(this.content.getWidth() / 2, -item.getHeight() * (0.5 + i + startIndex) - this.spaceY * (i + startIndex) - this.padding_top);
            } else if (this.type == RecycleViewType.Horizontal) {
                item.setPosition(item.getWidth() * (0.5 + i + startIndex) + this.spaceX * (i + startIndex) + this.padding_left, -this.content.getHeight() / 2);
            } else if (this.type == RecycleViewType.Grid) {
                if (this.gridDirection == GridDirection.Vertical) {
                    var row = Math.floor((i + startIndex) / this.gridCol);
                    var col = (i + startIndex) % this.gridCol;
                    item.setPosition(item.getWidth() * (0.5 + col) + this.spaceX * col + this.padding_left, -item.getHeight() * (0.5 + row) - this.spaceY * row - this.padding_top);
                } else if (this.gridDirection == GridDirection.Horizontal) {
                    var row = (i + startIndex) % this.gridRow;
                    var col = Math.floor((i + startIndex) / this.gridRow);
                    item.setPosition(item.getWidth() * (0.5 + col) + this.spaceX * col + this.padding_left, -item.getHeight() * (0.5 + row) - this.spaceY * row - this.padding_top);
                }
            }
        }

        this.scrollView.scrollToOffset(offset);
    }

    /**获取一个列表项 */
    private getItem() {
        let item = instantiate(this.itemRender);
        if(this.onCellClickDelegate) {
            item.getComponent(RecycleViewCell).setCellClickDelegate(this.onCellClickDelegate);
        }
        return item;
    }



    /**垂直排列 */
    private updateV() {
        let items = this.itemList;
        let item;
        let bufferZone = this.halfScrollView;
        let isUp = this.scrollView.content.getY() > this.lastContentPosY;
        let offset = (this.itemHeight + this.spaceY) * items.length;
        for (let i = 0; i < items.length; i++) {
            item = items[i];
            let viewPos = this.getPositionInView(item);
            if (isUp) {
                //item上滑时，超出了scrollView上边界，将item移动到下方复用，item移动到下方的位置必须不超过content的下边界
                if (viewPos.y > bufferZone && item.getY() - offset - this.padding_buttom > -this.content.getHeight()) {
                    let itemRender: RecycleViewCell = item.getComponent(RecycleViewCell);
                    let itemIndex = itemRender.itemIndex + items.length;
                    itemRender.itemIndex = itemIndex;
                    itemRender.data = this.itemDataList[itemIndex];
                    itemRender.dataChanged();
                    item.setY(item.getY() - offset);
                }
            } else {
                //item下滑时，超出了scrollView下边界，将item移动到上方复用，item移动到上方的位置必须不超过content的上边界
                if (viewPos.y < -bufferZone && item.getY() + offset + this.padding_top < 0) {
                    let itemRender: RecycleViewCell = item.getComponent(RecycleViewCell);
                    let itemIndex = itemRender.itemIndex - items.length;
                    itemRender.itemIndex = itemIndex;
                    itemRender.data = this.itemDataList[itemIndex];
                    itemRender.dataChanged();
                    item.setY(item.getY() + offset);
                }
            }
        }
        this.lastContentPosY = this.scrollView.content.getY();
    }

    /**水平排列 */
    private udpateH() {
        let items = this.itemList;
        let item;
        let bufferZone = this.halfScrollView;
        let isRight = this.scrollView.content.getX() > this.lastContentPosX;
        let offset = (this.itemWidth + this.spaceX) * items.length;
        for (let i = 0; i < items.length; i++) {
            item = items[i];
            let viewPos = this.getPositionInView(item);
            if (isRight) {
                //item右滑时，超出了scrollView右边界，将item移动到左方复用，item移动到左方的位置必须不超过content的左边界
                if (viewPos.x > bufferZone && item.getX() - offset - this.padding_left > 0) {
                    let itemRender: RecycleViewCell = item.getComponent(RecycleViewCell);
                    let itemIndex = itemRender.itemIndex - items.length;
                    itemRender.itemIndex = itemIndex;
                    itemRender.data = this.itemDataList[itemIndex];
                    itemRender.dataChanged();
                    item.setX(item.getX() - offset);
                }
            } else {
                //item左滑时，超出了scrollView左边界，将item移动到右方复用，item移动到右方的位置必须不超过content的右边界
                if (viewPos.x < -bufferZone && item.getX() + offset + this.padding_right < this.content.getWidth()) {
                    let itemRender: RecycleViewCell = item.getComponent(RecycleViewCell);
                    let itemIndex = itemRender.itemIndex + items.length;
                    itemRender.itemIndex = itemIndex;
                    itemRender.data = this.itemDataList[itemIndex];
                    itemRender.dataChanged();
                    item.setX(item.getX() + offset);
                }
            }
        }
        this.lastContentPosX = this.scrollView.content.getX();
    }


    /**网格垂直排列 */
    private updateGrid_V() {
        let items = this.itemList;
        let item: Node;
        let bufferZone = this.halfScrollView;
        let isUp = this.scrollView.content.getY() > this.lastContentPosY;
        let offset = (this.itemHeight + this.spaceY) * (this.spawnCount / this.gridCol);
        for (let i = 0; i < items.length; i++) {
            item = items[i];
            let viewPos = this.getPositionInView(item);
            if (isUp) {
                //item上滑时，超出了scrollView上边界，将item移动到下方复用，item移动到下方的位置必须不超过content的下边界
                if (viewPos.y > bufferZone && item.getY() - offset - this.padding_buttom > -this.content.getHeight()) {
                    let itemRender: RecycleViewCell = item.getComponent(RecycleViewCell);
                    itemRender.node.active = false;
                    let itemIndex = itemRender.itemIndex + (this.spawnCount / this.gridCol) * this.gridCol;
                    if (this.itemDataList[itemIndex] != null) {
                        itemRender.node.active = true;
                        item.setY(item.getY() - offset);
                        itemRender.itemIndex = itemIndex;
                        itemRender.data = this.itemDataList[itemIndex];
                        itemRender.dataChanged();
                    } else {
                        item.setY(item.getY() - offset);
                        itemRender.itemIndex = itemIndex;
                    }
                }
            } else {//item下滑时，超出了scrollView下边界，将item移动到上方复用，item移动到上方的位置必须不超过content的上边界
                if (viewPos.y < -bufferZone && item.getY() + offset + this.padding_top < 0) {
                    let itemRender: RecycleViewCell = item.getComponent(RecycleViewCell);
                    itemRender.node.active = false;
                    let itemIndex = itemRender.itemIndex - (this.spawnCount / this.gridCol) * this.gridCol;
                    if (this.itemDataList[itemIndex] != null) {
                        itemRender.node.active = true;
                        item.setY(item.getY() + offset);
                        itemRender.itemIndex = itemIndex;
                        itemRender.data = this.itemDataList[itemIndex];
                        itemRender.dataChanged();
                    } else {
                        item.setY(item.getY() + offset);
                        itemRender.itemIndex = itemIndex;
                    }
                }
            }
        }
        this.lastContentPosY = this.scrollView.content.getY();
    }

    /**网格水平排列 */
    private updateGrid_H() {
        let items = this.itemList;
        let item;
        let bufferZone = this.halfScrollView;
        let isRight = this.scrollView.content.getX() > this.lastContentPosX;
        let offset = (this.itemWidth + this.spaceX) * (this.spawnCount / this.gridRow);
        for (let i = 0; i < items.length; i++) {
            item = items[i];
            let viewPos = this.getPositionInView(item);
            if (isRight) {
                //item右滑时，超出了scrollView右边界，将item移动到左方复用，item移动到左方的位置必须不超过content的左边界
                if (viewPos.x > bufferZone && item.getX() - offset - this.padding_left > 0) {
                    let itemRender: RecycleViewCell = item.getComponent(RecycleViewCell);
                    itemRender.node.active = false;
                    let itemIndex = itemRender.itemIndex - (this.spawnCount / this.gridRow) * this.gridRow;
                    if (this.itemDataList[itemIndex] != null) {
                        itemRender.node.active = true;
                        item.setX(item.getX() - offset);
                        itemRender.itemIndex = itemIndex;
                        itemRender.data = this.itemDataList[itemIndex];
                        itemRender.dataChanged();
                    } else {
                        item.setX(item.getX() - offset);
                        itemRender.itemIndex = itemIndex;
                    }
                }
            } else {
                //item左滑时，超出了scrollView左边界，将item移动到右方复用，item移动到右方的位置必须不超过content的右边界
                if (viewPos.x < -bufferZone && item.getX() + offset + this.padding_right < this.content.getWidth()) {
                    let itemRender: RecycleViewCell = item.getComponent(RecycleViewCell);
                    itemRender.node.active = false;
                    let itemIndex = itemRender.itemIndex + (this.spawnCount / this.gridRow) * this.gridRow;
                    if (this.itemDataList[itemIndex] != null) {
                        itemRender.node.active = true;
                        item.setX(item.getX() + offset);
                        itemRender.itemIndex = itemIndex;
                        itemRender.data = this.itemDataList[itemIndex];
                        itemRender.dataChanged();
                    } else {
                        item.setX(item.getX() + offset);
                        itemRender.itemIndex = itemIndex;
                    }
                }
            }
        }
        this.lastContentPosX = this.scrollView.content.getX();
    }

    /**获取item在scrollView的局部坐标 */
    private getPositionInView(item) {
        let worldPos = item.parent.getComponent(UITransform).convertToWorldSpaceAR(item.position);

        let viewPos = this.scrollView.node.getComponent(UITransform).convertToNodeSpaceAR(worldPos);
        return viewPos;
    }

    /**获取列表数据 */
    public getListData() {
        return this.itemDataList;
    }

    /**
     * 增加一项数据到列表的末尾
     * @param data 数据
     */
    public addItem(data: any) {
        this.itemDataList.push(data);
        this.updateContent();
    }

    /**
     * 增加一项数据到列表指定位置
     * @param index   位置，0表示第1项
     * @param data  数据
     */
    public addItemAt(index: number, data: any) {
        if (this.itemDataList[index] != null || this.itemDataList.length == index) {
            this.itemDataList.splice(index, 1, data);
            this.updateContent();
        }
    }

    /**
     * 删除一项数据
     * @param index 删除项的位置 ,0表示第1项
     */
    public deleteItem(index: number) {
        if (this.itemDataList[index] != null) {
            this.itemDataList.splice(index, 1);
            this.updateContent();
        }
    }

    /**
     * 改变一项数据
     * @param index   位置,0表示第1项
     * @param data  替换的数据
     */
    public changeItem(index: number, data: any) {
        if (this.itemDataList[index] != null) {
            this.itemDataList[index] = data;
            this.updateContent();
        }
    }

    /**获取第一个Item的位置 */
    private updateContent() {
        //显示列表实例为0个
        if (this.itemList.length == 0) {
            this.countListParam();
            this.createList(0, new Vec2(0, 0));
            //显示列表的实例不为0个，则需要重新排列item实例数组
        } else {
            if (this.type == RecycleViewType.Vertical) {
                this.itemList.sort((a: any, b: any) => {
                    return b.getY() - a.getY();
                });
            } else if (this.type == RecycleViewType.Horizontal) {
                this.itemList.sort((a: any, b: any) => {
                    return a.getX() - b.getX();
                });
            } else if (this.type == RecycleViewType.Grid) {
                if (this.gridDirection == GridDirection.Vertical) {
                    this.itemList.sort((a: any, b: any) => {
                        return a.getX() - b.getX();
                    });
                    this.itemList.sort((a: any, b: any) => {
                        return b.getY() - a.getY();
                    });
                } else if (this.gridDirection == GridDirection.Horizontal) {
                    this.itemList.sort((a: any, b: any) => {
                        return b.getY() - a.getY();
                    });
                    this.itemList.sort((a: any, b: any) => {
                        return a.getX() - b.getX();
                    });
                }
            }

            this.countListParam();

            //获取第一个item实例需要显示的数据索引
            var startIndex = this.itemList[0].getComponent(RecycleViewCell).itemIndex;

            if (this.type == RecycleViewType.Grid && this.gridDirection == GridDirection.Vertical) {
                startIndex += (startIndex + this.spawnCount) % this.gridCol;
            } else if (this.type == RecycleViewType.Grid && this.gridDirection == GridDirection.Horizontal) {
                startIndex += (startIndex + this.spawnCount) % this.gridRow;
            }

            //getScrollOffset()和scrollToOffset()的x值是相反的
            var offset: Vec2 = this.scrollView.getScrollOffset();
            offset.x = - offset.x;

            this.createList(startIndex, offset);
        }
    }

    /**
     * 
     */
    public scrollToPostion(index:number, offset:number, duration:number) {
        // this.scrollView.off
        if (this.type == RecycleViewType.Vertical) {
            this.scrollView.scrollToOffset(new Vec2(0, offset), duration);
        }else{
            this.scrollView.scrollToOffset(new Vec2(offset, 0), duration);
        }
    }

    /**销毁 */
    public onDestroy() {
        this.clean()
    }

    private clean() {
        if (isValid(this.scrollView,true)) {
            this.scrollView.scrollToTop(0.001)
        }
        
        //清理列表项
        let len = this.itemList.length;
        for (let i = 0; i < len; i++) {
            if (isValid(this.itemList[i], true)) {
                this.itemList[i].removeFromParent();
            }
        }
        this.itemList.length = 0;
        this.itemList = []

        //清理列表数据
        this.itemDataList.length = 0;
    }

    public setCellClickDelegate(delegate: Function) {
        this.onCellClickDelegate = delegate;
        if(this.itemList.length > 0) {
            this.itemList.forEach((item)=>{
                item.getComponent(RecycleViewCell).setCellClickDelegate(this.onCellClickDelegate);
            })
        }
     }
     public getShowItems():Array<Node> {
        return this.itemList
    }
}

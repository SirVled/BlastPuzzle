import { _decorator, Component, Node } from 'cc';

const { ccclass } = _decorator;

@ccclass('TileView')
export class TileView extends Component {

    public row = 0;
    public col = 0;

    public onPressed?: (row: number, col: number) => void;

    onLoad() {
        this.node.on(Node.EventType.TOUCH_END, this.click, this);
        this.node.on(Node.EventType.MOUSE_UP, this.click, this);
    }

    private click() {
        this.onPressed?.(this.row, this.col);
    }
}
import {
    _decorator,
    Component,
    Node
} from 'cc';

const { ccclass } =
    _decorator;

@ccclass('TileView')
export class TileView
extends Component {

    public row = 0;
    public col = 0;

    public onPressed?:
        (
            row: number,
            col: number
        ) => void;

    onLoad(): void {

        this.node.on(
            Node.EventType.TOUCH_END,
            this.click,
            this
        );
    }

    onDestroy(): void {

        this.node.off(
            Node.EventType.TOUCH_END,
            this.click,
            this
        );
    }

    private click(): void {

        this.onPressed?.(
            this.row,
            this.col
        );
    }
}
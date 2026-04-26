import {
    _decorator,
    Component,
    Prefab,
    instantiate,
    Vec3,
    Sprite,
    Color,
    Node,
    tween
} from 'cc';

import { GameEngine } from '../../core/engine/GameEngine';
import { TileColor } from '../../core/models/Tile';
import { TileView } from './TileView';

const { ccclass, property } = _decorator;

@ccclass('BoardView')
export class BoardView extends Component {

    @property(Prefab)
    tilePrefab: Prefab = null!;

    private size = 68;

    private engine = new GameEngine();

    private nodes = new Map<number, Node>();

    start() {
        this.renderBoard(true);
    }

    private renderBoard(first = false) {
        const used = new Set<number>();
        const board = this.engine.board;

        for (let row = 0; row < board.rows; row++) {
            for (let col = 0; col < board.cols; col++) {

                const tile = board.cells[row][col];

                if (!tile) continue;

                used.add(tile.id);

                let node = this.nodes.get(tile.id);

                const target = new Vec3(
                    col * this.size,
                    -row * this.size,
                    0
                );

                if (!node) {

                    node = instantiate(this.tilePrefab);
                    this.node.addChild(node);

                    this.nodes.set(tile.id, node);

                    if (first) {
                        node.setPosition(target);
                    } else {
                        node.setPosition(
                            new Vec3(
                                col * this.size,
                                this.size * 3,
                                0
                            )
                        );
                    }
                }

                tween(node).stop();

                tween(node)
                    .to(0.2, {
                        position: target
                    })
                    .start();

                const sprite =
                    node.getComponent(Sprite)!;

                sprite.color =
                    this.mapColor(tile.color);

                const tileView =
                    node.getComponent(TileView)!;

                tileView.row = row;
                tileView.col = col;
                tileView.onPressed =
                    this.onTileClick.bind(this);
            }
        }

        for (const [id, node] of this.nodes) {

            if (!used.has(id)) {
                node.destroy();
                this.nodes.delete(id);
            }
        }
    }

    private onTileClick(
        row: number,
        col: number
    ) {
        this.engine.click(row, col);
        this.renderBoard();
    }

    private mapColor(
        color: TileColor
    ): Color {

        switch (color) {

            case TileColor.Red:
                return Color.RED;

            case TileColor.Blue:
                return Color.BLUE;

            case TileColor.Green:
                return Color.GREEN;

            case TileColor.Yellow:
                return Color.YELLOW;
            
            default:
                return Color.MAGENTA;
        }
    }
}
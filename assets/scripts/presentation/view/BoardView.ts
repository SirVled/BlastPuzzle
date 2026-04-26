import {
    _decorator,
    Component,
    Prefab,
    Sprite,
    SpriteFrame,
    instantiate,
    Node,
    Vec3,
    tween,
    UITransform
} from 'cc';

import { GameEngine } from '../../core/engine/GameEngine';
import { TileView } from './TileView';
import { TileSkinResolver } from '../TileSkinResolver';
import { SkinConfig } from '../config/SkinConfig';

import { BoardLayoutService } from '../layout/BoardLayoutService';

const { ccclass, property } = _decorator;

@ccclass('BoardView')
export class BoardView extends Component {

    @property(Prefab)
    public tilePrefab: Prefab = null!;

    @property([SpriteFrame])
    public colorFrames: SpriteFrame[] = [];

    @property(SpriteFrame)
    public bombFrame: SpriteFrame = null!;

    @property(SpriteFrame)
    public rocketRowFrame: SpriteFrame = null!;

    @property(SpriteFrame)
    public rocketColFrame: SpriteFrame = null!;

    private engine = new GameEngine();

    private skinResolver!: TileSkinResolver;

    private layoutService =
        new BoardLayoutService();

    private nodes =
        new Map<number, Node>();

    private tileWidth = 0;
    private tileHeight = 0;

    private startX = 0;
    private startY = 0;

    start(): void {

        const config: SkinConfig = {
            colors: this.colorFrames,
            bomb: this.bombFrame,
            rocketRow: this.rocketRowFrame,
            rocketCol: this.rocketColFrame
        };

        this.skinResolver =
            new TileSkinResolver(config);

        this.initializeLayout();

        this.renderBoard();
    }

    private initializeLayout(): void {

        const ui =
            this.node.getComponent(
                UITransform
            )!;

        const board =
            this.engine.board;

        const layout =
            this.layoutService.build(
                ui.width,
                ui.height,
                board.rows,
                board.cols
            );

        this.tileWidth =
            layout.tileWidth;

        this.tileHeight =
            layout.tileHeight;

        this.startX =
            layout.startX;

        this.startY =
            layout.startY;
    }

    private renderBoard(): void {

        const board =
            this.engine.board;

        const used =
            new Set<number>();

        for (
            let row = 0;
            row < board.rows;
            row++
        ) {
            for (
                let col = 0;
                col < board.cols;
                col++
            ) {

                const tile =
                    board.cells[row][col];

                if (!tile) {
                    continue;
                }

                used.add(tile.id);

                let node =
                    this.nodes.get(tile.id);

                const target =
                    new Vec3(
                        this.startX +
                        col *
                        this.tileWidth,

                        this.startY -
                        row *
                        this.tileHeight,

                        0
                    );

                if (!node) {

                    node =
                        instantiate(
                            this.tilePrefab
                        );

                    this.node.addChild(node);

                    this.nodes.set(
                        tile.id,
                        node
                    );

                    node.setPosition(
                        new Vec3(
                            target.x,
                            this.startY +
                            this.tileHeight *
                            2,
                            0
                        )
                    );

                    const tileView =
                        node.getComponent(
                            TileView
                        )!;

                    tileView.onPressed =
                        this.onTilePressed
                            .bind(this);
                }

                tween(node).stop();

                tween(node)
                    .to(
                        0.18,
                        {
                            position:
                                target
                        }
                    )
                    .start();

                const sprite =
                    node.getComponent(
                        Sprite
                    )!;

                sprite.spriteFrame =
                    this.skinResolver
                        .resolve(tile);

                const nodeUi =
                    node.getComponent(
                        UITransform
                    )!;

                nodeUi.setContentSize(
                    this.tileWidth,
                    this.tileHeight
                );

                const tileView =
                    node.getComponent(
                        TileView
                    )!;

                tileView.row = row;
                tileView.col = col;
            }
        }

        for (
            const [id, node]
            of this.nodes
        ) {
            if (!used.has(id)) {

                node.destroy();

                this.nodes.delete(id);
            }
        }
    }

    private onTilePressed(
        row: number,
        col: number
    ): void {

        this.engine.click(
            row,
            col
        );

        this.renderBoard();
    }
}
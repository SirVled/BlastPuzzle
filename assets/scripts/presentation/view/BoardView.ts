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

    private isBusy = false;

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
                            this.tileHeight * 3,
                            0
                        )
                    );

                    node.setScale(
                        new Vec3(
                            0,
                            0,
                            1
                        )
                    );

                    tween(node)
                        .to(
                            0.18,
                            {
                                scale:
                                    new Vec3(
                                        1,
                                        1,
                                        1
                                    )
                            }
                        )
                        .start();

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
                        0.16,
                        {
                            position:
                                target
                        }
                    )
                    .to(
                        0.06,
                        {
                            position:
                                new Vec3(
                                    target.x,
                                    target.y + 6,
                                    0
                                )
                        }
                    )
                    .to(
                        0.05,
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

                this.destroyAnimated(
                    id,
                    node
                );
            }
        }
    }

    private destroyAnimated(
        id: number,
        node: Node
    ): void {

        tween(node)
            .to(
                0.15,
                {
                    scale:
                        new Vec3(
                            0,
                            0,
                            1
                        )
                }
            )
            .call(() => {

                node.destroy();

                this.nodes.delete(id);

            })
            .start();
    }

    private playBoardShake(): void {

        const start =
            this.node.position.clone();

        tween(this.node)
            .to(
                0.03,
                {
                    position:
                        new Vec3(
                            start.x - 8,
                            start.y,
                            0
                        )
                }
            )
            .to(
                0.03,
                {
                    position:
                        new Vec3(
                            start.x + 8,
                            start.y,
                            0
                        )
                }
            )
            .to(
                0.03,
                {
                    position: start
                }
            )
            .start();
    }

    private playBombAnimation(
        node: Node,
        done: () => void
    ): void {

        tween(node)
            .to(
                0.12,
                {
                    scale:
                        new Vec3(
                            1.25,
                            1.25,
                            1
                        )
                }
            )
            .to(
                0.08,
                {
                    scale:
                        new Vec3(
                            0,
                            0,
                            1
                        )
                }
            )
            .call(done)
            .start();

        this.playBoardShake();
    }

    private playRocketHitFlash(
        row: number,
        col: number
    ): void {

        const tile =
            this.engine.board.cells[row][col];

        if (!tile) {
            return;
        }

        const node =
            this.nodes.get(tile.id);

        if (!node) {
            return;
        }

        tween(node)
            .to(
                0.05,
                {
                    scale:
                        new Vec3(
                            1.2,
                            1.2,
                            1
                        )
                }
            )
            .to(
                0.05,
                {
                    scale:
                        new Vec3(
                            1,
                            1,
                            1
                        )
                }
            )
            .start();
    }

    private playRocketRowAnimation(
        row: number,
        done: () => void
    ): void {

        const rocket =
            instantiate(
                this.tilePrefab
            );

        this.node.addChild(
            rocket
        );

        const sprite =
            rocket.getComponent(
                Sprite
            )!;

        sprite.spriteFrame =
            this.rocketRowFrame;

        const y =
            this.startY -
            row *
            this.tileHeight;

        const startX =
            this.startX -
            this.tileWidth * 2;

        const endX =
            this.startX +
            this.tileWidth *
            this.engine.board.cols +
            this.tileWidth * 2;

        rocket.setPosition(
            new Vec3(
                startX,
                y,
                0
            )
        );

        const ui =
            rocket.getComponent(
                UITransform
            )!;

        ui.setContentSize(
            this.tileWidth,
            this.tileHeight
        );

        let passedCol = -1;

        this.playBoardShake();

        tween(rocket)
            .to(
                0.32,
                {
                    position:
                        new Vec3(
                            endX,
                            y,
                            0
                        )
                },
                {
                    onUpdate: () => {

                        const x =
                            rocket.position.x;

                        const col =
                            Math.floor(
                                (x - this.startX) /
                                this.tileWidth
                            );

                        if (
                            col !== passedCol &&
                            col >= 0 &&
                            col <
                            this.engine.board.cols
                        ) {

                            passedCol = col;

                            this.playRocketHitFlash(
                                row,
                                col
                            );
                        }
                    }
                }
            )
            .call(() => {

                rocket.destroy();

                done();
            })
            .start();
    }

    private onTilePressed(
        row: number,
        col: number
    ): void {

        if (this.isBusy) {
            return;
        }

        const tile =
            this.engine.board
                .cells[row][col];

        if (!tile) {
            return;
        }

        const node =
            this.nodes.get(
                tile.id
            );

        if (
            tile.kind === 'bomb' &&
            node
        ) {

            this.isBusy = true;

            this.playBombAnimation(
                node,
                () => {

                    this.engine.click(
                        row,
                        col
                    );

                    this.renderBoard();

                    this.isBusy = false;
                }
            );

            return;
        }

        if (
            tile.kind === 'rocketRow'
        ) {

            if (node) {
                node.destroy();

                this.nodes.delete(
                    tile.id
                );
            }

            this.isBusy = true;

            this.playRocketRowAnimation(
                row,
                () => {

                    this.engine.click(
                        row,
                        col
                    );

                    this.renderBoard();

                    this.isBusy = false;
                }
            );

            return;
        }

        this.engine.click(
            row,
            col
        );

        this.renderBoard();
    }
}
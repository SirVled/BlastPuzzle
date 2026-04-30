import {
    Node,
    Sprite,
    SpriteFrame,
    UITransform,
    Vec3,
    instantiate,
    Prefab,
    tween
} from 'cc';

import { GameEngine } from '../../core/engine/GameEngine';
import { TileView } from './TileView';
import { BoardLayoutService } from '../layout/BoardLayoutService';
import { TileSkinResolver } from '../TileSkinResolver';

import { BombAnimator } from './animations/BombAnimator';
import { RocketRowAnimator } from './animations/RocketRowAnimator';
import { TileDestroyAnimator } from './animations/TileDestroyAnimator';
import { BoardShakeAnimator } from './animations/BoardShakeAnimator';

export class BoardRenderer {

    private layout =
        new BoardLayoutService();

    private resolver: TileSkinResolver;

    private bombAnimator =
        new BombAnimator();

    private rocketAnimator =
        new RocketRowAnimator();

    private destroyAnimator =
        new TileDestroyAnimator();

    private shakeAnimator =
        new BoardShakeAnimator();

    private nodes =
        new Map<number, Node>();

    private clickHandler?:
        (row: number, col: number) => void;

    private rocketFrame: SpriteFrame;

    private tileWidth = 64;
    private tileHeight = 64;

    private startX = 0;
    private startY = 0;

    constructor(
        private root: Node,
        private tilePrefab: Prefab,
        colors: SpriteFrame[],
        bomb: SpriteFrame,
        rocketRow: SpriteFrame,
        private engine: GameEngine
    ) {

        this.rocketFrame =
            rocketRow;

        this.resolver =
            new TileSkinResolver({
                colors,
                bomb,
                rocketRow
            });
    }

    public setEngine(engine: GameEngine) {
        this.engine = engine;
    }

    public setClickHandler(
        handler:
        (row: number, col: number) => void
    ): void {

        this.clickHandler =
            handler;
    }

    public render(): void {

        this.updateLayout();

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
                        this.createTile(
                            tile.id,
                            target
                        );
                }

                this.updateTile(
                    node,
                    tile,
                    row,
                    col,
                    target
                );
            }
        }

        this.removeUnused(
            used
        );
    }

    public playBomb(
        tileId: number,
        done: () => void
    ): void {

        const node =
            this.nodes.get(tileId);

        if (!node) {
            done();
            return;
        }

        this.shakeAnimator.play(
            this.root
        );

        this.bombAnimator.play(
            node,
            done
        );
    }

    public playBombAsync(
        tileId: number
    ): Promise<void> {

        return new Promise(
            resolve => {

                this.playBomb(
                    tileId,
                    resolve
                );
            }
        );
    }

    public playRocket(
        row: number,
        done: () => void
    ): void {

        this.shakeAnimator.play(
            this.root
        );

        const rocket =
            instantiate(
                this.tilePrefab
            );

        this.root.addChild(
            rocket
        );

        const sprite =
            rocket.getComponent(
                Sprite
            )!;

        sprite.spriteFrame =
            this.rocketFrame;

        const ui =
            rocket.getComponent(
                UITransform
            )!;

        ui.setContentSize(
            this.tileWidth,
            this.tileHeight
        );

        const y =
            this.startY -
            row *
            this.tileHeight;

        const endX =
            this.startX +
            this.tileWidth *
            this.engine.board.cols

        this.rocketAnimator.play(
            rocket,
            row,
            this.startX,
            endX,
            y,
            this.engine.board.cols,
            this.startX,
            this.tileWidth,

            (
                hitRow,
                hitCol
            ) => {

                const tile =
                    this.engine.board
                        .cells[hitRow][hitCol];

                if (!tile) {
                    return null;
                }

                return this.nodes.get(
                    tile.id
                ) ?? null;
            },

            () => {

                rocket.destroy();

                done();
            }
        );
    }

    public playRocketAsync(
        row: number
    ): Promise<void> {

        return new Promise(
            resolve => {

                this.playRocket(
                    row,
                    resolve
                );
            }
        );
    }

    private updateLayout(): void {

        const ui =
            this.root.getComponent(
                UITransform
            )!;

        const board =
            this.engine.board;

        const result =
            this.layout.build(
                ui.width,
                ui.height,
                board.rows,
                board.cols
            );

        this.tileWidth =
            result.tileWidth;

        this.tileHeight =
            result.tileHeight;

        this.startX =
            result.startX;

        this.startY =
            result.startY;
    }

    private createTile(
        id: number,
        target: Vec3
    ): Node {

        const node =
            instantiate(
                this.tilePrefab
            );

        this.root.addChild(
            node
        );

        this.nodes.set(
            id,
            node
        );

        node.setPosition(
            new Vec3(
                target.x,
                target.y +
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

        return node;
    }

    private updateTile(
        node: Node,
        tile: any,
        row: number,
        col: number,
        target: Vec3
    ): void {

        tween(node).stop();

        tween(node)
            .to(
                0.16,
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
            this.resolver.resolve(
                tile
            );

        const ui =
            node.getComponent(
                UITransform
            )!;

        ui.setContentSize(
            this.tileWidth,
            this.tileHeight
        );

        const tileView =
            node.getComponent(
                TileView
            )!;

        tileView.row = row;
        tileView.col = col;

        tileView.onPressed =
            this.clickHandler;
    }

    private removeUnused(
        used: Set<number>
    ): void {

        for (
            const [id, node]
            of this.nodes
        ) {

            if (
                used.has(id)
            ) {
                continue;
            }

            this.destroyAnimator.play(
                node,
                () => {

                    node.destroy();

                    this.nodes.delete(
                        id
                    );
                }
            );
        }
    }
}
import { GameEngine } from '../../core/engine/GameEngine';
import { BoardRenderer } from './BoardRenderer';

export class BoardInputHandler {

    private isBusy = false;

    private isBlockTile = false;

    constructor(
        private engine: GameEngine,
        private renderer: BoardRenderer,
        private handleScoreHud: () => void,
        private handleGameState: () => boolean
    ) {}

    public setBlocked(isBlock: boolean) {
        this.isBlockTile = isBlock;
    }

    public setEngine(engine: GameEngine) {
        this.engine = engine;
    }

    public async onTilePressed(
        row: number,
        col: number
    ): Promise<void> {

        if(this.isBlockTile) {return;}

        if (this.isBusy) {
            return;
        }

        this.isBusy = true;

        const tile =
            this.engine.board.cells[row][col];

        if (!tile) {
            this.isBusy = false;
            return;
        }

        switch (tile.kind) {
            case 'normal':
                break;

            case 'bomb':
            case 'rocketRow':
                this.engine.click(
                    row,
                    col
                );
                await this.processQueue();
                this.isBusy = false;
                return;

            default:
                const check: never = tile.kind;
                return check;
        }

        this.engine.click(
            row,
            col
        );

        this.renderer.render();

        await this.processQueue();

        this.isBusy = false;
    }

    private async processQueue(): Promise<void> {

        while (true) {

            const id =
                this.engine.dequeueSpecial();

            if (id === null) {
                break;
            }

            const pos =
                this.engine.findTileById(id);

            if (!pos) {
                continue;
            }

            const tile =
                this.engine.board.cells[
                    pos.row
                ][
                    pos.col
                ];

            if (!tile) {
                continue;
            }

            switch (tile.kind) {
                case 'normal':
                    break;

                case 'bomb':
                     await this.renderer
                        .playBombAsync(
                            tile.id
                        );
                    break;
                case 'rocketRow':
                    await this.renderer
                        .playRocketAsync(
                            pos.row
                        );
                    break;

                default:
                    const check: never = tile.kind;
                    return check;
            }

            this.engine.resolveSpecial(
                pos.row,
                pos.col
            );

            this.engine.applyGravity();

            this.engine.spawnNewTiles();

            this.renderer.render();
            
            this.handleScoreHud();
        }
            this.isBlockTile = this.handleGameState();
    }
}
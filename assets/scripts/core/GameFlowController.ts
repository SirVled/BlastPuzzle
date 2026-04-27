import { GameEngine } from '../core/engine/GameEngine';
import { BoardRenderer } from '../presentation/ui/BoardRenderer';

export class GameFlowController {

    constructor(
        private engine: GameEngine,
        private renderer: BoardRenderer
    ) {}

    public async processQueue(): Promise<void> {

        while (true) {

            const id =
                this.engine
                    .dequeueSpecial();

            if (id === null) {
                break;
            }

            const pos =
                this.engine
                    .findTileById(id);

            if (!pos) {
                continue;
            }

            const tile =
                this.engine.board
                    .cells[pos.row][pos.col];

            if (!tile) {
                continue;
            }

            if (
                tile.kind === 'bomb'
            ) {

                await this.renderer
                    .playBombAsync(
                        tile.id
                    );
            }

            if (
                tile.kind ===
                'rocketRow'
            ) {

                await this.renderer
                    .playRocketAsync(
                        pos.row
                    );
            }

            this.engine
                .resolveSpecial(
                    pos.row,
                    pos.col
                );

            this.engine
                .applyGravity();

            this.engine
                .spawnNewTiles();

            this.renderer.render();
        }
    }
}
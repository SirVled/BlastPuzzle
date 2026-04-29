import { ITileAction } from './ITileAction';
import { GameEngine } from '../engine/GameEngine';

export class BombAction
implements ITileAction {

    execute(
        engine: GameEngine,
        row: number,
        col: number
    ): void {

        const radius = 1;

        engine.board.cells[row][col] =
            null;

        for (
            let r = row - radius;
            r <= row + radius;
            r++
        ) {
            for (
                let c = col - radius;
                c <= col + radius;
                c++
            ) {

                if (
                    r < 0 ||
                    c < 0 ||
                    r >= engine.board.rows ||
                    c >= engine.board.cols
                ) {
                    continue;
                }

                const tile =
                    engine.board.cells[r][c];

                if (!tile) {
                    continue;
                }

                if (
                    tile.kind === 'normal'
                ) {
                    engine.board.cells[r][c] =
                        null;
                    continue;
                }

                engine.enqueueSpecial(
                    tile.id
                );
            }
        }
    }

    checkScore
    (
        engine: GameEngine, 
        row: number, 
        col: number
    ): number {
        const radius = 1;

        let points = 0;
        for (
            let r = row - radius;
            r <= row + radius;
            r++
        ) {
            for (
                let c = col - radius;
                c <= col + radius;
                c++
            ) {

                if (
                    r < 0 ||
                    c < 0 ||
                    r >= engine.board.rows ||
                    c >= engine.board.cols
                ) {
                    continue;
                }

                const tile =
                    engine.board.cells[r][c];

                if (!tile) {
                    continue;
                }

                if (
                    tile.kind === 'normal'
                ) {
                    points++;
                    continue;
                }
            }
        }
        return points;
    }
}

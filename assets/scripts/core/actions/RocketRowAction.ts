import { ITileAction } from './ITileAction';
import { GameEngine } from '../engine/GameEngine';

export class RocketRowAction
implements ITileAction {

    execute(
        engine: GameEngine,
        row: number,
        col: number
    ): void {

        engine.board.cells[row][col] =
            null;
        for (
            let c = 0;
            c < engine.board.cols;
            c++
        ) {

            const tile =
                engine.board.cells[row][c];

            if (!tile) {
                continue;
            }

            if (
                tile.kind === 'normal'
            ) {
                engine.board.cells[row][c] =
                    null;
                continue;
            }

            engine.enqueueSpecial(
                tile.id
            );
        }
    }

    checkScore
    (
        engine: GameEngine, 
        row: number, 
        col: number
    ): number {

        let points = 0;
         for (
            let c = 0;
            c < engine.board.cols;
            c++
        ) {

            const tile =
                engine.board.cells[row][c];

            if (!tile) {
                continue;
            }

            if (
                tile.kind === 'normal'
            ) {
                points ++
                continue;
            }
        }

        return points;
    }
}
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

                engine.board.cells[r][c] =
                    null;
            }
        }
    }
}
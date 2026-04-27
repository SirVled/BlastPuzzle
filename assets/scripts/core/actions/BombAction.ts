import { ITileAction } from './ITileAction';
import { GameEngine } from '../engine/GameEngine';
import { SpecialTileActivator } from '../actions/SpecialTileActivator';

export class BombAction
implements ITileAction {

    private activator =
        new SpecialTileActivator();

    execute(
        engine: GameEngine,
        row: number,
        col: number
    ): void {

        const radius = 1;

        const targets:
        { row: number; col: number }[] = [];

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

                targets.push({
                    row: r,
                    col: c
                });
            }
        }

        for (const t of targets) {

            this.activator.activate(
                engine,
                t.row,
                t.col
            );
        }
    }
}
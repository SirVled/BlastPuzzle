import { ITileAction } from './ITileAction';
import { GameEngine } from '../engine/GameEngine';
import { SpecialTileActivator } from '../actions/SpecialTileActivator';

export class RocketRowAction
implements ITileAction {

    private activator =
        new SpecialTileActivator();

    execute(
        engine: GameEngine,
        row: number,
        col: number
    ): void {

        const targets:
        { row:number; col:number }[] = [];

        for (
            let c = 0;
            c < engine.board.cols;
            c++
        ) {

            if (row > 0) {
                targets.push({
                    row: row - 1,
                    col: c
                });
            }

            targets.push({
                row,
                col: c
            });

            if (
                row <
                engine.board.rows - 1
            ) {
                targets.push({
                    row: row + 1,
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
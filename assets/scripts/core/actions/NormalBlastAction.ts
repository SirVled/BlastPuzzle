import { ITileAction } from './ITileAction';
import { GameEngine } from '../engine/GameEngine';
import { SpecialTileFactory } from '../actions/SpecialTileFactory';

export class NormalBlastAction
implements ITileAction {

    private factory =
        new SpecialTileFactory();

    execute(
        engine: GameEngine,
        row: number,
        col: number
    ): void {

        const tile =
            engine.board.cells[row][col];

        if (!tile) return;

        const group =
            engine.findGroup(
                row,
                col,
                tile.color
            );

        if (group.length < 2) return;

        //Create new tites or special (bomb, racket) or normal
        const reward =
            this.factory.create(
                group.length,
                row,
                col,
                engine.getNextId()
            );

        for (const item of group) {
            engine.board.cells[
                item.row
            ][
                item.col
            ] = null;
        }

        if (reward) {
            engine.board.cells[row][col] =
                reward;
        }
    }

    checkScore
    (
        engine: GameEngine, 
        row: number, 
        col: number
    ): number {
         const tile =
            engine.board.cells[row][col];

        if (!tile) return 0;

         const group =
            engine.findGroup(
                row,
                col,
                tile.color
            );

        if (group.length < 2) return 0;

        return group.length;
    }
}
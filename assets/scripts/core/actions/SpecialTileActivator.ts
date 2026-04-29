import { GameEngine } from '../engine/GameEngine';
import { TileActionFactory } from '../actions/TileActionFactory';
import { ITileAction } from '../actions/ITileAction';

export class SpecialTileActivator {

    private factory =
        new TileActionFactory();

    public activate(
        engine: GameEngine,
        row: number,
        col: number
    ): void {

        const tile =
            engine.board.cells[row][col];

        if (!tile) {
            return;
        }

        if (tile.kind === 'normal') {
            engine.board.cells[row][col] =
                null;
            return;
        }

        engine.board.cells[row][col] =
            null;

        const action =
            this.factory.create(tile);

        /*
        action.execute(
            engine,
            row,
            col
        );
        */
    }
}
import { ITileAction } from './ITileAction';
import { GameEngine } from '../engine/GameEngine';
import { Tile } from '../models/Tile';

export class RocketRowAction
implements ITileAction {

    execute(
        engine: GameEngine,
        row: number,
        col: number
    ): void {
        
        for (
            let c = 0;
            c < engine.board.cols;
            c++
        ) {
            if(row > 0) {
                engine.board.cells[row-1][c] =
                    this.hasRemoveTile(engine.board.cells[row-1][c]) ?
                    null :
                    engine.board.cells[row-1][c];
            }
            
              engine.board.cells[row][c] =
                    this.hasRemoveTile(engine.board.cells[row][c]) ?
                    null :
                    engine.board.cells[row][c];
                
            if(row < engine.board.rows-1) {
                   engine.board.cells[row+1][c] =
                    this.hasRemoveTile(engine.board.cells[row+1][c]) ?
                    null :
                    engine.board.cells[row+1][c];
            }
        }
         engine.board.cells[row][col] = null;
    }

    private hasRemoveTile(tile: Tile): boolean {
        if(tile.kind === 'normal') {
            return true;
        }
        return false;
    }
}
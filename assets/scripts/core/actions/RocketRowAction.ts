import { ITileAction } from './ITileAction';
import { GameEngine } from '../engine/GameEngine';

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
                    null;
            }
            
            engine.board.cells[row][c] =
                null;
                
            if(row < engine.board.rows-1) {
                engine.board.cells[row+1][c] =
                    null;
            }
        }
    }
}
import { GameEngine } from '../engine/GameEngine';

export interface ITileAction {

    execute(
        engine: GameEngine,
        row: number,
        col: number
    ): void;

    checkScore (
        engine: GameEngine,
        row: number,
        col: number
    ) : number;
}
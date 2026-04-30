import { GameConfig } from './GameConfig';

export class GameState {

    public readonly config: GameConfig;

    public movesLeft: number;
    public score: number;

    constructor(config: GameConfig) {
        this.config = config;

        this.movesLeft = config.startMoves;
        this.score = 0;
    }

    public addScore(groupSize: number): void {
        this.score += groupSize;
    }

    public useMove(): void {
        if (this.movesLeft > 0) {
            this.movesLeft--;
        }
    }

    public isWin(): boolean {
        return this.score >= this.config.targetScore;
    }

    public isLose(): boolean {
        return this.movesLeft <= 0;
    }

    public reset(): void {
        this.movesLeft = this.config.startMoves;
        this.score = 0;
    }
}


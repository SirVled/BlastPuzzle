import { GameEngine } from '../engine/GameEngine';
import { Tile } from '../models/Tile';
import { ShuffleResult } from '../models/ShuffleResult';

export class BoardShuffleService {

    private shuffleCount = 0;
    private readonly maxShuffle = 3;

    constructor(
        private engine: GameEngine
    ) {}

    public check(): ShuffleResult {

        if (this.hasMoves()) {
            return ShuffleResult.OK;
        }

        if (this.shuffleCount >= this.maxShuffle) {
            return ShuffleResult.NO_MOVES;
        }

        this.shuffle();
        this.shuffleCount++;

        return ShuffleResult.SHUFFLED;
    }

    public reset(): void {
        this.shuffleCount = 0;
    }

    private hasMoves(): boolean {

        const board = this.engine.board;

        for (let row = 0; row < board.rows; row++) {
            for (let col = 0; col < board.cols; col++) {

                const tile = board.cells[row][col];
                if (!tile) continue;

                const group =
                    this.engine.findGroup(
                        row,
                        col,
                        tile.color
                    );

                if (group.length >= 2) {
                    return true;
                }
            }
        }

        return false;
    }

    private shuffle(): void {

        const board = this.engine.board;

        const tiles: Tile[] = [];

        // собрать
        for (let row = 0; row < board.rows; row++) {
            for (let col = 0; col < board.cols; col++) {

                const tile = board.cells[row][col];
                if (tile) tiles.push(tile);
            }
        }

        // Fisher-Yates
        for (let i = tiles.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [tiles[i], tiles[j]] = [tiles[j], tiles[i]];
        }

        // вернуть
        let index = 0;

        for (let row = 0; row < board.rows; row++) {
            for (let col = 0; col < board.cols; col++) {

                const tile = tiles[index++];

                tile.row = row;
                tile.col = col;

                board.cells[row][col] = tile;
            }
        }
    }
}
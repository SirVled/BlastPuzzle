import { Board } from '../models/Board';
import { Tile, TileColor } from '../models/Tile';

export class GameEngine {

    public board: Board;

    private nextId = 1;
    constructor(rows = 8, cols = 8) {
        this.board = new Board(rows, cols);
        this.generate();
    }

    private generate() {

        for (let row = 0; row < this.board.rows; row++) {
            for (let col = 0; col < this.board.cols; col++) {

                this.board.cells[row][col] = {
                    id: this.nextId++,
                    row,
                    col,
                    color: this.randomColor()
                };
            }
        }
    }

    public click(row: number, col: number) {
        const tile = this.board.cells[row][col];

        if (!tile) return;

        const group = this.findGroup(
            row,
            col,
            tile.color
        );

        if (group.length < 2) return;

        for (const t of group) {
            this.board.cells[t.row][t.col] = null;
        }

        this.applyGravity();
        this.spawnNewTiles();
    }

    private findGroup(
        startRow: number,
        startCol: number,
        color: TileColor
    ): Tile[] {

        const result: Tile[] = [];
        const visited = new Set<string>();

        const dfs = (row: number, col: number) => {

            if (
                row < 0 ||
                col < 0 ||
                row >= this.board.rows ||
                col >= this.board.cols
            ) {
                return;
            }

            const key = `${row}_${col}`;

            if (visited.has(key)) return;

            visited.add(key);

            const tile =
                this.board.cells[row][col];

            if (!tile) return;

            if (tile.color !== color) return;

            result.push(tile);

            dfs(row + 1, col);
            dfs(row - 1, col);
            dfs(row, col + 1);
            dfs(row, col - 1);
        };

        dfs(startRow, startCol);

        return result;
    }

    private applyGravity() {

        for (let col = 0; col < this.board.cols; col++) {

            const stack: Tile[] = [];

            for (
                let row = this.board.rows - 1;
                row >= 0;
                row--
            ) {
                const tile =
                    this.board.cells[row][col];

                if (tile) {
                    stack.push(tile);
                }
            }

            for (
                let row = this.board.rows - 1;
                row >= 0;
                row--
            ) {
                const tile =
                    stack.shift() ?? null;

                this.board.cells[row][col] =
                    tile;

                if (tile) {
                    tile.row = row;
                    tile.col = col;
                }
            }
        }
    }

    private spawnNewTiles() {

        for (let row = 0; row < this.board.rows; row++) {
            for (let col = 0; col < this.board.cols; col++) {

                if (
                    this.board.cells[row][col]
                ) {
                    continue;
                }

                this.board.cells[row][col] = {
                    id: this.nextId++,
                    row,
                    col,
                    color: this.randomColor()
                };
            }
        }
    }

    private randomColor(): TileColor {
        return Math.floor(Math.random() * 5) as TileColor;
    }
}
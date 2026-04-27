import { Board } from '../models/Board';
import { Tile, TileColor } from '../models/Tile';
import { TileActionFactory } from '../actions/TileActionFactory';


export class GameEngine {

    public board: Board;
    private actionFactory =
        new TileActionFactory();
    private nextId = 1;
    constructor(rows = 10, cols = 10) {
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
                    color: this.randomColor(),
                    kind: 'normal'
                };
            }
        }
    }

    public getNextId(): number {
        return this.nextId++;
    }
    
    public click(
        row: number,
        col: number
        ): void {

            const tile =
                this.board.cells[row][col];
            console.log(tile.kind);
            if (!tile) return;

            const action =
                this.actionFactory
                    .create(tile);

            action.execute(
                this,
                row,
                col
            );

            this.applyGravity();
            this.spawnNewTiles();
        }



    public findGroup(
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

            let writeRow = this.board.rows - 1;

            for (
                let row = this.board.rows - 1;
                row >= 0;
                row--
            ) {
                const tile =
                    this.board.cells[row][col];

                if (!tile) continue;

                this.board.cells[writeRow][col] =
                    tile;

                if (writeRow !== row) {
                    this.board.cells[row][col] =
                        null;
                }

                tile.row = writeRow;
                tile.col = col;

                writeRow--;
            }

            while (writeRow >= 0) {
                this.board.cells[writeRow][col] =
                    null;
                writeRow--;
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
                    color: this.randomColor(),
                    kind: 'normal'
                };
            }
        }
    }

    private randomColor(): TileColor {
        return Math.floor(Math.random() * 5) as TileColor;
    }
}
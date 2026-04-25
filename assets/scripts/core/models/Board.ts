import { Tile } from './Tile';

export type Cell = Tile | null;

export class Board {

    public rows: number;
    public cols: number;
    public cells: Cell[][] = [];

    constructor(rows: number, cols: number) {
        this.rows = rows;
        this.cols = cols;

        for (let row = 0; row < rows; row++) {

            this.cells[row] = [];

            for (let col = 0; col < cols; col++) {
                this.cells[row][col] = null;
            }
        }
    }
}
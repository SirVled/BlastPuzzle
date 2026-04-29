import { Board } from '../models/Board';
import { Tile, TileKind } from '../models/Tile';
import { TileColor } from '../models/Tile';
import { TileActionFactory } from '../actions/TileActionFactory';

export class GameEngine {

    public board: Board;

    private nextId = 1;

    public moves = 40;

    public targetScore = 500;

    public score = 0;


    private actionFactory =
        new TileActionFactory();

    private pendingSpecials:
        number[] = [];

    constructor() {

        this.board = {
            rows: 10,
            cols: 10,
            cells: []
        };

        this.createBoard();
    }

    private createBoard(): void {

        for (
            let row = 0;
            row < this.board.rows;
            row++
        ) {

            this.board.cells[row] = [];

            for (
                let col = 0;
                col < this.board.cols;
                col++
            ) {
                const kind = this.randomKind();
                let color : TileColor = null
                if( kind == 'normal') {
                    color = this.randomColor();
                }
                this.board.cells[row][col] = {
                    id: this.nextId++,
                    row,
                    col,
                    color: color,
                    kind: kind
                };
            }
        }
    }

    public click(
        row: number,
        col: number
    ): void {

        console.log(row, col)
        if (this.moves <= 0) {
            return;
        }
        
        const tile =
            this.board.cells[row][col];

        console.log(tile)
        if (!tile) {
            return;
        }

        if (
            tile.kind !== 'normal'
        ) {
            console.log(tile.kind)
            this.enqueueSpecial(
                tile.id
            );
            this.moves--;
            return;
        } 

        const action =
            this.actionFactory
                .create(tile);

        const points = action.checkScore(
            this,
            row,
            col
        );

        console.log(points)

        if(points > 0) {
            this.addScore(points)
            this.moves--;
        }

        action.execute(
            this,
            row,
            col
        );


        this.applyGravity();

        this.spawnNewTiles();
    }

    public resolveSpecial(
        row: number,
        col: number
    ): void {

        const tile =
            this.board.cells[row][col];

        if (!tile) {
            return;
        }

        
        const action =
        this.actionFactory
            .create(tile);

        const points = action.checkScore(
            this,
            row,
            col
        );

        console.log(points)
        
        if(points > 0) {
            this.addScore(points)
        }

        action.execute(
                this,
                row,
                col
            );

    }

    public enqueueSpecial(
        id: number
    ): void {

        this.pendingSpecials.push(
            id
        );
    }

    public dequeueSpecial():
        number | null {

        if (
            this.pendingSpecials.length === 0
        ) {
            return null;
        }

        return this.pendingSpecials.shift()!;
    }

    public findTileById(
        id: number
    ): {
        row: number;
        col: number;
    } | null {

        for (
            let row = 0;
            row < this.board.rows;
            row++
        ) {
            for (
                let col = 0;
                col < this.board.cols;
                col++
            ) {

                const tile =
                    this.board.cells[row][col];

                if (
                    tile &&
                    tile.id === id
                ) {
                    return {
                        row,
                        col
                    };
                }
            }
        }

        return null;
    }

    public applyGravity(): void {

        for (
            let col = 0;
            col < this.board.cols;
            col++
        ) {

            let writeRow =
                this.board.rows - 1;

            for (
                let row =
                    this.board.rows - 1;
                row >= 0;
                row--
            ) {

                const tile =
                    this.board.cells[row][col];

                if (!tile) {
                    continue;
                }

                this.board.cells[
                    writeRow
                ][col] = tile;

                if (
                    writeRow !== row
                ) {

                    this.board.cells[row][col] =
                        null;
                }

                tile.row =
                    writeRow;

                tile.col =
                    col;

                writeRow--;
            }

            while (
                writeRow >= 0
            ) {

                this.board.cells[
                    writeRow
                ][col] = null;

                writeRow--;
            }
        }
    }

    public spawnNewTiles(): void {

        for (
            let row = 0;
            row < this.board.rows;
            row++
        ) {
            for (
                let col = 0;
                col < this.board.cols;
                col++
            ) {

                if (
                    this.board.cells[row][col]
                ) {
                    continue;
                }

                this.board.cells[row][col] = {
                    id: this.nextId++,
                    row,
                    col,
                    color:
                        this.randomColor(),
                    kind: 'normal'
                };
            }
        }
    }

    public findGroup(
        startRow: number,
        startCol: number,
        color: TileColor
    ): Tile[] {

        const result:
            Tile[] = [];

        const visited =
            new Set<string>();

        const dfs = (
            row: number,
            col: number
        ) => {

            if (
                row < 0 ||
                col < 0 ||
                row >= this.board.rows ||
                col >= this.board.cols
            ) {
                return;
            }

            const key =
                `${row}_${col}`;

            if (
                visited.has(key)
            ) {
                return;
            }

            visited.add(
                key
            );

            const tile =
                this.board.cells[row][col];

            if (!tile) {
                return;
            }

            if (
                tile.color !== color
            ) {
                return;
            }

            result.push(
                tile
            );

            dfs(
                row + 1,
                col
            );

            dfs(
                row - 1,
                col
            );

            dfs(
                row,
                col + 1
            );

            dfs(
                row,
                col - 1
            );
        };

        dfs(
            startRow,
            startCol
        );

        return result;
    }

    public addScore(groupSize: number): void {
        this.score += groupSize;
    }

    public isWin(): boolean {
        return this.score >= this.targetScore;
    }

    public isLose(): boolean {
        return this.moves <= 0;
    }

    public getNextId(): number {

        return this.nextId++;
    }

    private randomColor():
        TileColor {

        return Math.floor(
            Math.random() * 5
        ) as TileColor;
    }

    private randomKind(): TileKind {

        const roll = Math.random();

        if (roll < 0.10) {
            return 'bomb';       // 10%
        }

        if (roll < 0.17) {
            return 'rocketRow';  // 7%
        }

        return 'normal';         // 83%
    }
}
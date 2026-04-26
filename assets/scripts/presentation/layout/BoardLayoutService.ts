import { BoardLayout } from './BoardLayout';

export class BoardLayoutService {

    public build(
        canvasWidth: number,
        canvasHeight: number,
        rows: number,
        cols: number,
        padding = 20
    ): BoardLayout {

        const availableWidth =
            canvasWidth - padding * 2;

        const availableHeight =
            canvasHeight - padding * 2;

        const tileSize =
            Math.min(
                availableWidth / cols,
                availableHeight / rows
            );

        const boardWidth =
            tileSize * cols;

        const boardHeight =
            tileSize * rows;

        const startX =
            -boardWidth / 2 +
            tileSize / 2;

        const startY =
            boardHeight / 2 -
            tileSize / 2;

        return {
            tileWidth: tileSize,
            tileHeight: tileSize,
            startX,
            startY
        };
    }
}
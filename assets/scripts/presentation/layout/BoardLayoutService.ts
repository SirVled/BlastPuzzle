import { BoardLayout } from './BoardLayout';

export class BoardLayoutService {

    public build(
        screenWidth: number,
        screenHeight: number,
        rows: number,
        cols: number
    ): BoardLayout {

        const usableWidth =
            screenWidth * 0.9;

        const usableHeight =
            screenHeight * 0.9;

        const tileSize =
            Math.floor(
                Math.min(
                    usableWidth / cols,
                    usableHeight / rows
                )
            );

        const boardWidth =
            tileSize * cols;

        const boardHeight =
            tileSize * rows;

        const startX =
            -(cols - 1) *
            tileSize / 2;

        const startY =
            (rows - 1) *
            tileSize / 2;

        return {
            tileWidth: tileSize,
            tileHeight: tileSize,
            startX,
            startY,
            boardWidth,
            boardHeight
        };
    }
}
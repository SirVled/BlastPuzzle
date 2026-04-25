export enum TileColor {
    Red,
    Blue,
    Green,
    Yellow,
    Purple
}

export interface Tile {
    id: number;
    row: number;
    col: number;
    color: TileColor;
}
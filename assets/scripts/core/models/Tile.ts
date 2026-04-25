export enum TileColor {
    Red,
    Blue,
    Green,
    Yellow,
    Purple
}

export type TileKind =
    | 'normal'
    | 'bomb';

export interface Tile {
    id: number;
    row: number;
    col: number;
    color: TileColor;
    kind: TileKind;
}
import { Tile } from '../models/Tile';
import { TileColor } from '../models/Tile';

export class SpecialTileFactory {

    public create(
        groupSize: number,
        row: number,
        col: number,
        color: TileColor,
        id: number
    ): Tile | null {

        if (groupSize >= 5) {
            console.log("createBomb!!!!!!")
            return {
                id,
                row,
                col,
                color,
                kind: 'bomb'
            };
        }

        return null;
    }
}
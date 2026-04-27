import { Tile } from '../models/Tile';
import { TileColor } from '../models/Tile';

export class SpecialTileFactory {

    public create(
        groupSize: number,
        row: number,
        col: number,
        id: number
    ): Tile | null {

        if (groupSize >= 7) {
            return {
                id,
                row,
                col,
                color: null,
                kind: 'rocketRow'
            };
        }
        else if(groupSize >= 5) {
            return {
                id,
                row,
                col,
                color: null,
                kind: 'bomb'
            };
        }
        return null;
    }
}
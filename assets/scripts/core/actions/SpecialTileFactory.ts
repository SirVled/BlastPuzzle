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
        console.log(groupSize);
        if (groupSize >= 7) {
            console.log(groupSize);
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
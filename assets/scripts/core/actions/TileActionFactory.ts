import { ITileAction } from './ITileAction';
import { BombAction } from './BombAction';
import { NormalBlastAction } from './NormalBlastAction';
import { Tile } from '../models/Tile';

export class TileActionFactory {

    public create(
        tile: Tile
    ): ITileAction {

        if (tile.kind === 'bomb') {
            return new BombAction();
        }

        return new NormalBlastAction();
    }
}
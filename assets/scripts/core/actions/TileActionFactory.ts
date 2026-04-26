import { ITileAction } from './ITileAction';
import { BombAction } from './BombAction';
import { NormalBlastAction } from './NormalBlastAction';
import { RocketRowAction } from './RocketRowAction';
import { Tile } from '../models/Tile';

export class TileActionFactory {

    public create(
        tile: Tile
    ): ITileAction {

        switch (tile.kind) {
            case 'bomb':
                return new BombAction();
            case 'rocketRow':
                return new RocketRowAction();

            default:
                return new NormalBlastAction();
        }
   
    }
}
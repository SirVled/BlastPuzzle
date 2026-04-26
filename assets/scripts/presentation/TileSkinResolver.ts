import { SpriteFrame } from 'cc';

import { Tile } from '../core/models/Tile';
import { SkinConfig } from '../presentation/config/SkinConfig';

export class TileSkinResolver {

    constructor(
        private config: SkinConfig
    ) {}

    public resolve(
        tile: Tile
    ): SpriteFrame {

        switch (tile.kind) {

            case 'bomb':
                return this.config.bomb;

            case 'rocketRow':
                return this.config.rocketRow;

            //case 'rocketCol':
            //    return this.config.rocketCol;

            default:
                return this.config.colors[
                    tile.color
                ];
        }
    }
}
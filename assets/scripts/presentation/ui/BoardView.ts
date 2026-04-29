import {
    _decorator,
    Component,
    Node,
    SpriteFrame,
    Prefab
} from 'cc';

import { GameEngine } from '../../core/engine/GameEngine';
import { BoardRenderer } from './BoardRenderer';
import { BoardInputHandler } from './BoardInputHandler';
import { TopHudView } from '../ui/TopHudView';

const { ccclass, property } = _decorator;

@ccclass('BoardView')
export class BoardView extends Component {

    @property(Prefab)
    public tilePrefab: Prefab = null!;

    @property(TopHudView)
    public topHud: TopHudView = null!;

    @property([SpriteFrame])
    public colors: SpriteFrame[] = [];

    @property(SpriteFrame)
    public bomb: SpriteFrame = null!;

    @property(SpriteFrame)
    public rocketRow: SpriteFrame = null!;

    private engine =
        new GameEngine();

    private renderer!: BoardRenderer;
    private input!: BoardInputHandler;

    start(): void {

        this.renderer =
            new BoardRenderer(
                this.node,
                this.tilePrefab,
                this.colors,
                this.bomb,
                this.rocketRow,
                this.engine
            );

        this.input =
            new BoardInputHandler(
                this.engine,
                this.renderer,
                this.updateHud.bind(this)
            );

        this.renderer.setClickHandler(
            (row: number, col: number) => {

                this.input.onTilePressed(row, col);

                this.updateHud();
            }
        );

        this.renderer.render();

        this.updateHud();
    }

        private updateHud(): void {

        this.topHud.render(
            this.engine.moves,
            this.engine.score,
            this.engine.targetScore
        );
    }
}
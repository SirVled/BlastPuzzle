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
import { GameOverPopup } from '../ui/GameOverPopup';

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

    @property(GameOverPopup)
    public popup: GameOverPopup = null!;

    private engine =
        new GameEngine(10, 10);

    private renderer!: BoardRenderer;
    private input!: BoardInputHandler;

    private isGameOver = false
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
                this.updateHud.bind(this),
                this.hasEndGameCheck.bind(this)
            );

        this.renderer.setClickHandler(
            (row: number, col: number) => {

                this.input.onTilePressed(row, col);

                this.updateHud();

                //this.hasEndGameCheck();
            }
        );

        this.renderer.render();

        this.updateHud();
    }

    public restart(): void {

        const size =
            this.popup.getSelectedSize();

        this.engine =
            new GameEngine(size, size);

        this.isGameOver = false;

        this.input.setBlocked(false);

        this.popup.hide();

        this.renderer.setEngine(this.engine);
        this.input.setEngine(this.engine);

        this.renderer.render();

        this.updateHud();
    }

    private updateHud(): void {

        this.topHud.render(
            this.engine.state
        );
    }

    private hasEndGameCheck(): boolean {
        
        if(this.isGameOver) {return true;}

        // Win
        if (this.engine.state.isWin()) {
            this.popup.showWin(
                this.engine.state.score,
                this.engine.state.config.targetScore
            );
            this.isGameOver = true;
            return true;
        }

        // Lose
        if (this.engine.state.isLose()) {
            this.popup.showLose(
                this.engine.state.score,
                this.engine.state.config.targetScore            
            );
            this.isGameOver = true;
            return true;
        }

        return false;
    }
}
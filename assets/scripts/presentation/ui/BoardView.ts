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

import { BoardShuffleService } from '../../core/engine/BoardShuffleService';
import { ShuffleResult } from '../../core/models/ShuffleResult';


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

    private shuffleService!: BoardShuffleService;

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

                if (this.isGameOver) return;

                this.input.onTilePressed(row, col);

                this.updateHud();

                const result =
                    this.shuffleService.check();

                if (result === ShuffleResult.NO_MOVES) {

                    this.isGameOver = true;

                    this.input.setBlocked(true);

                    this.popup.showLose(
                        this.engine.state.score,
                        this.engine.state.config.targetScore
                    );

                    return;
                }

                if (result === ShuffleResult.SHUFFLED) {
                    this.renderer.render();
                }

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
        this.shuffleService.reset();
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
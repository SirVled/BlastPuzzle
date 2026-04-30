import {
    _decorator,
    Component,
    Label,
    ProgressBar
} from 'cc';
import { GameState } from '../../core/engine/GameState';
const { ccclass, property } =
    _decorator;

@ccclass('TopHudView')
export class TopHudView
extends Component {


    @property(Label)
    public movesLabel: Label = null!;

    @property(Label)
    public goalLabel: Label = null!;

    public render(
        state: GameState
    ): void {

        this.movesLabel.string =
            `${state.movesLeft}`;

        this.goalLabel.string =
            `${state.score}/${state.config.targetScore}`;
    }
}
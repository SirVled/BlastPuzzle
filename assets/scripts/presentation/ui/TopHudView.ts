import {
    _decorator,
    Component,
    Label,
    ProgressBar
} from 'cc';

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
        score: number,
        moves: number,
        current: number,
        target: number
    ): void {

        this.movesLabel.string =
            `${moves}`;

        this.goalLabel.string =
            `${current}/${target}`;
    }
}
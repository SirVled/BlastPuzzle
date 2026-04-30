import { _decorator, Component, Label, Toggle } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('GameOverPopup')
export class GameOverPopup extends Component {

    @property(Label)
    titleLabel: Label = null!;

    @property(Label)
    scoreLabel: Label = null!;

    @property(Toggle)
    toggle8: Toggle = null!;

    @property(Toggle)
    toggle10: Toggle = null!;

    @property(Toggle)
    toggle15: Toggle = null!;

    @property(Toggle)
    toggle30: Toggle = null!;

    private selectedSize = 10; // default

    onLoad() {
        this.setupListeners();
        this.toggle10.isChecked = true; // дефолт
    }

    private setupListeners(): void {

        this.toggle8.node.on('toggle', () => {
            if (this.toggle8.isChecked) this.selectedSize = 8;
        });

        this.toggle10.node.on('toggle', () => {
            if (this.toggle10.isChecked) this.selectedSize = 10;
        });

        this.toggle15.node.on('toggle', () => {
            if (this.toggle15.isChecked) this.selectedSize = 15;
        });

        this.toggle30.node.on('toggle', () => {
            if (this.toggle30.isChecked) this.selectedSize = 30;
        });
    }

    public getSelectedSize(): number {
        return this.selectedSize;
    }

    showWin(score: number, target: number): void {
        this.titleLabel.string = "YOU WIN";
        this.scoreLabel.string = `${score}/${target}`;
        this.node.active = true;
    }

    showLose(score: number, target: number): void {
        this.titleLabel.string = "YOU LOSE";
        this.scoreLabel.string = `${score}/${target}`;
        this.node.active = true;
    }

    hide(): void {
        this.node.active = false;
    }
}
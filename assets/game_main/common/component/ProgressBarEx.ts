import { _decorator, Component, log, Node, ProgressBar, Slider } from 'cc';
const { ccclass, property, executeInEditMode } = _decorator;

@ccclass('ProgressBarEx')
@executeInEditMode
export class ProgressBarEx extends Component {
    @property({ type: Slider })
    private slider;
    @property({ type: ProgressBar })
    private progress;

    update(deltaTime: number) {
        this.updateProgress()
    }

    updateProgress() {
        if (this.progress) {
            this.progress.progress = this.slider?._progress
        }
    }
}
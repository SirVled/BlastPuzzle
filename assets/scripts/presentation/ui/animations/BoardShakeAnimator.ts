import {
    Node,
    Vec3,
    tween
} from 'cc';

export class BoardShakeAnimator {

    public play(
        node: Node
    ): void {

        const start =
            node.position.clone();

        tween(node)
            .stop();

        tween(node)
            .to(
                0.03,
                {
                    position:
                        new Vec3(
                            start.x - 8,
                            start.y,
                            0
                        )
                }
            )
            .to(
                0.03,
                {
                    position:
                        new Vec3(
                            start.x + 8,
                            start.y,
                            0
                        )
                }
            )
            .to(
                0.03,
                {
                    position: start
                }
            )
            .start();
    }
}
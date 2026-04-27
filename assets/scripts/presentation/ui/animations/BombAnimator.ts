import {
    Node,
    Vec3,
    tween
} from 'cc';

export class BombAnimator {

    public play(
        node: Node,
        done?: () => void
    ): void {

        tween(node)
            .stop();

        tween(node)
            .to(
                0.10,
                {
                    scale:
                        new Vec3(
                            1.3,
                            1.3,
                            1
                        )
                }
            )
            .to(
                0.10,
                {
                    scale:
                        new Vec3(
                            0,
                            0,
                            1
                        )
                }
            )
            .call(() => {

                done?.();

            })
            .start();
    }
}
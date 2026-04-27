import {
    Node,
    Vec3,
    tween
} from 'cc';

export class TileDestroyAnimator {

    public play(
        node: Node,
        done?: () => void
    ): void {

        tween(node)
            .stop();

        tween(node)
            .to(
                0.12,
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
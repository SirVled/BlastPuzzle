import {
    Node,
    Vec3,
    tween
} from 'cc';

export class RocketRowAnimator {

    public play(
        rocket: Node,
        row: number,
        fromX: number,
        toX: number,
        y: number,
        cols: number,
        startX: number,
        tileWidth: number,
        getTileNode: (
            row: number,
            col: number
        ) => Node | null,
        done?: () => void
    ): void {

        let passedCol = -1;

        rocket.setPosition(
            new Vec3(
                fromX,
                y,
                0
            )
        );

        tween(rocket).stop();

        tween(rocket)
            .to(
                0.32,
                {
                    position:
                        new Vec3(
                            toX,
                            y,
                            0
                        )
                },
                {
                    onUpdate: () => {

                        const x =
                            rocket.position.x;

                        const col =
                            Math.floor(
                                (x - startX) /
                                tileWidth
                            );

                        if (
                            col !== passedCol &&
                            col >= 0 &&
                            col < cols
                        ) {

                            passedCol =
                                col;

                            const tile =
                                getTileNode(
                                    row,
                                    col
                                );

                            if (tile) {
                                this.shake(
                                    tile
                                );
                            }
                        }
                    }
                }
            )
            .call(() => {

                done?.();

            })
            .start();
    }

    private shake(
        node: Node
    ): void {

        const start =
            node.position.clone();

        tween(node).stop();

        tween(node)
            .to(
                0.03,
                {
                    position:
                        new Vec3(
                            start.x,
                            start.y + 8,
                            0
                        )
                }
            )
            .to(
                0.03,
                {
                    position:
                        start
                }
            )
            .start();
    }
}
/* IMPORT */ import { BlockEvent, Direction, HandSlot, Player, Vector3 } from '..';

/**
 * Contains information regarding a specific block being
 * interacted with.
 */
// @ts-ignore Class inheritance allowed for native defined classes
export class BlockComponentPlayerInteractEvent extends BlockEvent {
    private constructor();
    /**
     * @remarks
     * The block face that was interacted with.
     *
     */
    readonly face: Direction;
    /**
     * @remarks
     * Location relative to the bottom north-west corner of the
     * block that the player interacted with.
     *
     */
    readonly faceLocation?: Vector3;
    /**
     * @remarks
     * The hand slot used to interact with the block.
     *
     */
    readonly handSlot: HandSlot;
    /**
     * @remarks
     * The player that interacted with this block.
     *
     */
    readonly player?: Player;
}

/* IMPORT */ import { BlockEvent, HandSlot, Player } from '..';

/**
 * Contains information regarding an event where a player
 * places a block.
 */
// @ts-ignore Class inheritance allowed for native defined classes
export class PlayerPlaceBlockAfterEvent extends BlockEvent {
    private constructor();
    /**
     * @remarks
     * The hand slot used to place the block.
     *
     */
    readonly handSlot: HandSlot;
    /**
     * @remarks
     * Player that placed the block for this event.
     *
     */
    readonly player: Player;
}

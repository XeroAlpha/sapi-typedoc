/* IMPORT */ import { HandSlot, ItemStack, Player } from '..';

/**
 * Contains information regarding the use of an item.
 */
export class ItemComponentUseEvent {
    private constructor();
    /**
     * @remarks
     * The hand slot used to trigger the event.
     *
     */
    readonly handSlot: HandSlot;
    /**
     * @remarks
     * The item stack when the item was used.
     *
     */
    readonly itemStack?: ItemStack;
    /**
     * @remarks
     * The player who used the item.
     *
     */
    readonly source: Player;
}

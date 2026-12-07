/* IMPORT */ import { EntitySwingSource, HandSlot, ItemStack, Player } from '..';

/**
 * Contains information regarding a player starting to swing
 * their arm.
 */
export class PlayerSwingStartAfterEvent {
    private constructor();
    /**
     * @remarks
     * The hand slot used to swing.
     *
     */
    readonly handSlot: HandSlot;
    /**
     * @remarks
     * The item stack in the swinging hand at the start of the
     * swing, or undefined if that hand is empty.
     *
     */
    readonly heldItemStack?: ItemStack;
    /**
     * @remarks
     * Source Player for this event.
     *
     */
    readonly player: Player;
    /**
     * @remarks
     * The source of the Player swing, see
     * {@link EntitySwingSource}.
     *
     */
    readonly swingSource: EntitySwingSource;
}

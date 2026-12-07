/* IMPORT */ import { Dimension, Player, PortalType, Vector3 } from '..';

/**
 * Contains information about a successfully activated portal,
 * including its type, dimension, location, and initiating
 * player (when known).
 */
export class PortalActivateAfterEvent {
    private constructor();
    /**
     * @remarks
     * The dimension in which the portal was activated, not its
     * destination dimension.
     *
     */
    readonly dimension: Dimension;
    /**
     * @remarks
     * The coordinates of the position where the portal was
     * activated.
     *
     */
    readonly location: Vector3;
    /**
     * @remarks
     * The player who directly activated the portal using an item,
     * if known. Undefined without a known initiating player.
     * Nearby players are not used for attribution.
     *
     */
    readonly player?: Player;
    /**
     * @remarks
     * The type of portal that was activated.
     *
     */
    readonly portalType: PortalType;
}

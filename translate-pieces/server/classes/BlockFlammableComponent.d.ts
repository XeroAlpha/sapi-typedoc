/* IMPORT */ import { BlockComponent, LavaFlammable } from '..';

/**
 * Represents the flammable properties of a block.
 */
// @ts-ignore Class inheritance allowed for native defined classes
export class BlockFlammableComponent extends BlockComponent {
    private constructor();
    /**
     * @remarks
     * A modifier affecting the chance that this block will catch
     * flame when next to a fire.
     *
     */
    readonly catchChanceModifier: number;
    /**
     * @remarks
     * A modifier affecting the chance that this block will be
     * destroyed by flames when on fire.
     *
     */
    readonly destroyChanceModifier: number;
    /**
     * @remarks
     * Whether the block burns forever when on fire.
     *
     */
    readonly infiniteBurning: boolean;
    /**
     * @remarks
     * Whether the block can be ignited by adjacent lava.
     *
     */
    readonly lavaFlammable: LavaFlammable;
    static readonly componentId = 'minecraft:flammable';
}

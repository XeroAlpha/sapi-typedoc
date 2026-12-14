/* IMPORT */ import { StructureMirrorAxis, StructureRotation, Vector3 } from '../../server';

/**
 * Interface used to specify the options when a clipboard item
 * is being written to the world
 */
export interface ClipboardWriteOptions {
    /**
     * @remarks
     * When true, air blocks in the clipboard item are skipped
     * instead of overwriting destination blocks. Defaults to
     * false.
     *
     */
    excludeAirBlocks?: boolean;
    /**
     * @remarks
     * Whether blocks should be placed when writing the clipboard
     * item to the world. Defaults to true.
     *
     */
    includeBlocks?: boolean;
    /**
     * @remarks
     * Whether entities contained in the clipboard item should be
     * spawned when writing to the world. Defaults to true.
     *
     */
    includeEntities?: boolean;
    /**
     * @remarks
     * Proportion of blocks to place, from 0.0 (none) to 1.0
     * (100%). Defaults to 1.0.
     *
     */
    integrity?: number;
    /**
     * @remarks
     * Seed string used to randomly choose blocks when integrity is
     * less than 1.0. Defaults to a random seed.
     *
     */
    integritySeed?: string;
    /**
     * @remarks
     * An enum which represents the axis (or combination of axis')
     * along which the item should be mirrored
     * - X
     * - Z
     * - XZ
     *
     */
    mirror?: StructureMirrorAxis;
    normalizedOrigin?: Vector3;
    /**
     * @remarks
     * A position offset which should be applied to the paste
     * location while the clipboard item is being written
     *
     */
    offset?: Vector3;
    /**
     * @remarks
     * An enum representing the rotation around the Y-Axis which
     * should be applied while the clipboard item is being written
     *
     */
    rotation?: StructureRotation;
    /**
     * @remarks
     * Whether blocks placed underwater should be waterlogged.
     * Defaults to false.
     *
     */
    waterlogged?: boolean;
}

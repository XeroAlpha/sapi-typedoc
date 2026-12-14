/* IMPORT */ import { ArgumentOutOfBoundsError, InvalidArgumentError } from '../../common';
/* IMPORT */ import { BlockVolumeBase, Vector3 } from '../../server';
/* IMPORT */ import { ClipboardReadOptions, ClipboardWriteOptions, EditorStructure, PendingTransaction, RelativeVolumeListBlockVolume } from '..';

/**
 * A ClipboardItem is a handle to an object which represents a
 * set of blocks in a contained bounding area (most likely
 * copied from the world)
 */
export class ClipboardItem {
    private constructor();
    readonly id: string;
    /**
     * @remarks
     * Return whether there is any block content in the item
     *
     */
    readonly isEmpty: boolean;
    readonly normalizedOrigin: Vector3;
    readonly originalWorldLocation: Vector3;
    readonly size: Vector3;
    /**
     * @remarks
     * Clear the contents of the item
     *
     * @worldMutation
     *
     * @throws
     */
    clear(): void;
    /**
     * @remarks
     * @worldMutation
     *
     * @throws
     */
    getPredictedWriteVolume(
        location: Vector3,
        options?: ClipboardWriteOptions,
    ): RelativeVolumeListBlockVolume;
    /**
     * @remarks
     * @worldMutation
     *
     * @throws
     */
    readFromStructure(structure: EditorStructure): void;
    /**
     * @remarks
     * Copy the contents of a volume in the world into the
     * Clipboard Item.
     *
     * @worldMutation
     *
     * @param source
     * The block volume in the world to copy into the
     * ClipboardItem.
     * @param options
     * Optional settings controlling whether blocks and/or entities
     * are captured.
     * @throws {Error}
     *
     * @throws {InvalidArgumentError}
     */
    readFromWorld(
        source: BlockVolumeBase | RelativeVolumeListBlockVolume,
        options?: ClipboardReadOptions,
    ): void;
    /**
     * @remarks
     * Apply the contents of a ClipboardItem to the world at a
     * given location using a set of write options
     *
     * @worldMutation
     *
     * @param location
     * The root point of the world location to which the
     * ClipboardItem is written (this is modified by the various
     * anchor, offset and rotation parameters of the
     * {@link ClipboardWriteOptions}
     * @param options
     * An optional set of write parameters which modify the
     * properties of the ClipboardItem as it is applied to the
     * world
     * @returns
     * Success or Failure
     * @throws {ArgumentOutOfBoundsError}
     *
     * @throws {Error}
     *
     * @throws {InvalidArgumentError}
     */
    writeToWorld(
        location: Vector3,
        options?: ClipboardWriteOptions,
        transaction?: PendingTransaction,
    ): boolean;
}

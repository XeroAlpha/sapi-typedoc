/* IMPORT */ import { InvalidArgumentError } from '../../common';
/* IMPORT */ import { BlockVolumeBase, Vector3 } from '../../server';
/* IMPORT */ import { ClipboardItem, EditorStructure, EditorStructureCreateOptions, EditorStructureSearchOptions, RelativeVolumeListBlockVolume } from '..';

/**
 * Manages Editor structures in the project and connected
 * sources.
 */
export class EditorStructureManager {
    private constructor();
    /**
     * @remarks
     * @worldMutation
     *
     * @throws
     */
    createEmpty(fullName: string, size: Vector3): EditorStructure;
    /**
     * @remarks
     * @worldMutation
     *
     * @throws
     */
    createFromClipboardItem(item: ClipboardItem, fullName: string): EditorStructure;
    /**
     * @remarks
     * Creates a new Editor project structure by capturing blocks
     * and/or entities from a world volume.
     *
     * @worldMutation
     *
     * @param fullName
     * Namespaced identifier for the new structure (for example,
     * 'mystructure:example').
     * @param source
     * The block volume in the world to capture into the structure.
     * @param options
     * Optional settings controlling block/entity inclusion and
     * target dimension.
     * @returns
     * The newly created EditorStructure.
     * @throws
     * Throws InvalidArgumentError if the structure name or volume
     * bounds are invalid, or if both includeBlocks and
     * includeEntities are false.
     *
     * {@link Error}
     *
     * {@link InvalidArgumentError}
     */
    createFromWorld(
        fullName: string,
        source: BlockVolumeBase | RelativeVolumeListBlockVolume,
        options?: EditorStructureCreateOptions,
    ): EditorStructure;
    /**
     * @remarks
     * @worldMutation
     *
     * @throws
     */
    deleteStructure(id: string): void;
    /**
     * @remarks
     * @worldMutation
     *
     * @throws
     */
    getExistingTags(): string[];
    /**
     * @remarks
     * @worldMutation
     *
     * @throws
     */
    getStructure(id: string): EditorStructure;
    /**
     * @remarks
     * @worldMutation
     *
     * @throws
     */
    searchStructures(options?: EditorStructureSearchOptions): EditorStructure[];
}

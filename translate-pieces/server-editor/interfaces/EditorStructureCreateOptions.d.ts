/* IMPORT */ import { Dimension } from '../../server';

/**
 * Options used when creating an EditorStructure from a volume
 * in the world.
 */
export interface EditorStructureCreateOptions {
    /**
     * @remarks
     * Optional dimension to capture from. Defaults to the Editor
     * player's current dimension.
     *
     */
    dimension?: Dimension;
    /**
     * @remarks
     * Whether blocks in the source volume should be captured into
     * the structure. Defaults to true.
     *
     */
    includeBlocks?: boolean;
    /**
     * @remarks
     * Whether entities in the source volume should be captured
     * into the structure. Defaults to true.
     *
     */
    includeEntities?: boolean;
}

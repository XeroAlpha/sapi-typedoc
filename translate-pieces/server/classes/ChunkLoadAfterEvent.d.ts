/* IMPORT */ import { Dimension } from '..';

/**
 * An event that is fired when a chunk on the server has both
 * finished loading and has begun ticking. This event does not
 * report client-side generated chunks. It shares the same
 * chunk lifetime as {@link Dimension.isChunkLoaded}.
 */
export class ChunkLoadAfterEvent {
    private constructor();
    /**
     * @remarks
     * The chunk's X coordinate. Always an integer and to get in
     * block coordinates multiply by 16.
     *
     */
    readonly chunkX: number;
    /**
     * @remarks
     * The chunk's Z coordinate. Always an integer and to get in
     * block coordinates multiply by 16.
     *
     */
    readonly chunkZ: number;
    /**
     * @remarks
     * The dimension in which the server chunk loaded.
     *
     */
    readonly dimension: Dimension;
}

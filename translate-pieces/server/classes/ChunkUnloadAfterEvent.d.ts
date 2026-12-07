/* IMPORT */ import { Dimension } from '..';

/**
 * An event that is fired when a chunk on the server is no
 * longer loaded or has stopped ticking. This event does not
 * report client-side generated chunks. It shares the same
 * chunk lifetime as {@link Dimension.isChunkLoaded}.
 */
export class ChunkUnloadAfterEvent {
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
     * The dimension from which the server chunk was discarded.
     *
     */
    readonly dimension: Dimension;
}

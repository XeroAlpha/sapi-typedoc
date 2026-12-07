/* IMPORT */ import { ChunkLoadAfterEvent, Dimension } from '..';

/**
 * Manages subscriptions to the server chunk load after-event.
 */
export class ChunkLoadAfterEventSignal {
    private constructor();
    /**
     * @remarks
     * Adds a callback that is called when a server-generated chunk
     * is loaded and begins ticking. These events share the same
     * chunk lifetime as {@link Dimension.isChunkLoaded}.
     *
     * @worldMutation
     *
     * @earlyExecution
     *
     */
    subscribe(callback: (arg0: ChunkLoadAfterEvent) => void): (arg0: ChunkLoadAfterEvent) => void;
    /**
     * @remarks
     * Removes a previously registered chunk load callback.
     *
     * @worldMutation
     *
     * @earlyExecution
     *
     */
    unsubscribe(callback: (arg0: ChunkLoadAfterEvent) => void): void;
}

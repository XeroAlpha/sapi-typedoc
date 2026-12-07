/* IMPORT */ import { ChunkUnloadAfterEvent, Dimension } from '..';

/**
 * Manages subscriptions to the server chunk unload
 * after-event.
 */
export class ChunkUnloadAfterEventSignal {
    private constructor();
    /**
     * @remarks
     * Adds a callback that is called when a server-generated chunk
     * is no longer loaded or stops ticking. These events share the
     * same chunk lifetime as {@link Dimension.isChunkLoaded}.
     *
     * @worldMutation
     *
     * @earlyExecution
     *
     */
    subscribe(callback: (arg0: ChunkUnloadAfterEvent) => void): (arg0: ChunkUnloadAfterEvent) => void;
    /**
     * @remarks
     * Removes a previously registered chunk unload callback.
     *
     * @worldMutation
     *
     * @earlyExecution
     *
     */
    unsubscribe(callback: (arg0: ChunkUnloadAfterEvent) => void): void;
}

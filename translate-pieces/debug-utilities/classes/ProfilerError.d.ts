/* IMPORT */ import { ProfilerErrorReason } from '..';

/**
 * Error thrown when a script profiler operation fails. The
 * reason property identifies the failure.
 */
// @ts-ignore Class inheritance allowed for native defined classes
export class ProfilerError extends Error {
    private constructor();
    /**
     * @remarks
     * Identifies why the script profiler operation failed.
     *
     * @earlyExecution
     *
     */
    readonly reason: ProfilerErrorReason;
}

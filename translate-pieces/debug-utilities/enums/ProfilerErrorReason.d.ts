/**
 * Reasons that a script profiler operation can fail.
 */
export enum ProfilerErrorReason {
    /**
     * @remarks
     * Stopping the profiler did not produce any capture files, or
     * at least one capture file could not be saved.
     *
     */
    CaptureSaveFailed = 'CaptureSaveFailed',
    /**
     * @remarks
     * The server script debugger is unavailable.
     *
     */
    DebuggerUnavailable = 'DebuggerUnavailable',
    /**
     * @remarks
     * The script runtime could not set the profiler label for the
     * current invocation.
     *
     */
    LabelFailed = 'LabelFailed',
}

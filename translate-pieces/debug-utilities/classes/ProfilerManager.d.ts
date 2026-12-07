/* IMPORT */ import { InvalidArgumentError } from '../../common';
/* IMPORT */ import { ProfilerError } from '..';

/**
 * Manager for the profiler. Use the profilerManager object to
 * emit messages and callback scopes into both engine profiler
 * captures and active script CPU-profile captures. Native
 * annotations use the engine profiler at the Dev annotation
 * level..
 */
export class ProfilerManager {
    private constructor();
    /**
     * @remarks
     * true if a script CPU-profile capture is currently active,
     * otherwise false.
     *
     */
    readonly isProfilingActive: boolean;
    /**
     * @remarks
     * Emits a timestamped log message to the profiler. During an
     * active script CPU-profile capture, this labels this native
     * invocation's profiling node with the message. The script
     * entry is a CPU-profile sample with an attributed time
     * interval, not an instantaneous event. Repeated messages on
     * the same stack can share a node.
     *
     * @worldMutation
     *
     * @param message
     * Non-empty diagnostic text without null characters.
     * @throws
     * Throws InvalidArgumentError if the message is empty or
     * contains null characters. Throws ProfilerError with reason
     * ProfilerErrorReason.LabelFailed if setting the runtime
     * profiler label fails.
     *
     * {@link InvalidArgumentError}
     *
     * {@link ProfilerError}
     */
    profileMessage(message: string): void;
    /**
     * @remarks
     * Invokes the callback once synchronously inside a dynamically
     * labeled engine profiler zone and, during an active script
     * CPU-profile capture, a custom-labeled native frame. Sampled
     * descendant calls remain under that label. The callback still
     * executes when profiling is disabled. The scope ends when the
     * callback returns or throws; promises and subsequently
     * scheduled work are not included. JavaScript functions do not
     * automatically become individual native profiler zones. Does
     * not start a capture.
     *
     * @worldMutation
     *
     * @param label
     * Non-empty scope name used for display in the profiler for
     * this scope. Duplicate names will use the same profiling
     * node.
     * @param callback
     * Synchronous work to profile. Its return value is ignored.
     * @throws
     * Propagates callback errors. Throws if the label is empty, or
     * if setting the runtime profiler label fails.
     *
     * {@link InvalidArgumentError}
     *
     * {@link ProfilerError}
     */
    profileScope(label: string, callback: () => void): void;
    /**
     * @remarks
     * Starts a script CPU-profile capture. Call stopProfiler to
     * end the capture and save the recorded profile.
     *
     * @worldMutation
     *
     * @throws
     * Throws ProfilerError with reason
     * ProfilerErrorReason.DebuggerUnavailable if the server script
     * debugger is unavailable.
     *
     * {@link InvalidArgumentError}
     *
     * {@link ProfilerError}
     */
    startProfiler(): void;
    /**
     * @remarks
     * Stops the active script CPU-profile capture and saves the
     * recorded profile in the profiles subdirectory of the game's
     * logging directory.
     *
     * @worldMutation
     *
     * @throws
     * Throws ProfilerError with reason
     * ProfilerErrorReason.DebuggerUnavailable if the server script
     * debugger is unavailable, or
     * ProfilerErrorReason.CaptureSaveFailed if no capture files
     * are produced or any capture file cannot be saved.
     *
     * {@link InvalidArgumentError}
     *
     * {@link ProfilerError}
     */
    stopProfiler(): void;
}

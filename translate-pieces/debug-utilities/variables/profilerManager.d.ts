/* IMPORT */ import { ProfilerManager } from '..';

/**
 * @remarks
 * Manager for the profiler. Use the profilerManager object to
 * emit messages and callback scopes into both engine profiler
 * captures and active script CPU-profile captures. Native
 * annotations use the engine profiler at the Dev annotation
 * level..
 *
 */
export const profilerManager: ProfilerManager;

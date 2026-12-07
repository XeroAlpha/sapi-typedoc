/* IMPORT */ import { BlockPermutation } from '..';

/**
 * Contains optional parameters for registering a block event.
 */
export interface BlockEventOptions {
    /**
     * @remarks
     * If this value is set, this event will only fire if the
     * impacted block's type matches this parameter.
     *
     */
    blockTypes?: string[];
    /**
     * @remarks
     * If this array is set, this event will not fire if the
     * namespace of the impacted block is listed.
     *
     */
    excludeNamespaces?: string[];
    /**
     * @remarks
     * If this array is set, this event will only fire if the
     * namespace of the impacted block is listed.
     *
     */
    includeNamespaces?: string[];
    /**
     * @remarks
     * If this value is set, this event will only fire if the
     * impacted block's permutation matches this parameter.
     *
     */
    permutations?: BlockPermutation[];
}

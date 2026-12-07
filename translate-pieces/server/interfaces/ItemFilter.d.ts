/* IMPORT */ import { ItemType } from '..';

/**
 * Contains options for filtering items.
 */
export interface ItemFilter {
    /**
     * @remarks
     * If defined, items with a namespace in `excludeNamespaces`
     * will be rejected by the filter. Excluded namespaces takes
     * priority over included namespaces.
     *
     */
    excludeNamespaces?: string[];
    /**
     * @remarks
     * If defined, items with a namespace in `includeNamespaces`
     * will pass the filter. Excluded namespaces takes priority
     * over included namespaces.
     *
     */
    includeNamespaces?: string[];
    /**
     * @remarks
     * If defined, items that match these types are included.
     *
     */
    includeTypes?: (ItemType | string)[];
}

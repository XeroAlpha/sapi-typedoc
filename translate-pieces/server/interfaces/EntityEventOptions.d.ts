/* IMPORT */ import { Entity } from '..';

/**
 * Contains optional parameters for registering an entity
 * event.
 */
export interface EntityEventOptions {
    /**
     * @remarks
     * If this value is set, this event will only fire for entities
     * that match the entities within this collection.
     *
     */
    entities?: Entity[];
    /**
     * @remarks
     * If this value is set, this event will only fire if the
     * impacted entities' type matches this parameter.
     *
     */
    entityTypes?: string[];
    /**
     * @remarks
     * If this string of arrays has been set, this event will not
     * fire if the impacted entities' namespaces are included in
     * the array. Excluded namespaces takes priority over included
     * Namespaces.
     *
     */
    excludeNamespaces?: string[];
    /**
     * @remarks
     * If this string of arrays has been set, this event will only
     * fire if the impacted entities' namespaces are included in
     * the array. Excluded Namespaces takes priority over included
     * Namespaces.
     *
     */
    includeNamespaces?: string[];
}

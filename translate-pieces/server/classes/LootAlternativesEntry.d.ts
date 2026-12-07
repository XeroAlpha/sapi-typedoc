/* IMPORT */ import { LootItemCondition, LootPoolEntry } from '..';

/**
 * Represents a loot pool entry that resolves to the first of
 * its children whose conditions pass. Children after the
 * selected one are not evaluated. Its own weight and quality
 * are always 1 and 0; the pool uses the weight and quality of
 * the selected child.
 */
// @ts-ignore Class inheritance allowed for native defined classes
export class LootAlternativesEntry extends LootPoolEntry {
    private constructor();
    /**
     * @remarks
     * The child entries of this entry, in the order they are
     * evaluated.
     *
     */
    readonly children: LootPoolEntry[];
    /**
     * @remarks
     * The conditions that must pass before any of the children are
     * evaluated.
     *
     */
    readonly conditions: LootItemCondition[];
}

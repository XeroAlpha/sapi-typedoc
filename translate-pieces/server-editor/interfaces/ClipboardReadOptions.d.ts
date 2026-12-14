/**
 * Options used when reading world contents into a
 * ClipboardItem.
 */
export interface ClipboardReadOptions {
    /**
     * @remarks
     * Whether blocks should be captured into the clipboard item.
     * Defaults to true.
     *
     */
    includeBlocks?: boolean;
    /**
     * @remarks
     * Whether entities should be captured into the clipboard item.
     * Defaults to false.
     *
     */
    includeEntities?: boolean;
}

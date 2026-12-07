/* IMPORT */ import { IStatusBarItem, IStatusBarItemCreationParams } from '..';

/**
 * Manager and container for IStatusBarItem objects
 */
export interface IStatusBar {
    /**
     * @remarks
     * Register a status bar item.
     *
     * @param id
     * Unique item identifier.
     * @param props
     * Configuration for the item to create.
     */
    registerItem(id: string, props: IStatusBarItemCreationParams): IStatusBarItem;
    /**
     * @remarks
     * Remove a status bar item from the collection.
     *
     * @param id
     * Unique item identifier.
     */
    unregisterItem(id: string): void;
}

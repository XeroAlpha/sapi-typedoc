/* IMPORT */ import { LocalizedString, StatusBarItemDisplayType } from '..';

/**
 * Properties required to create a status bar item
 */
export interface IStatusBarItemCreationParams {
    /**
     * @remarks
     * Value copied to the clipboard. If omitted, the display value
     * is copied.
     *
     */
    clipboardValue?: LocalizedString;
    /**
     * @remarks
     * Description shown when hovering over the item in Status Bar
     * Options.
     *
     */
    description?: LocalizedString;
    /**
     * @remarks
     * Icon resource displayed in the status bar.
     *
     */
    displayIcon: string;
    /**
     * @remarks
     * Fields shown for this item. Values can be combined as a
     * bitmask.
     *
     */
    displayType: StatusBarItemDisplayType;
    /**
     * @remarks
     * Initial enabled state. If not defined, defaults to true.
     *
     */
    enabled?: boolean;
    /**
     * @remarks
     * Whether the item uses a fixed width. If not defined,
     * defaults to false.
     *
     */
    fixedWidthEnabled?: boolean;
    /**
     * @remarks
     * Desired width as a fraction of the status bar. If not
     * defined, defaults to 0.1 when enabled.
     *
     */
    fixedWidthRatio?: number;
    /**
     * @remarks
     * Text label for the item.
     *
     */
    label: LocalizedString;
    /**
     * @remarks
     * Icon resource displayed in the status bar controls. Defaults
     * to informationIcon.
     *
     */
    registryIcon?: string;
    /**
     * @remarks
     * Sort order for the item. If not defined, defaults to 0.
     *
     */
    sortOrder?: number;
    /**
     * @remarks
     * Display value for the item.
     *
     */
    value: LocalizedString;
    /**
     * @remarks
     * Initial selection in the status bar controls. If not
     * defined, defaults to true.
     *
     */
    visible?: boolean;
}

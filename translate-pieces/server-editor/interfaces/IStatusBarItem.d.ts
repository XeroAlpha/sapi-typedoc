/* IMPORT */ import { LocalizedString } from '..';

export interface IStatusBarItem {
    /**
     * @remarks
     * Unique ID for the item.
     *
     */
    readonly id: string;
    /**
     * @remarks
     * Returns the current display value of the item.
     *
     */
    getValue(): LocalizedString;
    /**
     * @remarks
     * Updates the value copied to the clipboard. Set to undefined
     * to copy the display value.
     *
     * @param value
     * New clipboard value, or undefined to use the display value.
     */
    setClipboardValue(value: LocalizedString | undefined): void;
    /**
     * @remarks
     * Updates the icon displayed in the status bar.
     *
     */
    setDisplayIcon(icon: string): void;
    /**
     * @remarks
     * Updates whether the item is displayed in the status bar.
     *
     */
    setEnabled(enabled: boolean): void;
    /**
     * @remarks
     * Updates the display value of the item.
     *
     * @param value
     * New display value.
     */
    setValue(value: LocalizedString): void;
}

/* IMPORT */ import { DiagnosticsError, DiagnosticsStat } from '..';

/**
 * Represents a registered diagnostics view that can receive
 * stat data to display in the live diagnostics panel in the
 * debugger.
 */
export class DiagnosticsView {
    private constructor();
    /**
     * @remarks
     * Pushes a new set of stats to this diagnostics view to be
     * displayed. For tables, each stat name is a row key: pushing
     * the same name again replaces that row's values without
     * removing other rows. Chart values are samples over time.
     * Stats are scoped to this view and can be pushed at most once
     * per tick.
     *
     * @param stats
     * An array of DiagnosticsStat objects containing the stat
     * names and values to display.
     * @throws {DiagnosticsError}
     */
    pushStats(stats: DiagnosticsStat[]): void;
}

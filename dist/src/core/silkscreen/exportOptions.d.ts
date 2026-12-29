import type { JlcReport, SpecFinding } from './jlcpcb';
export declare const DPI_PRESETS: readonly [600, 1200, 2400, 6000, 12000];
export declare const MIN_DPI = 72;
export declare const MAX_DPI = 20000;
export declare function clampDpi(dpi: number): number;
export declare function clampSingleIndex(index: number, labelCount: number): number;
export declare function dpiPresetFor(dpi: number): number | 'custom';
/** Keep only fail and warn findings from a JLCPCB report. */
export declare function issueFindings(report: JlcReport): SpecFinding[];
export type ExportFormat = 'png' | 'footprint';
export declare const EXPORT_FORMATS: readonly ExportFormat[];
//# sourceMappingURL=exportOptions.d.ts.map
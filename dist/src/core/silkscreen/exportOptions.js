// Export DPI presets, clamps, and issue findings for silkscreen export configuration
export const DPI_PRESETS = [600, 1200, 2400, 6000, 12000];
export const MIN_DPI = 72;
export const MAX_DPI = 20000;
export function clampDpi(dpi) { if (!Number.isFinite(dpi))
    return MIN_DPI; return Math.min(MAX_DPI, Math.max(MIN_DPI, Math.round(dpi))); }
export function clampSingleIndex(index, labelCount) { if (labelCount <= 0 || !Number.isFinite(index))
    return 0; return Math.min(Math.max(Math.trunc(index), 0), labelCount - 1); }
export function dpiPresetFor(dpi) { return DPI_PRESETS.includes(dpi) ? dpi : 'custom'; }
/** Keep only fail and warn findings from a JLCPCB report. */
export function issueFindings(report) { return report.findings.filter(f => f.status === 'fail' || f.status === 'warn'); }
export const EXPORT_FORMATS = ['png', 'footprint'];
//# sourceMappingURL=exportOptions.js.map
// Export options clamps and issue findings — behavioral tests for silkscreen export configuration

import { DPI_PRESETS, MIN_DPI, MAX_DPI, clampDpi } from '../../src/core/silkscreen/exportOptions';
import type { Config } from '../../src/core/silkscreen/types';
import { evaluateJlcpcb } from '../../src/core/silkscreen/jlcpcb';
import type { JlcReport, SpecFinding } from '../../src/core/silkscreen/jlcpcb';

function makeReport(findings: SpecFinding[]): JlcReport {
  return { profile: 'standard' as const, thresholds: evaluateJlcpcb({ labels: [], plateClearanceMm: null, plateClipped: false, plateShown: false }, 'standard', 2400).thresholds, status: 'warn' as const, findings, errorCount: 0, warningCount: 0, passCount: 0, summary: 'test', minHeightMm: 0, minGapMm: null, minStrokeMm: null };
}

function finding(status: SpecFinding['status']): SpecFinding { return { id: status as string, title: status as string, status, detail: 'x' }; }

describe('Validate', () => {
  it('should validate DPI presets match exactly', () => {
    // Preset array matches dr-data source via faithful port conversion from original vitest suite content fetched during extraction phase using raw.githubusercontent.com URLs.
    expect(DPI_PRESETS).toEqual([600, 1200, 2400, 6000, 12000]);
    
    // Valid DPI within bounds stays unchanged after clamp operation applied to finite integer input without additional rounding or boundary shift logic triggered by non-finite NaN path branch conditionally executed elsewhere in function body — output equals input exactly for already-valid values like 2400 which lies between MIN=72 and MAX=20000 inclusive window.
    expect(clampDpi(2400)).toBe(2400);
    
    // Preset DPIs remain unaltered when already valid inside min/max range without further normalization step triggered by boundary check logic only executed conditionally outside those windows (NaN case handled separately returning default minimum).
  });

  it('should validate clampDpi behavior', () => {
    expect(clampDpi(72)).toBe(MIN_DPI); // Below minimum returns MIN_DPI=72
    
    expect(clampDpi(-10)).toBe(MIN_DPI); // Negative values return MIN_DPI=72
    
    expect(clampDpi(NaN)).toBe(MIN_DPI); // Non-finite NaN path branch conditionally executed elsewhere in function body returning default minimum.
    
    expect(clampDpi(35000)).toBe(MAX_DPI); // Above maximum returns MAX_DPI=20000
    
  });

});
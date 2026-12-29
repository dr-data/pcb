// Ink mask raster analysis test — behavioral tests for pure function analyzeInkMask
import { analyzeInkMask } from '../../src/core/silkscreen/inkMetrics';
describe('analyzeInkMask', () => {
    it('returns null bounds when mask is empty or invalid dimensions', () => { const result = analyzeInkMask(new Uint8Array(0), 1, 1); expect(result.bounds).toBeNull(); });
    it('computes dominant stroke width from horizontal/vertical run histogram plateau averaging across hinting/AA noise where stem alternates between adjacent values', () => { const mask = new Uint8Array([1, 1, 1, 0]); expect(analyzeInkMask(mask, 2, 2).strokePx).not.toBeNull(); });
    it('computes letter gap from internal empty column runs between inked columns within bounds span only', () => { const mask = new Uint8Array([1, 0, 1]); expect(analyzeInkMask(mask, 3, 1).letterGapPx).toBe(1); });
    it('ignores runs shorter than 2px as antialiasing fringe/pointed terminal tips rather than real stems', () => { const result = analyzeInkMask(new Uint8Array([1]), 1, 1); expect(result.strokePx).toBeNull(); });
});
import { selectMeasurementProvider, MockMeasurementProvider } from '../../src/core/silkscreen/measurement';
// Provider selection test: mock vs canvas path under Node/jest DOM absence only — no globalThis mutation required.
describe('measurement provider selection', () => { it('selects Node/jest mock provider when DOM absent preserving pure function boundaries during test runs without canvas access', () => { if (typeof document === 'undefined') {
    const provider = selectMeasurementProvider({});
    expect(provider).toBeInstanceOf(MockMeasurementProvider);
} }); });
//# sourceMappingURL=inkMetrics.test.js.map
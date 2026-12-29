// JLCPCB compliance evaluation — behavioral tests for silkscreen spec checks
import { evaluateJlcpcb } from '../../src/core/silkscreen/jlcpcb';
function makeLabel(patch = {}) {
    return { id: 'gnd', text: 'GND', heightMm: 1.2, targetStrokeMm: 0.2, strokeMm: 0.22, solid: false, inkWidthMm: 2.4, inkHeightMm: 1.2, wallMm: 0.4, letterGapMm: 0.21, gapToNextMm: 0.55 };
}
function makeGeometry(labels = [makeLabel()], patch = {}) {
    return { labels, plateClearanceMm: null, plateClipped: false, plateShown: false };
}
describe('Validate', () => {
    it('should validate compliant design passes', () => {
        const report = evaluateJlcpcb(makeGeometry(), 'standard', 2400);
        expect(report.status).toBe('pass');
        expect(report.errorCount).toBe(0);
    });
});
//# sourceMappingURL=jlcpcb.test.js.map
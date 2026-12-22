// Repair test
// Test safe repair policy
import { createRectangle } from '../../src/core/geometry/primitives';
import { safeRepair, dryRunRepair } from '../../src/core/geometry/repair';
describe('Repair', () => {
    it('should safely repair a rectangle', () => {
        const polygon = createRectangle(0, 0, 96.5, 49.5);
        const report = safeRepair(polygon, { tolerance: 0.1, dryRun: false, maxDisplacement: 1 });
        expect(report.appliedRepairs.length).toBe(0);
        expect(report.ambiguousRepairs.length).toBe(0);
        expect(report.rejectedRepairs.length).toBe(0);
    });
    it('should dry run repair without applying', () => {
        const polygon = createRectangle(0, 0, 96.5, 49.5);
        const report = dryRunRepair(polygon, { tolerance: 0.1, dryRun: true, maxDisplacement: 1 });
        expect(report.appliedRepairs.length).toBe(0);
        expect(report.ambiguousRepairs.length).toBe(0);
        expect(report.rejectedRepairs.length).toBe(0);
    });
});
//# sourceMappingURL=repair.test.js.map
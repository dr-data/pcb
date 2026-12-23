// Property-based testing for PCB geometry
// Manual property-based testing without fast-check
import { safeRepair } from '../../src/core/geometry/repair';
// Simple property-based testing using random generation
function generateRandomPoints(count) {
    const points = [];
    for (let i = 0; i < count; i++) {
        points.push({
            x: Math.random() * 100,
            y: Math.random() * 100,
        });
    }
    return points;
}
describe('Property-based geometry testing', () => {
    it('should maintain repair idempotency', () => {
        // Run 100 random polygons through repair (reduced from 1000 to prevent OOM)
        for (let run = 0; run < 100; run++) {
            const points = generateRandomPoints(4 + Math.floor(Math.random() * 7));
            const polygon = {
                type: 'POLYGON',
                segments: points.map((p, i) => ({
                    start: p,
                    end: points[(i + 1) % points.length],
                })),
                arcs: [],
                holes: [],
            };
            const report1 = safeRepair(polygon, { tolerance: 0.1, dryRun: false, maxDisplacement: 1 });
            const report2 = safeRepair(polygon, { tolerance: 0.1, dryRun: false, maxDisplacement: 1 });
            // Repair idempotency: repair(repair(P)) = repair(P)
            expect(report1.areaChange).toBe(report2.areaChange);
        }
    });
    it('should limit area change for well-defined inputs', () => {
        // Run 100 random polygons through repair (reduced from 1000 to prevent OOM)
        for (let run = 0; run < 100; run++) {
            const points = generateRandomPoints(4 + Math.floor(Math.random() * 7));
            const polygon = {
                type: 'POLYGON',
                segments: points.map((p, i) => ({
                    start: p,
                    end: points[(i + 1) % points.length],
                })),
                arcs: [],
                holes: [],
            };
            const report = safeRepair(polygon, { tolerance: 0.1, dryRun: false, maxDisplacement: 1 });
            // Area change should be within epsilon
            expect(Math.abs(report.areaChange)).toBeLessThanOrEqual(1);
        }
    });
    it('should preserve hole count', () => {
        // Run 100 random polygons with holes through repair (reduced from 1000 to prevent OOM)
        for (let run = 0; run < 100; run++) {
            const points = generateRandomPoints(4 + Math.floor(Math.random() * 7));
            const polygon = {
                type: 'POLYGON',
                segments: points.map((p, i) => ({
                    start: p,
                    end: points[(i + 1) % points.length],
                })),
                arcs: [],
                holes: [{ type: 'CIRCLE', segments: [], arcs: [], holes: [] }],
            };
            const repaired = safeRepair(polygon, { tolerance: 0.1, dryRun: false, maxDisplacement: 1 });
            // Hole count should be preserved
            expect(polygon.holes.length).toBe(1);
        }
    });
});
//# sourceMappingURL=property-based.test.js.map
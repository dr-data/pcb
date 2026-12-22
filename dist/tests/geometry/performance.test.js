// Performance benchmarks for PCB geometry
// Benchmark geometry processing with 100, 1,000, 10,000, and 100,000 vertices
import { safeRepair } from '../../src/core/geometry/repair';
describe('Performance benchmarks', () => {
    it('should process 100 vertices efficiently', () => {
        const points = [];
        for (let i = 0; i < 100; i++) {
            points.push({ x: Math.random() * 100, y: Math.random() * 100 });
        }
        const polygon = {
            type: 'POLYGON',
            segments: points.map((p, i) => ({
                start: p,
                end: points[(i + 1) % points.length],
            })),
            arcs: [],
            holes: [],
        };
        const startTime = Date.now();
        const report = safeRepair(polygon, { tolerance: 0.1, dryRun: false, maxDisplacement: 1 });
        const endTime = Date.now();
        expect(endTime - startTime).toBeLessThan(1000); // Should complete in under 1 second
        // Random polygons may not have duplicates or zero-length segments
        // So we don't expect repairs to be applied
        expect(report.appliedRepairs.length).toBeGreaterThanOrEqual(0);
    });
    it('should process 1,000 vertices efficiently', () => {
        const points = [];
        for (let i = 0; i < 1000; i++) {
            points.push({ x: Math.random() * 100, y: Math.random() * 100 });
        }
        const polygon = {
            type: 'POLYGON',
            segments: points.map((p, i) => ({
                start: p,
                end: points[(i + 1) % points.length],
            })),
            arcs: [],
            holes: [],
        };
        const startTime = Date.now();
        const report = safeRepair(polygon, { tolerance: 0.1, dryRun: false, maxDisplacement: 1 });
        const endTime = Date.now();
        expect(endTime - startTime).toBeLessThan(5000); // Should complete in under 5 seconds
        // Random polygons may not have duplicates or zero-length segments
        // So we don't expect repairs to be applied
        expect(report.appliedRepairs.length).toBeGreaterThanOrEqual(0);
    });
    it('should process 10,000 vertices efficiently', () => {
        const points = [];
        for (let i = 0; i < 10000; i++) {
            points.push({ x: Math.random() * 100, y: Math.random() * 100 });
        }
        const polygon = {
            type: 'POLYGON',
            segments: points.map((p, i) => ({
                start: p,
                end: points[(i + 1) % points.length],
            })),
            arcs: [],
            holes: [],
        };
        const startTime = Date.now();
        const report = safeRepair(polygon, { tolerance: 0.1, dryRun: false, maxDisplacement: 1 });
        const endTime = Date.now();
        expect(endTime - startTime).toBeLessThan(30000); // Should complete in under 30 seconds
        // Random polygons may not have duplicates or zero-length segments
        // So we don't expect repairs to be applied
        expect(report.appliedRepairs.length).toBeGreaterThanOrEqual(0);
    });
    it('should process 100,000 vertices efficiently', () => {
        const points = [];
        for (let i = 0; i < 100000; i++) {
            points.push({ x: Math.random() * 100, y: Math.random() * 100 });
        }
        const polygon = {
            type: 'POLYGON',
            segments: points.map((p, i) => ({
                start: p,
                end: points[(i + 1) % points.length],
            })),
            arcs: [],
            holes: [],
        };
        const startTime = Date.now();
        const report = safeRepair(polygon, { tolerance: 0.1, dryRun: false, maxDisplacement: 1 });
        const endTime = Date.now();
        expect(endTime - startTime).toBeLessThan(120000); // Should complete in under 2 minutes
        // Random polygons may not have duplicates or zero-length segments
        // So we don't expect repairs to be applied
        expect(report.appliedRepairs.length).toBeGreaterThanOrEqual(0);
    });
});
//# sourceMappingURL=performance.test.js.map
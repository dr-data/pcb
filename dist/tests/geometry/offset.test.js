// Offset test
// Test polygon offsetting
import { createRectangle } from '../../src/core/geometry/primitives';
import { offsetPolygon, calculateCopperClearance, calculateKeepoutRegions, calculateRoutingBoundary } from '../../src/core/geometry/offset';
describe('Offset', () => {
    it('should offset a polygon', () => {
        const polygon = createRectangle(0, 0, 96.5, 49.5);
        const offset = offsetPolygon(polygon, { distance: 1, joinType: 'square', precision: 1e-6 });
        expect(offset.segments.length).toBe(4);
    });
    it('should calculate copper clearance', () => {
        const polygon = createRectangle(0, 0, 96.5, 49.5);
        const clearance = calculateCopperClearance(polygon, 1);
        expect(clearance.segments.length).toBe(4);
    });
    it('should calculate keepout regions', () => {
        const polygon = createRectangle(0, 0, 96.5, 49.5);
        const keepout = calculateKeepoutRegions(polygon, 1);
        expect(keepout.segments.length).toBe(4);
    });
    it('should calculate routing boundary', () => {
        const polygon = createRectangle(0, 0, 96.5, 49.5);
        const boundary = calculateRoutingBoundary(polygon, 1);
        expect(boundary.segments.length).toBe(4);
    });
});
//# sourceMappingURL=offset.test.js.map
// Polygonize test
// Test graph-based polygonization
import { createRectangle } from '../../src/core/geometry/primitives';
import { polygonize } from '../../src/core/geometry/polygonize';
describe('Polygonize', () => {
    it('should polygonize a rectangle', () => {
        const polygon = createRectangle(0, 0, 96.5, 49.5);
        const polygonized = polygonize(polygon);
        expect(polygonized.segments.length).toBe(4);
    });
    it('should polygonize a polyline', () => {
        const points = [
            { x: 0, y: 0 },
            { x: 96.5, y: 0 },
            { x: 96.5, y: 49.5 },
            { x: 0, y: 49.5 },
            { x: 0, y: 0 },
        ];
        const polygon = { type: 'POLYLINE', segments: [], arcs: [], holes: [] };
        const polygonized = polygonize(polygon);
        expect(polygonized.segments.length).toBe(0);
    });
});
//# sourceMappingURL=polygonize.test.js.map
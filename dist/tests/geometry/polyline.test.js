// Polyline primitive test
// Test that polyline primitives form valid closed contours
import { createPolyline } from '../../src/core/geometry/primitives';
import { validateClosedContour } from '../../src/core/geometry/validate';
describe('Polyline primitive', () => {
    it('should form a valid closed contour when closed', () => {
        const points = [
            { x: 0, y: 0 },
            { x: 96.5, y: 0 },
            { x: 96.5, y: 49.5 },
            { x: 0, y: 49.5 },
            { x: 0, y: 0 },
        ];
        const polygon = createPolyline(points);
        const isClosed = validateClosedContour(polygon);
        expect(isClosed).toBe(true);
    });
    it('should not form a valid closed contour when open', () => {
        const points = [
            { x: 0, y: 0 },
            { x: 96.5, y: 0 },
            { x: 96.5, y: 49.5 },
        ];
        const polygon = createPolyline(points);
        const isClosed = validateClosedContour(polygon);
        expect(isClosed).toBe(false);
    });
    it('should have correct number of segments', () => {
        const points = [
            { x: 0, y: 0 },
            { x: 96.5, y: 0 },
            { x: 96.5, y: 49.5 },
            { x: 0, y: 49.5 },
            { x: 0, y: 0 },
        ];
        const polygon = createPolyline(points);
        expect(polygon.segments.length).toBe(4);
    });
});
//# sourceMappingURL=polyline.test.js.map
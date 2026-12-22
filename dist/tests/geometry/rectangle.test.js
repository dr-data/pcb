// Rectangle primitive test
// Test that rectangle primitives form valid closed contours
import { createRectangle } from '../../src/core/geometry/primitives';
import { validateClosedContour } from '../../src/core/geometry/validate';
describe('Rectangle primitive', () => {
    it('should form a valid closed contour', () => {
        const polygon = createRectangle(0, 0, 96.5, 49.5);
        const isClosed = validateClosedContour(polygon);
        expect(isClosed).toBe(true);
    });
    it('should have 4 segments', () => {
        const polygon = createRectangle(0, 0, 96.5, 49.5);
        expect(polygon.segments.length).toBe(4);
    });
    it('should have no holes', () => {
        const polygon = createRectangle(0, 0, 96.5, 49.5);
        expect(polygon.holes.length).toBe(0);
    });
});
//# sourceMappingURL=rectangle.test.js.map
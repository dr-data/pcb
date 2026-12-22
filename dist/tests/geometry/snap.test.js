// Snap test
// Test endpoint snapping within tolerance
import { createRectangle } from '../../src/core/geometry/primitives';
import { snapEndpoints } from '../../src/core/geometry/snap';
describe('Snap', () => {
    it('should snap endpoints within tolerance', () => {
        const polygon = createRectangle(0, 0, 96.5, 49.5);
        const snapped = snapEndpoints(polygon, 0.1);
        expect(snapped.segments.length).toBe(4);
    });
    it('should not change polygon shape when endpoints are already coincident', () => {
        const polygon = createRectangle(0, 0, 96.5, 49.5);
        const snapped = snapEndpoints(polygon, 0.1);
        expect(snapped.segments.length).toBe(4);
    });
});
//# sourceMappingURL=snap.test.js.map
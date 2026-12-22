// Validate test
// Test geometry validation
import { createRectangle } from '../../src/core/geometry/primitives';
import { validateClosedContour, validateTopology, validateManufacturingConstraints } from '../../src/core/geometry/validate';
describe('Validate', () => {
    it('should validate a closed contour', () => {
        const polygon = createRectangle(0, 0, 96.5, 49.5);
        const isClosed = validateClosedContour(polygon);
        expect(isClosed).toBe(true);
    });
    it('should validate topology', () => {
        const polygon = createRectangle(0, 0, 96.5, 49.5);
        const result = validateTopology(polygon);
        expect(result.isValid).toBe(true);
        expect(result.isClosedContour).toBe(true);
        expect(result.hasHoles).toBe(false);
        expect(result.holeCount).toBe(0);
    });
    it('should validate manufacturing constraints', () => {
        const polygon = createRectangle(0, 0, 96.5, 49.5);
        const result = validateManufacturingConstraints(polygon, 0.1);
        expect(result.isValid).toBe(true);
        expect(result.isClosedContour).toBe(true);
        expect(result.hasHoles).toBe(false);
        expect(result.holeCount).toBe(0);
    });
});
//# sourceMappingURL=validate.test.js.map
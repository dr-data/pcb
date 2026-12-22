// Normalize test
// Test coordinate normalization and winding normalization
import { createRectangle } from '../../src/core/geometry/primitives';
import { removeDuplicateVertices, removeZeroLengthSegments, normalizeWinding, normalizeCoordinates } from '../../src/core/geometry/normalize';
describe('Normalize', () => {
    it('should remove duplicate vertices', () => {
        const polygon = createRectangle(0, 0, 96.5, 49.5);
        const normalized = removeDuplicateVertices(polygon);
        expect(normalized.segments.length).toBe(4);
    });
    it('should remove zero-length segments', () => {
        const polygon = createRectangle(0, 0, 96.5, 49.5);
        const normalized = removeZeroLengthSegments(polygon);
        expect(normalized.segments.length).toBe(4);
    });
    it('should normalize winding', () => {
        const polygon = createRectangle(0, 0, 96.5, 49.5);
        const normalized = normalizeWinding(polygon);
        expect(normalized.segments.length).toBe(4);
    });
    it('should normalize coordinates', () => {
        const polygon = createRectangle(0, 0, 96.5, 49.5);
        const normalized = normalizeCoordinates(polygon, 'mil');
        expect(normalized.segments.length).toBe(4);
    });
});
//# sourceMappingURL=normalize.test.js.map
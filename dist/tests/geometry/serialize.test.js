// Serialize test
// Test geometry serialization and deserialization
import { createRectangle } from '../../src/core/geometry/primitives';
import { serializePolygon, deserializePolygon } from '../../src/core/geometry/serialize';
describe('Serialize', () => {
    it('should serialize a polygon to JSON', () => {
        const polygon = createRectangle(0, 0, 96.5, 49.5);
        const json = serializePolygon(polygon);
        expect(json).toContain('RECT');
        expect(json).toContain('segments');
    });
    it('should deserialize a polygon from JSON', () => {
        const polygon = createRectangle(0, 0, 96.5, 49.5);
        const json = serializePolygon(polygon);
        const deserialized = deserializePolygon(json);
        expect(deserialized.type).toBe('RECT');
        expect(deserialized.segments.length).toBe(4);
    });
    it('should round-trip serialize and deserialize', () => {
        const polygon = createRectangle(0, 0, 96.5, 49.5);
        const json = serializePolygon(polygon);
        const deserialized = deserializePolygon(json);
        expect(deserialized.segments.length).toBe(polygon.segments.length);
        expect(deserialized.holes.length).toBe(polygon.holes.length);
    });
});
//# sourceMappingURL=serialize.test.js.map
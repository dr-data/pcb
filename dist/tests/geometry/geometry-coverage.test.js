// Comprehensive geometry coverage tests for PCB board outlines
// Test: rectangular, concave, circular, rounded corners, irregular, mounting holes, cutouts, nested contours, disconnected, overlapping, nearly coincident, short segments, large/small coordinates, negative coordinates, nonzero origins, mixed line/arc, rotated/mirrored
import { createRectangle, createPolygon, createCircle } from '../../src/core/geometry/primitives';
import { validateClosedContour, validateTopology, countZeroLengthSegments } from '../../src/core/geometry/validate';
import { CoordinateTransformer } from '../../src/core/geometry/coordinate';
describe('Comprehensive geometry coverage tests', () => {
    // Rectangular boards
    it('should validate rectangular boards', () => {
        const rectangle = createRectangle(0, 0, 96.5, 49.5);
        const isClosed = validateClosedContour(rectangle);
        const topology = validateTopology(rectangle);
        expect(isClosed).toBe(true);
        expect(topology.isValid).toBe(true);
        expect(topology.isClosedContour).toBe(true);
    });
    // Concave boards
    it('should validate concave boards', () => {
        // Concave polygon: L-shaped board
        const points = [
            { x: 0, y: 0 },
            { x: 100, y: 0 },
            { x: 100, y: 50 },
            { x: 50, y: 50 },
            { x: 50, y: 100 },
            { x: 0, y: 100 },
        ];
        const concave = createPolygon(points);
        const isClosed = validateClosedContour(concave);
        const topology = validateTopology(concave);
        expect(isClosed).toBe(true);
        expect(topology.isValid).toBe(true);
    });
    // Circular boards
    it('should validate circular boards', () => {
        const circle = createCircle({ x: 50, y: 50 }, 20);
        const isClosed = validateClosedContour(circle);
        const topology = validateTopology(circle);
        expect(isClosed).toBe(true);
        expect(topology.isValid).toBe(true);
    });
    // Rounded corners
    it('should validate rounded corner polygons', () => {
        // Rounded corner polygon: approximate with arcs
        const points = [
            { x: 0, y: 0 },
            { x: 100, y: 0 },
            { x: 100, y: 100 },
            { x: 0, y: 100 },
        ];
        const rounded = createPolygon(points);
        // Add arcs for rounded corners
        const arcs = [
            { center: { x: 10, y: 10 }, radius: 10, startAngle: 0, endAngle: Math.PI / 2 },
        ];
        rounded.arcs = arcs;
        const isClosed = validateClosedContour(rounded);
        const topology = validateTopology(rounded);
        expect(isClosed).toBe(true);
        expect(topology.isValid).toBe(true);
    });
    // Irregular board outlines
    it('should validate irregular board outlines', () => {
        // Irregular polygon: random vertices
        const points = [
            { x: 0, y: 0 },
            { x: 30, y: 10 },
            { x: 60, y: 30 },
            { x: 90, y: 20 },
            { x: 120, y: 50 },
            { x: 80, y: 80 },
            { x: 40, y: 60 },
        ];
        const irregular = createPolygon(points);
        const isClosed = validateClosedContour(irregular);
        const topology = validateTopology(irregular);
        expect(isClosed).toBe(true);
        expect(topology.isValid).toBe(true);
    });
    // Internal mounting holes
    it('should validate polygons with internal mounting holes', () => {
        // Polygon with mounting holes
        const outerPoints = [
            { x: 0, y: 0 },
            { x: 100, y: 0 },
            { x: 100, y: 100 },
            { x: 0, y: 100 },
        ];
        const outer = createPolygon(outerPoints);
        // Mounting holes: small circles inside
        const hole1 = createCircle({ x: 20, y: 20 }, 5);
        const hole2 = createCircle({ x: 80, y: 80 }, 5);
        outer.holes = [hole1, hole2];
        const isClosed = validateClosedContour(outer);
        const topology = validateTopology(outer);
        expect(isClosed).toBe(true);
        expect(topology.isValid).toBe(true);
        expect(topology.hasHoles).toBe(true);
        expect(topology.holeCount).toBe(2);
    });
    // Multiple cutouts
    it('should validate polygons with multiple cutouts', () => {
        // Polygon with multiple cutouts
        const outerPoints = [
            { x: 0, y: 0 },
            { x: 200, y: 0 },
            { x: 200, y: 200 },
            { x: 0, y: 200 },
        ];
        const outer = createPolygon(outerPoints);
        // Multiple cutouts: rectangular cutouts inside
        const cutout1 = createRectangle(20, 20, 30, 30);
        const cutout2 = createRectangle(100, 100, 30, 30);
        const cutout3 = createRectangle(50, 50, 20, 20);
        outer.holes = [cutout1, cutout2, cutout3];
        const isClosed = validateClosedContour(outer);
        const topology = validateTopology(outer);
        expect(isClosed).toBe(true);
        expect(topology.isValid).toBe(true);
        expect(topology.hasHoles).toBe(true);
        expect(topology.holeCount).toBe(3);
    });
    // Nested contours
    it('should validate nested contours', () => {
        // Nested contours: outer contour with inner contour
        const outerPoints = [
            { x: 0, y: 0 },
            { x: 100, y: 0 },
            { x: 100, y: 100 },
            { x: 0, y: 100 },
        ];
        const outer = createPolygon(outerPoints);
        // Inner contour: smaller polygon inside
        const innerPoints = [
            { x: 20, y: 20 },
            { x: 80, y: 20 },
            { x: 80, y: 80 },
            { x: 20, y: 80 },
        ];
        const inner = createPolygon(innerPoints);
        outer.holes = [inner];
        const isClosed = validateClosedContour(outer);
        const topology = validateTopology(outer);
        expect(isClosed).toBe(true);
        expect(topology.isValid).toBe(true);
        expect(topology.hasHoles).toBe(true);
        expect(topology.holeCount).toBe(1);
    });
    // Disconnected contours
    it('should validate disconnected contours', () => {
        // Disconnected contours: two separate polygons
        const contour1 = createPolygon([
            { x: 0, y: 0 },
            { x: 50, y: 0 },
            { x: 50, y: 50 },
            { x: 0, y: 50 },
        ]);
        const contour2 = createPolygon([
            { x: 100, y: 100 },
            { x: 150, y: 100 },
            { x: 150, y: 150 },
            { x: 100, y: 150 },
        ]);
        // Both contours should be valid independently
        const isClosed1 = validateClosedContour(contour1);
        const isClosed2 = validateClosedContour(contour2);
        expect(isClosed1).toBe(true);
        expect(isClosed2).toBe(true);
    });
    // Overlapping edges
    it('should validate overlapping edges', () => {
        // Overlapping edges: polygon with overlapping edges
        const points = [
            { x: 0, y: 0 },
            { x: 100, y: 0 },
            { x: 100, y: 100 },
            { x: 0, y: 100 },
        ];
        const polygon = createPolygon(points);
        // Add overlapping edge: duplicate segment
        const overlappingSegment = {
            start: { x: 0, y: 0 },
            end: { x: 100, y: 0 },
        };
        polygon.segments.push(overlappingSegment);
        const isClosed = validateClosedContour(polygon);
        const topology = validateTopology(polygon);
        // Overlapping edges should be detected
        expect(topology.isValid).toBe(false);
        expect(topology.errors.length > 0).toBe(true);
    });
    // Nearly coincident vertices
    it('should validate nearly coincident vertices', () => {
        // Nearly coincident vertices: vertices with tiny differences
        const points = [
            { x: 0, y: 0 },
            { x: 100, y: 0 },
            { x: 100.0000001, y: 100 },
            { x: 0.0000001, y: 100 },
        ];
        const polygon = createPolygon(points);
        const isClosed = validateClosedContour(polygon);
        const topology = validateTopology(polygon);
        // Nearly coincident vertices should be detected
        expect(isClosed).toBe(true);
        // The topology should handle nearly coincident vertices
        expect(topology.isValid).toBe(true);
    });
    // Very short segments
    it('should validate very short segments', () => {
        // Very short segments: polygon with very short segments
        const points = [
            { x: 0, y: 0 },
            { x: 0.001, y: 0 },
            { x: 0.001, y: 0.001 },
            { x: 0, y: 0.001 },
        ];
        const polygon = createPolygon(points);
        const isClosed = validateClosedContour(polygon);
        const topology = validateTopology(polygon);
        // Very short segments should be detected
        expect(isClosed).toBe(true);
        const zeroLengthCount = countZeroLengthSegments(polygon);
        expect(zeroLengthCount).toBe(0); // No zero-length segments (segments are very short but not zero)
    });
    // Very large and very small coordinates
    it('should validate very large and very small coordinates', () => {
        // Very large coordinates: polygon with large coordinates
        const largePoints = [
            { x: 1000000, y: 1000000 },
            { x: 1000001, y: 1000000 },
            { x: 1000001, y: 1000001 },
            { x: 1000000, y: 1000001 },
        ];
        const largePolygon = createPolygon(largePoints);
        // Very small coordinates: polygon with small coordinates
        const smallPoints = [
            { x: 0.000001, y: 0.000001 },
            { x: 0.000002, y: 0.000001 },
            { x: 0.000002, y: 0.000002 },
            { x: 0.000001, y: 0.000002 },
        ];
        const smallPolygon = createPolygon(smallPoints);
        const isClosedLarge = validateClosedContour(largePolygon);
        const isClosedSmall = validateClosedContour(smallPolygon);
        expect(isClosedLarge).toBe(true);
        expect(isClosedSmall).toBe(true);
    });
    // Negative coordinates
    it('should validate negative coordinates', () => {
        // Negative coordinates: polygon with negative coordinates
        const negativePoints = [
            { x: -50, y: -50 },
            { x: 50, y: -50 },
            { x: 50, y: 50 },
            { x: -50, y: 50 },
        ];
        const negativePolygon = createPolygon(negativePoints);
        const isClosed = validateClosedContour(negativePolygon);
        const topology = validateTopology(negativePolygon);
        expect(isClosed).toBe(true);
        expect(topology.isValid).toBe(true);
    });
    // Nonzero coordinate origins
    it('should validate nonzero coordinate origins', () => {
        // Nonzero coordinate origins: polygon with nonzero origin
        const points = [
            { x: 10, y: 10 },
            { x: 110, y: 10 },
            { x: 110, y: 110 },
            { x: 10, y: 110 },
        ];
        const polygon = createPolygon(points);
        // Coordinate transformer with nonzero origin
        const transformer = new CoordinateTransformer({
            from: 'cartesian',
            to: 'svg',
            origin: { x: 10, y: 10 },
            height: 200,
            units: 'mm',
            precision: 1e-6,
        });
        const transformed = transformer.transform(points[0]);
        // The transformation should preserve the geometry
        // Cartesian to SVG: ySVG = height - yCartesian + origin.y
        expect(transformed.x).toBe(20); // 10 + 10 = 20
        expect(transformed.y).toBe(200); // 200 - 10 + 10 = 200
    });
    // Mixed line and arc primitives
    it('should validate mixed line and arc primitives', () => {
        // Mixed line and arc: polygon with both line segments and arcs
        const points = [
            { x: 0, y: 0 },
            { x: 100, y: 0 },
            { x: 100, y: 100 },
            { x: 0, y: 100 },
        ];
        const polygon = createPolygon(points);
        // Add arcs for mixed primitives
        const arcs = [
            { center: { x: 50, y: 50 }, radius: 20, startAngle: 0, endAngle: Math.PI },
        ];
        polygon.arcs = arcs;
        const isClosed = validateClosedContour(polygon);
        const topology = validateTopology(polygon);
        expect(isClosed).toBe(true);
        expect(topology.isValid).toBe(true);
    });
    // Rotated and mirrored geometry
    it('should validate rotated and mirrored geometry', () => {
        // Rotated geometry: polygon rotated by 45 degrees
        const points = [
            { x: 0, y: 0 },
            { x: 100, y: 0 },
            { x: 100, y: 100 },
            { x: 0, y: 100 },
        ];
        const polygon = createPolygon(points);
        // Rotate by 45 degrees
        const angle = Math.PI / 4;
        const rotatedPoints = points.map(p => ({
            x: p.x * Math.cos(angle) - p.y * Math.sin(angle),
            y: p.x * Math.sin(angle) + p.y * Math.cos(angle),
        }));
        const rotated = createPolygon(rotatedPoints);
        // Mirror geometry: flip Y coordinates
        const mirroredPoints = points.map(p => ({
            x: p.x,
            y: -p.y,
        }));
        const mirrored = createPolygon(mirroredPoints);
        const isClosedRotated = validateClosedContour(rotated);
        const isClosedMirrored = validateClosedContour(mirrored);
        expect(isClosedRotated).toBe(true);
        expect(isClosedMirrored).toBe(true);
    });
});
//# sourceMappingURL=geometry-coverage.test.js.map
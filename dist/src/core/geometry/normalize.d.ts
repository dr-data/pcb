import { Polygon } from './primitives';
export declare function removeDuplicateVertices(polygon: Polygon): Polygon;
export declare function removeZeroLengthSegments(polygon: Polygon): Polygon;
export declare function normalizeWinding(polygon: Polygon): Polygon;
export declare function normalizeCoordinates(polygon: Polygon, targetUnits: 'mm' | 'mil'): Polygon;
//# sourceMappingURL=normalize.d.ts.map
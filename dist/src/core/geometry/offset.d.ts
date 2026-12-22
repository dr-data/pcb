import { Polygon } from './primitives';
export interface OffsetOptions {
    distance: number;
    joinType: 'square' | 'round' | 'miter';
    precision: number;
}
export declare function offsetPolygon(polygon: Polygon, options: OffsetOptions): Polygon;
export declare function calculateCopperClearance(polygon: Polygon, distance: number): Polygon;
export declare function calculateKeepoutRegions(polygon: Polygon, distance: number): Polygon;
export declare function calculateRoutingBoundary(polygon: Polygon, distance: number): Polygon;
//# sourceMappingURL=offset.d.ts.map
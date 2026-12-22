import { Point, Polygon, Segment } from './primitives';
export declare class PlanarGraph {
    private nodes;
    private edges;
    constructor(points: Point[]);
    extractContours(): Polygon[];
    private findIndex;
}
export declare class BentleyOttmann {
    private segments;
    private events;
    constructor(segments: Segment[]);
    detectIntersections(): Segment[];
}
export declare function polygonize(polygon: Polygon): Polygon;
export declare function calculateSignedArea(polygon: Polygon): number;
export declare function classifyHoles(polygon: Polygon): Polygon[];
//# sourceMappingURL=polygonize.d.ts.map
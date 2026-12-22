import { Point, Polygon } from './primitives';
export declare class SpatialHash {
    private cellSize;
    private cells;
    constructor(cellSize: number);
    private hashKey;
    insert(point: Point): void;
    findNearby(point: Point, tolerance: number): Point[];
}
export declare class UnionFind {
    private parent;
    constructor(points: Point[]);
    find(i: number): number;
    union(i: number, j: number): void;
    cluster(points: Point[], tolerance: number): Map<number, Point[]>;
}
export declare function snapEndpoints(polygon: Polygon, tolerance: number): Polygon;
//# sourceMappingURL=snap.d.ts.map
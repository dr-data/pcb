export interface Point {
    x: number;
    y: number;
}
export interface Segment {
    start: Point;
    end: Point;
}
export interface Arc {
    center: Point;
    radius: number;
    startAngle: number;
    endAngle: number;
}
export type PrimitiveType = 'RECT' | 'LINE' | 'POLYLINE' | 'POLYGON' | 'CIRCLE' | 'ARC';
export interface Polygon {
    type: PrimitiveType;
    segments: Segment[];
    arcs: Arc[];
    holes: Polygon[];
}
export interface BoardOutline {
    outerContour: Polygon;
    innerCutouts: Polygon[];
    layerId: number;
    units: 'mm' | 'mil';
}
export declare function convertUnits(point: Point, from: 'mm' | 'mil', to: 'mm' | 'mil'): Point;
export declare function createRectangle(x: number, y: number, width: number, height: number): Polygon;
export declare function createPolyline(points: Point[]): Polygon;
export declare function createPolygon(points: Point[], holes?: Polygon[]): Polygon;
export declare function createCircle(center: Point, radius: number): Polygon;
//# sourceMappingURL=primitives.d.ts.map
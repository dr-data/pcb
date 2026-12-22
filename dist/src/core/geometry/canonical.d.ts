import { Point, Arc } from './primitives';
export type CanonicalPrimitiveType = 'RECT' | 'LINE' | 'POLYLINE' | 'POLYGON' | 'CIRCLE' | 'ARC' | 'CONCAVE' | 'ROUNDED' | 'CUTOUT';
export interface CanonicalGeometry {
    type: CanonicalPrimitiveType;
    vertices: Point[];
    arcs: Arc[];
    holes: CanonicalGeometry[];
    winding: 'CW' | 'CCW';
    area: number;
    isClosedContour: boolean;
    hasValidTopology: boolean;
}
export type CoordinateSystem = 'cartesian' | 'svg';
export type Unit = 'mm' | 'mil';
export interface CoordinateTransformation {
    x: number;
    y: number;
}
export declare function transformCoordinates(point: Point, from: CoordinateSystem, to: CoordinateSystem): CoordinateTransformation;
export declare function transformCoordinatesWithOrigin(point: Point, from: CoordinateSystem, to: CoordinateSystem, origin: Point): CoordinateTransformation;
export declare function normalizeUnits(point: Point, from: Unit, to: Unit): CoordinateTransformation;
export declare function decodePrimitive(source: any[]): CanonicalGeometry;
export declare function encodePrimitive(geometry: CanonicalGeometry): any[];
export declare function normalizeWinding(geometry: CanonicalGeometry): CanonicalGeometry;
export declare function snapEndpoints(geometry: CanonicalGeometry, tolerance: number): CanonicalGeometry;
export declare function detectSelfIntersections(geometry: CanonicalGeometry): number;
export declare function polygonize(geometry: CanonicalGeometry): CanonicalGeometry;
export declare function closeContour(geometry: CanonicalGeometry): CanonicalGeometry;
export declare function validateGeometry(geometry: CanonicalGeometry): boolean;
export declare function repairGeometry(geometry: CanonicalGeometry, tolerance: number): CanonicalGeometry;
//# sourceMappingURL=canonical.d.ts.map
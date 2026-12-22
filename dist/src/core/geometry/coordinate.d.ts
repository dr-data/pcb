import { Point } from './primitives';
export type CoordinateSystem = 'cartesian' | 'svg';
export type Unit = 'mm' | 'mil';
export interface CoordinateTransformation {
    x: number;
    y: number;
}
export interface CoordinateTransformerOptions {
    from: CoordinateSystem;
    to: CoordinateSystem;
    origin: Point;
    height: number;
    units: Unit;
    precision: number;
}
export declare class CoordinateTransformer {
    private options;
    constructor(options: CoordinateTransformerOptions);
    transform(point: Point): CoordinateTransformation;
    transformWithUnits(point: Point, fromUnits: Unit, toUnits: Unit): CoordinateTransformation;
    transformWithPrecision(point: Point, precision: number): CoordinateTransformation;
    getPrecision(): number;
    verifyRoundTrip(point: Point): boolean;
}
export declare function createBoardOutlineTransformer(height: number, origin: Point, precision: number): CoordinateTransformer;
export declare function transformBoardOutline(vertices: Point[], transformer: CoordinateTransformer): Point[];
export declare function verifyCoordinateTransformation(vertices: Point[], transformer: CoordinateTransformer): boolean;
//# sourceMappingURL=coordinate.d.ts.map
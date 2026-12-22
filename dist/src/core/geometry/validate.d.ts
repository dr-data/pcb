import { Polygon } from './primitives';
export interface ValidationResult {
    isValid: boolean;
    errors: string[];
    warnings: string[];
    isClosedContour: boolean;
    hasHoles: boolean;
    holeCount: number;
}
export declare function validateClosedContour(polygon: Polygon): boolean;
export declare function validateTopology(polygon: Polygon): ValidationResult;
export declare function countDuplicateVertices(polygon: Polygon): number;
export declare function countZeroLengthSegments(polygon: Polygon): number;
export declare function detectSelfIntersections(polygon: Polygon): number;
export declare function validateManufacturingConstraints(polygon: Polygon, tolerance: number): ValidationResult;
//# sourceMappingURL=validate.d.ts.map
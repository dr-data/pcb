import { Polygon } from '../core/geometry/primitives';
import { ValidationResult } from '../core/geometry/validate';
export interface ValidateCLIOptions {
    geometry: boolean;
    topology: boolean;
}
export declare function validateGeometry(polygon: Polygon): ValidationResult;
export declare function validateTopologyCLI(polygon: Polygon): ValidationResult;
//# sourceMappingURL=validate.d.ts.map
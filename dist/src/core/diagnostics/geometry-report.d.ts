import { Polygon } from '../geometry/primitives';
import { ValidationResult } from '../geometry/validate';
import { RepairReport } from '../geometry/repair';
export interface GeometryReport {
    validation: ValidationResult;
    repair: RepairReport;
    warnings: string[];
    errors: string[];
}
export declare function generateGeometryReport(polygon: Polygon, tolerance: number): GeometryReport;
//# sourceMappingURL=geometry-report.d.ts.map
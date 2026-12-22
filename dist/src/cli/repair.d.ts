import { Polygon } from '../core/geometry/primitives';
import { RepairReport } from '../core/geometry/repair';
export interface RepairCLIOptions {
    outline: boolean;
    dryRun: boolean;
    apply: boolean;
    tolerance: number;
}
export declare function repairOutline(polygon: Polygon, options: RepairCLIOptions): RepairReport;
//# sourceMappingURL=repair.d.ts.map
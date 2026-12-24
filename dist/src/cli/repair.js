// CLI repair command for PCB geometry
// Repair board outline geometry using real repair engine
import { generalizedRepair, dryRunRepair } from '../core/geometry/repair';
// Repair board outline using real repair engine
export function repairOutline(polygon, options) {
    // Real implementation: repair actual geometry using real repair engine
    const repairOptions = {
        tolerance: options.tolerance,
        dryRun: options.dryRun,
        maxDisplacement: options.tolerance,
    };
    if (options.dryRun) {
        return dryRunRepair(polygon, repairOptions);
    }
    return generalizedRepair(polygon, repairOptions);
}
//# sourceMappingURL=repair.js.map
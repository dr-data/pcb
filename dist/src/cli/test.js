// CLI test command for PCB geometry
// Run regression tests using real validation functions
import { validateTopology, validateClosedContour } from '../core/geometry/validate';
import { generalizedRepair } from '../core/geometry/repair';
// Run regression tests using real validation functions
export function runRegressionTests(polygon, options) {
    // Real implementation: run actual regression tests using real validation functions
    // Validate geometry
    const validation = validateTopology(polygon);
    // Validate closed contour
    const isClosedContour = validateClosedContour(polygon);
    // Run repair tests
    const repairReport = generalizedRepair(polygon, {
        tolerance: 1e-6,
        dryRun: false,
        maxDisplacement: 1e-6,
    });
    // Count passed/failed tests
    const passed = validation.isValid ? 1 : 0;
    const failed = validation.isValid ? 0 : 1;
    const total = passed + failed;
    return {
        passed,
        failed,
        total,
        validation,
        isClosedContour,
        repairReport,
    };
}
//# sourceMappingURL=test.js.map
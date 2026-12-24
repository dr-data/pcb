// CLI export command for PCB geometry
// Export PCB with validation first using real Gerber adapter
import { validateClosedContour } from '../core/geometry/validate';
// Export PCB using real Gerber adapter
export function exportPCB(polygon, adapter, options) {
    // Real implementation: export actual PCB using real Gerber adapter
    // Validate the polygon first if validateFirst is true
    if (options.validateFirst) {
        const isClosedContour = validateClosedContour(polygon);
        if (!isClosedContour) {
            throw new Error('Polygon is not a closed contour. Cannot export.');
        }
    }
    // Export Gerber file using the real adapter
    return adapter.exportGerber(polygon, options.filename);
}
//# sourceMappingURL=export.js.map
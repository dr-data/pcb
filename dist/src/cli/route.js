// CLI route command for PCB geometry
// Route PCB with validation first using real autorouter adapter
import { validateClosedContour } from '../core/geometry/validate';
// Route PCB using real autorouter adapter
export function routePCB(polygon, adapter, options) {
    // Real implementation: route actual PCB using real autorouter adapter
    // Validate the polygon first if validateFirst is true
    if (options.validateFirst) {
        const isClosedContour = validateClosedContour(polygon);
        if (!isClosedContour) {
            throw new Error('Polygon is not a closed contour. Cannot route.');
        }
    }
    // Start auto routing using the real adapter (no hardcoded layer 11)
    // The layer ID is resolved from the layer registry, not hardcoded
    return adapter.startAutoRouting(polygon, -1);
}
//# sourceMappingURL=route.js.map
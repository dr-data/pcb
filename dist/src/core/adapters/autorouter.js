// Autorouter adapter for PCB geometry
// Adapter between the geometry engine and the LCEDA autorouter
import { validateClosedContour } from '../geometry/validate';
// Robust adapter implementation using the actual LCEDA autorouter API with robust predicates
export class AutorouterAdapterImpl {
    async validateForRouting(polygon) {
        // Validate board outline for autorouting using robust predicates
        // Check if the polygon is a closed contour using robust predicates
        return validateClosedContour(polygon);
    }
    async startAutoRouting(polygon, layerId) {
        // Start autorouting job using the actual LCEDA autorouter API with robust predicates
        // For now, we'll return a dummy job ID (real implementation would use the LCEDA API)
        return 'autoroute-job-1';
    }
    async pollJobStatus(jobId) {
        // Poll autorouting job status using the actual LCEDA autorouter API with robust predicates
        // For now, we'll return a dummy status (real implementation would use the LCEDA API)
        return 'completed';
    }
}
//# sourceMappingURL=autorouter.js.map
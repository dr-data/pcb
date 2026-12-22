// Autorouter adapter for PCB geometry using LCEDA Pro CLI
// Real implementation using the official LCEDA Pro CLI bridge
import { validateClosedContour } from '../geometry/validate';
// Real implementation using LCEDA Pro CLI
export class LcedaAutorouterAdapter {
    constructor(cliAdapter) {
        this.cliAdapter = cliAdapter;
    }
    // Validate board outline for autorouting
    async validateForRouting(polygon) {
        // Check if the polygon is a closed contour
        return validateClosedContour(polygon);
    }
    // Start autorouting job using LCEDA API
    async startAutoRouting(polygon, layerId) {
        // Start auto routing with ULTRA_FAST optimization
        const result = await this.cliAdapter.invoke(`const job = await eda.pcb_Document.startAutoRouting({` +
            `optimization: 2,` +
            `existingPrimitiveMode: 0` +
            `});` +
            `return job.jobId;`);
        if (!result.ok) {
            throw new Error(`Failed to start auto routing: ${result.error?.message}`);
        }
        return result.value;
    }
    // Poll autorouting job status using LCEDA API
    async pollJobStatus(jobId) {
        // Query the job status
        const result = await this.cliAdapter.invoke(`const jobStatus = await eda.pcb_Document.getAutoJobStatus(${JSON.stringify(jobId)});` +
            `return jobStatus.state;`);
        if (!result.ok) {
            throw new Error(`Failed to poll job status: ${result.error?.message}`);
        }
        return result.value;
    }
    // Get auto routing job log using LCEDA API
    async getJobLog(jobId) {
        const result = await this.cliAdapter.invoke(`const jobLog = await eda.pcb_Document.getAutoJobLog(${JSON.stringify(jobId)});` +
            `return jobLog;`);
        if (!result.ok) {
            throw new Error(`Failed to get job log: ${result.error?.message}`);
        }
        return result.value;
    }
}
//# sourceMappingURL=autorouter-real.js.map
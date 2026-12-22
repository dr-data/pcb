// Autorouter adapter for PCB geometry using LCEDA Pro CLI
// Real implementation using the official LCEDA Pro CLI bridge

import { Polygon } from '../geometry/primitives';
import { validateClosedContour } from '../geometry/validate';
import { LcedaCliAdapter } from './lceda-cli';

export interface AutorouterAdapter {
  // Validate board outline for autorouting
  validateForRouting(polygon: Polygon): Promise<boolean>;

  // Start autorouting job
  startAutoRouting(polygon: Polygon, layerId: number): Promise<string>;

  // Poll autorouting job status
  pollJobStatus(jobId: string): Promise<string>;
}

// Real implementation using LCEDA Pro CLI
export class LcedaAutorouterAdapter implements AutorouterAdapter {
  private cliAdapter: LcedaCliAdapter;

  constructor(cliAdapter: LcedaCliAdapter) {
    this.cliAdapter = cliAdapter;
  }

  // Validate board outline for autorouting
  async validateForRouting(polygon: Polygon): Promise<boolean> {
    // Check if the polygon is a closed contour
    return validateClosedContour(polygon);
  }

  // Start autorouting job using LCEDA API
  async startAutoRouting(polygon: Polygon, layerId: number): Promise<string> {
    // Start auto routing with ULTRA_FAST optimization
    const result = await this.cliAdapter.invoke(
      `const job = await eda.pcb_Document.startAutoRouting({` +
      `optimization: 2,` +
      `existingPrimitiveMode: 0` +
      `});` +
      `return job.jobId;`
    );
    
    if (!result.ok) {
      throw new Error(`Failed to start auto routing: ${result.error?.message}`);
    }
    
    return result.value;
  }

  // Poll autorouting job status using LCEDA API
  async pollJobStatus(jobId: string): Promise<string> {
    // Query the job status
    const result = await this.cliAdapter.invoke(
      `const jobStatus = await eda.pcb_Document.getAutoJobStatus(${JSON.stringify(jobId)});` +
      `return jobStatus.state;`
    );
    
    if (!result.ok) {
      throw new Error(`Failed to poll job status: ${result.error?.message}`);
    }
    
    return result.value;
  }

  // Get auto routing job log using LCEDA API
  async getJobLog(jobId: string): Promise<any> {
    const result = await this.cliAdapter.invoke(
      `const jobLog = await eda.pcb_Document.getAutoJobLog(${JSON.stringify(jobId)});` +
      `return jobLog;`
    );
    
    if (!result.ok) {
      throw new Error(`Failed to get job log: ${result.error?.message}`);
    }
    
    return result.value;
  }
}

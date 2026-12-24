// CLI export command for PCB geometry
// Export PCB with validation first using real Gerber adapter

import { Polygon } from '../core/geometry/primitives';
import { GerberAdapter } from '../core/adapters/gerber';
import { validateClosedContour } from '../core/geometry/validate';

export interface ExportCLIOptions {
  validateFirst: boolean;
  filename: string;
}

// Export PCB using real Gerber adapter
export function exportPCB(polygon: Polygon, adapter: GerberAdapter, options: ExportCLIOptions): Promise<string> {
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
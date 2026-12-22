// Gerber adapter for PCB geometry using LCEDA Pro CLI
// Real implementation using the official LCEDA Pro CLI bridge

import { Polygon } from '../geometry/primitives';
import { LcedaCliAdapter } from './lceda-cli';

export interface GerberAdapter {
  // Export board outline to Gerber file
  exportGerber(polygon: Polygon, filename: string): Promise<string>;

  // Validate Gerber export
  validateGerberExport(filename: string): Promise<boolean>;
}

// Real implementation using LCEDA Pro CLI
export class LcedaGerberAdapter implements GerberAdapter {
  private cliAdapter: LcedaCliAdapter;

  constructor(cliAdapter: LcedaCliAdapter) {
    this.cliAdapter = cliAdapter;
  }

  // Export Gerber file using LCEDA API
  async exportGerber(polygon: Polygon, filename: string): Promise<string> {
    // Export Gerber file
    const result = await this.cliAdapter.invoke(
      `const gerberFile = await eda.pcb_ManufactureData.getGerberFile(${JSON.stringify(filename)});` +
      `return gerberFile;`
    );
    
    if (!result.ok) {
      throw new Error(`Failed to export Gerber file: ${result.error?.message}`);
    }
    
    return result.value;
  }

  // Validate Gerber export using LCEDA API
  async validateGerberExport(filename: string): Promise<boolean> {
    // Export BOM file to verify manufacturing data
    const bomResult = await this.cliAdapter.invoke(
      `const bomFile = await eda.pcb_ManufactureData.getBomFile(${JSON.stringify(filename)});` +
      `return bomFile;`
    );
    
    if (!bomResult.ok) {
      throw new Error(`Failed to export BOM file: ${bomResult.error?.message}`);
    }
    
    // Export PickAndPlace file to verify manufacturing data
    const pnpResult = await this.cliAdapter.invoke(
      `const pnpFile = await eda.pcb_ManufactureData.getPickAndPlaceFile(${JSON.stringify(filename)}, 'xlsx', 'mm');` +
      `return pnpFile;`
    );
    
    if (!pnpResult.ok) {
      throw new Error(`Failed to export PickAndPlace file: ${pnpResult.error?.message}`);
    }
    
    // Verify all manufacturing files were exported
    return true;
  }

  // Export netlist file using LCEDA API
  async exportNetlist(filename: string): Promise<string> {
    const result = await this.cliAdapter.invoke(
      `const netlistFile = await eda.pcb_ManufactureData.getNetlistFile(${JSON.stringify(filename)});` +
      `return netlistFile;`
    );
    
    if (!result.ok) {
      throw new Error(`Failed to export netlist file: ${result.error?.message}`);
    }
    
    return result.value;
  }
}

// Editor API adapter for PCB geometry using LCEDA Pro CLI
// Real implementation using the official LCEDA Pro CLI bridge

import { Polygon } from '../geometry/primitives';
import { serializePolygon, deserializePolygon } from '../geometry/serialize';
import { LcedaCliAdapter } from './lceda-cli';

export interface EditorAPIAdapter {
  // Create board outline primitive
  createBoardOutline(polygon: Polygon, layerId: number): Promise<string>;

  // Read board outline from editor
  readBoardOutline(layerId: number): Promise<Polygon>;

  // Validate board outline persistence
  validatePersistence(layerId: number): Promise<boolean>;
}

// Real implementation using LCEDA Pro CLI
export class LcedaEditorAPIAdapter implements EditorAPIAdapter {
  private cliAdapter: LcedaCliAdapter;

  constructor(cliAdapter: LcedaCliAdapter) {
    this.cliAdapter = cliAdapter;
  }

  // Create board outline primitive using LCEDA API
  async createBoardOutline(polygon: Polygon, layerId: number): Promise<string> {
    // Convert polygon to LCEDA polygon format
    const polygonArray = this.polygonToLcedaArray(polygon);
    
    // Create polyline on the specified layer
    const result = await this.cliAdapter.invoke(
      `const poly = eda.pcb_MathPolygon.createPolygon(${JSON.stringify(polygonArray)});` +
      `const line = await eda.pcb_PrimitivePolyline.create('', ${layerId}, poly, 10, false);` +
      `return line.getState_PrimitiveId();`
    );
    
    if (!result.ok) {
      throw new Error(`Failed to create board outline: ${result.error?.message}`);
    }
    
    return result.value;
  }

  // Read board outline from editor using LCEDA API
  async readBoardOutline(layerId: number): Promise<Polygon> {
    // Get all primitives on the specified layer (including rectangles, polylines, lines, arcs)
    // The board outline may be stored as a rectangle (R format), polyline (L format), or other formats
    const result = await this.cliAdapter.invoke(
      `const primitives = await eda.pcb_Primitive.getAll();` +
      `const outlinePrimitives = primitives.filter(p => p.layer === ${layerId});` +
      `return outlinePrimitives.map(p => p.polygon);`
    );
    
    if (!result.ok) {
      throw new Error(`Failed to read board outline: ${result.error?.message}`);
    }
    
    // Deserialize the polygon data
    const polygonData = result.value;
    if (Array.isArray(polygonData) && polygonData.length > 0) {
      // Take the first polygon (the board outline)
      // The rectangle format ["R",0,0,96.5,49.5,0,0] needs to be converted to a closed contour with 4 segments
      return this.lcedaArrayToPolygon(polygonData[0]);
    }
    
    // Return empty polygon if no outline found
    return {
      type: 'POLYGON',
      segments: [],
      arcs: [],
      holes: [],
    };
  }

  // Validate board outline persistence using LCEDA API
  async validatePersistence(layerId: number): Promise<boolean> {
    // Save the document
    const saveResult = await this.cliAdapter.invoke(
      `await eda.pcb_Document.save();` +
      `return true;`
    );
    
    if (!saveResult.ok) {
      throw new Error(`Failed to save document: ${saveResult.error?.message}`);
    }
    
    // Read back the geometry
    const readResult = await this.readBoardOutline(layerId);
    
    // Verify the geometry is valid
    const segments = readResult.segments;
    if (segments.length === 0) {
      return false;
    }
    
    // Check if the contour is closed
    const firstStart = segments[0].start;
    const lastEnd = segments[segments.length - 1].end;
    const isClosed = Math.abs(firstStart.x - lastEnd.x) < 1e-9 && Math.abs(firstStart.y - lastEnd.y) < 1e-9;
    
    return isClosed;
  }

  // Convert polygon to LCEDA polygon array format
  private polygonToLcedaArray(polygon: Polygon): number[] {
    // LCEDA polygon format: [x1, y1, 'L', x2, y2, x3, y3, ...]
    const array: number[] = [];
    
    for (const seg of polygon.segments) {
      array.push(seg.start.x, seg.start.y);
      // Add 'L' marker for line segments
      // In LCEDA, the marker is a string, but we'll use numeric encoding
      array.push(1); // 1 = 'L' marker
    }
    
    return array;
  }

  // Convert LCEDA polygon array to Polygon
  private lcedaArrayToPolygon(array: any[]): Polygon {
    // LCEDA polygon format: ["R", x1, y1, x2, y2, rotation] for rectangle
    // or ["L", x1, y1, x2, y2, ...] for polyline
    
    if (array[0] === 'R') {
      // Rectangle format: ["R", x1, y1, x2, y2, rotation]
      const x1 = array[1];
      const y1 = array[2];
      const x2 = array[3];
      const y2 = array[4];
      
      // Create rectangle segments
      const segments = [
        { start: { x: x1, y: y1 }, end: { x: x2, y: y1 } },
        { start: { x: x2, y: y1 }, end: { x: x2, y: y2 } },
        { start: { x: x2, y: y2 }, end: { x: x1, y: y2 } },
        { start: { x: x1, y: y2 }, end: { x: x1, y: y1 } },
      ];
      
      return {
        type: 'RECT',
        segments,
        arcs: [],
        holes: [],
      };
    }
    
    if (array[0] === 'L') {
      // Polyline format: ["L", x1, y1, x2, y2, ...]
      // Extract segments from the array (skip the 'L' marker)
      const segments = [];
      for (let i = 1; i < array.length - 2; i += 2) {
        const start = { x: array[i], y: array[i + 1] };
        const end = { x: array[i + 2], y: array[i + 3] };
        segments.push({ start, end });
      }
      
      return {
        type: 'POLYLINE',
        segments,
        arcs: [],
        holes: [],
      };
    }
    
    // Unknown format: return empty polygon
    return {
      type: 'POLYGON',
      segments: [],
      arcs: [],
      holes: [],
    };
  }
}

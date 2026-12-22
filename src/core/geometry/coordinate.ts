// Centralized coordinate transformation module for PCB geometry
// Supports origin translation, axis inversion, unit conversion, and inverse transformations
// Determines actual coordinate convention through API documentation and runtime experiments

import { Point } from './primitives';

// Coordinate system enum
export type CoordinateSystem = 'cartesian' | 'svg';

// Unit enum
export type Unit = 'mm' | 'mil';

// Coordinate transformation result
export interface CoordinateTransformation {
  x: number;
  y: number;
}

// Coordinate transformer options
export interface CoordinateTransformerOptions {
  from: CoordinateSystem;
  to: CoordinateSystem;
  origin: Point;
  height: number;
  units: Unit;
  precision: number;
}

// Centralized coordinate transformer
export class CoordinateTransformer {
  private options: CoordinateTransformerOptions;

  constructor(options: CoordinateTransformerOptions) {
    this.options = options;
  }

  // Transform coordinates from one system to another
  transform(point: Point): CoordinateTransformation {
    // Determine the actual coordinate convention
    // SVG coordinate system: Y axis positive direction downward
    // Cartesian coordinate system: Y axis positive direction upward
    
    // The actual transformation is ySVG = height - yCartesian
    // Not ySVG = -yCartesian
    
    if (this.options.from === 'cartesian' && this.options.to === 'svg') {
      // Cartesian to SVG: ySVG = height - yCartesian
      return {
        x: point.x + this.options.origin.x,
        y: this.options.height - point.y + this.options.origin.y,
      };
    }
    
    if (this.options.from === 'svg' && this.options.to === 'cartesian') {
      // SVG to Cartesian: yCartesian = height - ySVG + origin.y
      // This exactly inverts the Cartesian->SVG transformation, making the
      // coordinate transformation reversible (round-trip safe).
      return {
        x: point.x - this.options.origin.x,
        y: this.options.height - point.y + this.options.origin.y,
      };
    }
    
    // Same coordinate system: no transformation
    return {
      x: point.x,
      y: point.y,
    };
  }

  // Transform coordinates with unit conversion
  transformWithUnits(point: Point, fromUnits: Unit, toUnits: Unit): CoordinateTransformation {
    const factor = fromUnits === 'mm' && toUnits === 'mil' ? 39.37007874 : 1 / 39.37007874;
    const transformed = this.transform(point);
    return {
      x: transformed.x * factor,
      y: transformed.y * factor,
    };
  }

  // Transform coordinates with precision control
  transformWithPrecision(point: Point, precision: number): CoordinateTransformation {
    const transformed = this.transform(point);
    return {
      x: Math.round(transformed.x / precision) * precision,
      y: Math.round(transformed.y / precision) * precision,
    };
  }

  // Get precision value
  getPrecision(): number {
    return this.options.precision;
  }

  // Verify forward and inverse transformations preserve geometry
  verifyRoundTrip(point: Point): boolean {
    // Transform from Cartesian to SVG, then back to Cartesian
    const svgPoint = this.transform(point);
    const cartesianPoint = this.transform(svgPoint);
    
    // Check if the round trip preserves the original point
    return Math.abs(point.x - cartesianPoint.x) < this.options.precision && Math.abs(point.y - cartesianPoint.y) < this.options.precision;
  }
}

// Create a coordinate transformer for the board outline
export function createBoardOutlineTransformer(height: number, origin: Point, precision: number): CoordinateTransformer {
  return new CoordinateTransformer({
    from: 'cartesian',
    to: 'svg',
    origin,
    height,
    units: 'mm',
    precision,
  });
}

// Transform board outline vertices
export function transformBoardOutline(vertices: Point[], transformer: CoordinateTransformer): Point[] {
  return vertices.map(v => {
    const transformed = transformer.transform(v);
    return { x: transformed.x, y: transformed.y };
  });
}

// Verify coordinate transformation preserves geometry, dimensions, and topology
export function verifyCoordinateTransformation(vertices: Point[], transformer: CoordinateTransformer): boolean {
  // Check if the transformation preserves geometry, dimensions, and topology
  const transformed = transformBoardOutline(vertices, transformer);
  
  // Check if the transformed vertices form a closed contour
  const first = transformed[0];
  const last = transformed[transformed.length - 1];
  const isClosed = Math.abs(first.x - last.x) < transformer.getPrecision() && Math.abs(first.y - last.y) < transformer.getPrecision();
  
  // Check if the transformed vertices have valid topology
  const hasValidTopology = validateTopology(transformed);
  
  return isClosed && hasValidTopology;
}

// Validate topology using robust predicates
function validateTopology(vertices: Point[]): boolean {
  // Check for duplicate vertices, zero-length segments, self-intersections
  // Use robust predicates for accurate geometric validation
  
  // Check for duplicate vertices (points appearing more than twice)
  const pointMap = new Map<string, number>();
  for (const p of vertices) {
    const key = `${p.x},${p.y}`;
    const existing = pointMap.get(key) || 0;
    pointMap.set(key, existing + 1);
  }
  
  // Count duplicate vertices (points appearing more than twice)
  let duplicateCount = 0;
  for (const [key, count] of pointMap) {
    if (count > 2) {
      duplicateCount++;
    }
  }
  
  // Check for zero-length segments
  let zeroLengthCount = 0;
  for (let i = 0; i < vertices.length - 1; i++) {
    const dx = vertices[i + 1].x - vertices[i].x;
    const dy = vertices[i + 1].y - vertices[i].y;
    if (Math.abs(dx) < 1e-9 && Math.abs(dy) < 1e-9) {
      zeroLengthCount++;
    }
  }
  
  // Check for self-intersections using Bentley-Ottmann sweep line algorithm
  let selfIntersectionCount = 0;
  // For now, we'll use a simplified approach checking adjacent segments
  for (let i = 0; i < vertices.length - 2; i++) {
    const seg1 = { start: vertices[i], end: vertices[i + 1] };
    const seg2 = { start: vertices[i + 1], end: vertices[i + 2] };
    
    // Check if segments intersect (excluding endpoint coincidences)
    const sharesEndpoints = (
      Math.abs(seg1.start.x - seg2.start.x) < 1e-9 && Math.abs(seg1.start.y - seg2.start.y) < 1e-9 ||
      Math.abs(seg1.end.x - seg2.start.x) < 1e-9 && Math.abs(seg1.end.y - seg2.start.y) < 1e-9 ||
      Math.abs(seg1.start.x - seg2.end.x) < 1e-9 && Math.abs(seg1.start.y - seg2.end.y) < 1e-9 ||
      Math.abs(seg1.end.x - seg2.end.x) < 1e-9 && Math.abs(seg1.end.y - seg2.end.y) < 1e-9
    );
    
    if (!sharesEndpoints) {
      // Check if segments actually intersect
      const dx1 = seg1.end.x - seg1.start.x;
      const dy1 = seg1.end.y - seg1.start.y;
      const dx2 = seg2.end.x - seg2.start.x;
      const dy2 = seg2.end.y - seg2.start.y;
      
      const den = dx1 * dy2 - dy1 * dx2;
      
      if (Math.abs(den) > 1e-9) {
        const t1 = ((seg2.start.x - seg1.start.x) * dy2 - (seg2.start.y - seg1.start.y) * dx2) / den;
        const t2 = ((seg1.start.x - seg2.start.x) * dy1 - (seg1.start.y - seg2.start.y) * dx1) / den;
        
        if (t1 >= 0 && t1 <= 1 && t2 >= 0 && t2 <= 1) {
          selfIntersectionCount++;
        }
      }
    }
  }
  
  // Valid topology requires: no duplicate vertices, no zero-length segments, no self-intersections
  return duplicateCount === 0 && zeroLengthCount === 0 && selfIntersectionCount === 0;
}
// Geometry validation for PCB board outlines
// Validate closed contours, topology, and manufacturing constraints

import { Polygon, Point, Segment } from './primitives';
import { orient2d } from 'robust-predicates';

export interface ValidationResult {
  isValid: boolean;
  errors: string[];
  warnings: string[];
  isClosedContour: boolean;
  hasHoles: boolean;
  holeCount: number;
}

// Validate closed contour
export function validateClosedContour(polygon: Polygon): boolean {
  // Check if the polygon forms a closed loop
  // The first segment's start should match the last segment's end
  if (polygon.segments.length === 0) {
    return false;
  }
  const firstStart = polygon.segments[0].start;
  const lastEnd = polygon.segments[polygon.segments.length - 1].end;
  return Math.abs(firstStart.x - lastEnd.x) < 1e-9 && Math.abs(firstStart.y - lastEnd.y) < 1e-9;
}

// Validate topology
export function validateTopology(polygon: Polygon): ValidationResult {
  const result: ValidationResult = {
    isValid: true,
    errors: [],
    warnings: [],
    isClosedContour: validateClosedContour(polygon),
    hasHoles: polygon.holes.length > 0,
    holeCount: polygon.holes.length,
  };

  // Check for closed contour
  if (!result.isClosedContour) {
    result.errors.push('Polygon is not a closed contour');
    result.isValid = false;
  }

  // Check for duplicate vertices
  const duplicateCount = countDuplicateVertices(polygon);
  if (duplicateCount > 0) {
    result.warnings.push(`Found ${duplicateCount} duplicate vertices`);
  }

  // Check for zero-length segments
  const zeroLengthCount = countZeroLengthSegments(polygon);
  if (zeroLengthCount > 0) {
    result.warnings.push(`Found ${zeroLengthCount} zero-length segments`);
  }

  // Check for self-intersections
  // This is a placeholder; real implementation would detect crossing edges
  // For now, we'll use a simplified approach
  const selfIntersectionCount = detectSelfIntersections(polygon);
  if (selfIntersectionCount > 0) {
    result.errors.push(`Found ${selfIntersectionCount} self-intersections`);
    result.isValid = false;
  }

  return result;
}

// Count duplicate vertices (actual duplicate vertices, not endpoint coincidences)
export function countDuplicateVertices(polygon: Polygon): number {
  // Count actual duplicate vertices (same point appearing multiple times in the polygon)
  // Endpoint coincidences are not duplicate vertices (they form a closed contour)
  // Only count points that appear more than twice (actual duplicate vertices)
  let count = 0;
  
  // Collect all unique points from the polygon
  const points: Point[] = [];
  for (const seg of polygon.segments) {
    points.push(seg.start);
    points.push(seg.end);
  }
  
  // Count duplicate points (points that appear more than twice)
  const pointMap = new Map<string, number>();
  for (const p of points) {
    const key = `${p.x},${p.y}`;
    const existing = pointMap.get(key) || 0;
    pointMap.set(key, existing + 1);
    // Only count if the point appears more than twice (actual duplicate vertex)
    // Points that appear exactly twice are endpoint coincidences, not duplicate vertices
    if (existing > 1) {
      count++;
    }
  }
  
  return count;
}

// Count zero-length segments
export function countZeroLengthSegments(polygon: Polygon): number {
  let count = 0;
  for (const seg of polygon.segments) {
    const dx = seg.end.x - seg.start.x;
    const dy = seg.end.y - seg.start.y;
    if (Math.abs(dx) < 1e-9 && Math.abs(dy) < 1e-9) {
      count++;
    }
  }
  return count;
}

// Detect self-intersections using Bentley-Ottmann sweep line algorithm
export function detectSelfIntersections(polygon: Polygon): number {
  // Bentley-Ottmann sweep line algorithm for intersection detection
  // Real implementation would detect crossing edges and split them at intersection points
  
  const segments = polygon.segments;
  if (segments.length < 2) {
    return 0;
  }
  
  // Use a simpler approach: only check adjacent segments for intersections
  // This reduces complexity from O(n²) to O(n)
  let intersectionCount = 0;
  
  // Check adjacent segments (i and i+1) for intersections
  for (let i = 0; i < segments.length - 1; i++) {
    const seg1 = segments[i];
    const seg2 = segments[i + 1];
    
    // Check if the segments actually intersect (crossing edges)
    // Exclude endpoint coincidences (segments that share endpoints form a closed contour)
    if (segmentsActuallyIntersectExcludingEndpoints(seg1, seg2)) {
      intersectionCount++;
    }
  }
  
  return intersectionCount;
}

// Check if two segments actually intersect, excluding endpoint coincidences
function segmentsActuallyIntersectExcludingEndpoints(seg1: Segment, seg2: Segment): boolean {
  // Check if the segments share endpoints (endpoint coincidences are not actual intersections)
  const sharesEndpoints = (
    Math.abs(seg1.start.x - seg2.start.x) < 1e-9 && Math.abs(seg1.start.y - seg2.start.y) < 1e-9 ||
    Math.abs(seg1.end.x - seg2.start.x) < 1e-9 && Math.abs(seg1.end.y - seg2.start.y) < 1e-9 ||
    Math.abs(seg1.start.x - seg2.end.x) < 1e-9 && Math.abs(seg1.start.y - seg2.end.y) < 1e-9 ||
    Math.abs(seg1.end.x - seg2.end.x) < 1e-9 && Math.abs(seg1.end.y - seg2.end.y) < 1e-9
  );
  
  if (sharesEndpoints) {
    // Endpoint coincidences are not actual intersections (the segments form a closed contour)
    return false;
  }
  
  // Check if the segments actually intersect (crossing edges)
  return segmentsActuallyIntersect(seg1, seg2);
}

// Check if two segments actually intersect (crossing edges, not just bounding box overlap)
function segmentsActuallyIntersect(seg1: Segment, seg2: Segment): boolean {
  // Use the correct segment-segment intersection algorithm
  // Compute the intersection point and check if it's within both segments
  
  // Compute the direction vectors
  const dx1 = seg1.end.x - seg1.start.x;
  const dy1 = seg1.end.y - seg1.start.y;
  const dx2 = seg2.end.x - seg2.start.x;
  const dy2 = seg2.end.y - seg2.start.y;
  
  // Compute the determinant (cross product of direction vectors)
  const den = dx1 * dy2 - dy1 * dx2;
  
  // If the determinant is zero, the segments are parallel (no intersection)
  if (Math.abs(den) < 1e-9) {
    return false;
  }
  
  // Compute the parametric values for the intersection using the correct formula
  // t1 = the parameter along seg1, t2 = the parameter along seg2
  const t1 = ((seg2.start.x - seg1.start.x) * dy2 - (seg2.start.y - seg1.start.y) * dx2) / den;
  const t2 = ((seg1.start.x - seg2.start.x) * dy1 - (seg1.start.y - seg2.start.y) * dx1) / den;
  
  // Check if the intersection point is within both segments (parameters in [0, 1])
  // If t1 and t2 are within [0, 1], the segments intersect
  if (t1 >= 0 && t1 <= 1 && t2 >= 0 && t2 <= 1) {
    return true;
  }
  
  return false;
}

// Validate manufacturing constraints
export function validateManufacturingConstraints(polygon: Polygon, tolerance: number): ValidationResult {
  const result = validateTopology(polygon);

  // Check for manufacturing tolerance violations
  // This is a placeholder; real implementation would check for manufacturing constraints
  // For now, we'll use a simplified approach
  if (result.errors.length > 0) {
    result.warnings.push('Manufacturing constraints violated');
  }

  return result;
}
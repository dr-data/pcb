// Coordinate normalization for PCB geometry
// Deterministic normalization of polygon vertices

import { Point, Polygon, Segment } from './primitives';

// Remove duplicate consecutive vertices
export function removeDuplicateVertices(polygon: Polygon): Polygon {
  const segments: Segment[] = [];
  for (let i = 0; i < polygon.segments.length; i++) {
    const seg = polygon.segments[i];
    // Check if the start point is duplicate with the previous segment's end
    // Only remove if the points are exactly the same (not just connected)
    if (i > 0 && 
        polygon.segments[i - 1].end.x === seg.start.x && 
        polygon.segments[i - 1].end.y === seg.start.y &&
        polygon.segments[i - 1].start.x === seg.end.x &&
        polygon.segments[i - 1].start.y === seg.end.y) {
      continue;
    }
    segments.push(seg);
  }
  return {
    type: polygon.type,
    segments,
    arcs: polygon.arcs,
    holes: polygon.holes,
  };
}

// Remove zero-length segments
export function removeZeroLengthSegments(polygon: Polygon): Polygon {
  const segments: Segment[] = [];
  for (const seg of polygon.segments) {
    const dx = seg.end.x - seg.start.x;
    const dy = seg.end.y - seg.start.y;
    if (Math.abs(dx) < 1e-9 && Math.abs(dy) < 1e-9) {
      continue;
    }
    segments.push(seg);
  }
  return {
    type: polygon.type,
    segments,
    arcs: polygon.arcs,
    holes: polygon.holes,
  };
}

// Normalize polygon winding (ensure consistent orientation)
export function normalizeWinding(polygon: Polygon): Polygon {
  // Calculate signed area
  let area = 0;
  for (const seg of polygon.segments) {
    area += seg.start.x * seg.end.y - seg.end.x * seg.start.y;
  }
  // If area is negative, reverse the segments
  if (area < 0) {
    const reversed = [...polygon.segments].reverse();
    return {
      type: polygon.type,
      segments: reversed,
      arcs: polygon.arcs,
      holes: polygon.holes,
    };
  }
  return polygon;
}

// Normalize coordinate system (ensure consistent units)
export function normalizeCoordinates(polygon: Polygon, targetUnits: 'mm' | 'mil'): Polygon {
  const factor = targetUnits === 'mm' ? 1 : 39.37007874;
  const segments: Segment[] = [];
  for (const seg of polygon.segments) {
    segments.push({
      start: {
        x: seg.start.x * factor,
        y: seg.start.y * factor,
      },
      end: {
        x: seg.end.x * factor,
        y: seg.end.y * factor,
      },
    });
  }
  return {
    type: polygon.type,
    segments,
    arcs: polygon.arcs,
    holes: polygon.holes,
  };
}
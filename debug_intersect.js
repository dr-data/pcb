// Debug the segment-segment intersection for each pair of rectangle segments
import { createRectangle } from './src/core/geometry/primitives';

const polygon = createRectangle(0, 0, 96.5, 49.5);
const segments = polygon.segments;

// Compute the intersection for each pair
for (let i = 0; i < segments.length; i++) {
  for (let j = i + 1; j < segments.length; j++) {
    const seg1 = segments[i];
    const seg2 = segments[j];
    
    const dx1 = seg1.end.x - seg1.start.x;
    const dy1 = seg1.end.y - seg1.start.y;
    const dx2 = seg2.end.x - seg2.start.x;
    const dy2 = seg2.end.y - seg2.start.y;
    
    const den = dx1 * dy2 - dy1 * dx2;
    
    const t1 = ((seg2.start.x - seg1.start.x) * dy2 - (seg2.start.y - seg1.start.y) * dx2) / den;
    const t2 = ((seg1.start.x - seg2.start.x) * dy1 - (seg1.start.y - seg2.start.y) * dx1) / den;
    
    console.log(`Pair ${i}-${j}:`, {
      seg1: { start: seg1.start, end: seg1.end },
      seg2: { start: seg2.start, end: seg2.end },
      den,
      t1,
      t2,
      intersects: t1 >= 0 && t1 <= 1 && t2 >= 0 && t2 <= 1,
    });
  }
}
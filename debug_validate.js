// Debug the validateClosedContour and detectSelfIntersections for the rectangle
import { createRectangle } from './src/core/geometry/primitives';
import { validateClosedContour, detectSelfIntersections, validateTopology } from './src/core/geometry/validate';

const polygon = createRectangle(0, 0, 96.5, 49.5);
const isClosed = validateClosedContour(polygon);
const selfIntersections = detectSelfIntersections(polygon);
const topology = validateTopology(polygon);

console.log('isClosed:', isClosed);
console.log('selfIntersections:', selfIntersections);
console.log('topology:', JSON.stringify(topology, null, 2));
console.log('segments:', JSON.stringify(polygon.segments, null, 2));
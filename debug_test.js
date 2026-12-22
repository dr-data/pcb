// Debug the actual test case
import { createRectangle } from './dist/src/core/geometry/primitives';
import { validateTopology, validateClosedContour, countDuplicateVertices, detectSelfIntersections } from './dist/src/core/geometry/validate';

const polygon = createRectangle(0, 0, 96.5, 49.5);
const isClosed = validateClosedContour(polygon);
const duplicateCount = countDuplicateVertices(polygon);
const selfIntersections = detectSelfIntersections(polygon);
const topology = validateTopology(polygon);

console.log('isClosed:', isClosed);
console.log('duplicateCount:', duplicateCount);
console.log('selfIntersections:', selfIntersections);
console.log('topology:', JSON.stringify(topology, null, 2));
console.log('segments:', JSON.stringify(polygon.segments, null, 2));
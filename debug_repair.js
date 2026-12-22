// Debug the repair engine for the clean rectangle
import { createRectangle } from './src/core/geometry/primitives';
import { safeRepair } from './src/core/geometry/repair';

const polygon = createRectangle(0, 0, 96.5, 49.5);
const report = safeRepair(polygon, { tolerance: 0.1, dryRun: false, maxDisplacement: 1 });

console.log('report:', JSON.stringify(report, null, 2));
console.log('appliedRepairs:', report.appliedRepairs);
console.log('ambiguousRepairs:', report.ambiguousRepairs);
console.log('rejectedRepairs:', report.rejectedRepairs);
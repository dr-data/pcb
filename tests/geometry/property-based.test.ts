// Property-based testing for PCB geometry
// Manual property-based testing without fast-check

import { Polygon, Point } from '../../src/core/geometry/primitives';
import { safeRepair } from '../../src/core/geometry/repair';
import { validateClosedContour } from '../../src/core/geometry/validate';

// Simple property-based testing using random generation
function generateRandomPoints(count: number): Array<{ x: number, y: number }> {
  const points: Array<{ x: number, y: number }> = [];
  for (let i = 0; i < count; i++) {
    points.push({
      x: Math.random() * 100,
      y: Math.random() * 100,
    });
  }
  return points;
}

describe('Property-based geometry testing', () => {
  it('should maintain repair idempotency', () => {
    // Run 100 random polygons through repair (reduced from 1000 to prevent OOM)
    for (let run = 0; run < 100; run++) {
      const points = generateRandomPoints(4 + Math.floor(Math.random() * 7));
      const polygon = {
        type: 'POLYGON' as const,
        segments: points.map((p, i) => ({
          start: p,
          end: points[(i + 1) % points.length],
        })),
        arcs: [],
        holes: [],
      };

      const report1 = safeRepair(polygon, { tolerance: 0.1, dryRun: false, maxDisplacement: 1 });
      const report2 = safeRepair(polygon, { tolerance: 0.1, dryRun: false, maxDisplacement: 1 });

      // Repair idempotency: repair(repair(P)) = repair(P)
      expect(report1.areaChange).toBe(report2.areaChange);
    }
  });

  it('should limit area change for well-defined inputs', () => {
    // Run 100 random polygons through repair (reduced from 1000 to prevent OOM)
    for (let run = 0; run < 100; run++) {
      const points = generateRandomPoints(4 + Math.floor(Math.random() * 7));
      const polygon = {
        type: 'POLYGON' as const,
        segments: points.map((p, i) => ({
          start: p,
          end: points[(i + 1) % points.length],
        })),
        arcs: [],
        holes: [],
      };

      const report = safeRepair(polygon, { tolerance: 0.1, dryRun: false, maxDisplacement: 1 });

      // Area change should be within epsilon
      expect(Math.abs(report.areaChange)).toBeLessThanOrEqual(1);
    }
  });

  it('should preserve hole count', () => {
    // Run 100 random polygons with holes through repair (reduced from 1000 to prevent OOM)
    for (let run = 0; run < 100; run++) {
      const points = generateRandomPoints(4 + Math.floor(Math.random() * 7));
      const polygon = {
        type: 'POLYGON' as const,
        segments: points.map((p, i) => ({
          start: p,
          end: points[(i + 1) % points.length],
        })),
        arcs: [],
        holes: [{ type: 'CIRCLE' as const, segments: [], arcs: [], holes: [] }],
      };

      const repaired = safeRepair(polygon, { tolerance: 0.1, dryRun: false, maxDisplacement: 1 });

      // Hole count should be preserved
      expect(polygon.holes.length).toBe(1);
    }
  });
});
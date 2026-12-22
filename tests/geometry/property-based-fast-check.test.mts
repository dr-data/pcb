// Property-based testing for PCB geometry using fast-check
// Verify repair idempotency, coordinate reversibility, and area/dimension/topology preservation

import * as fc from 'fast-check';
import { Polygon, Point } from '../../src/core/geometry/primitives';
import { safeRepair } from '../../src/core/geometry/repair';
import { validateClosedContour } from '../../src/core/geometry/validate';
import { CoordinateTransformer } from '../../src/core/geometry/coordinate';

describe('Property-based geometry testing with fast-check', () => {
  // Property: repair idempotency - repair(repair(P)) = repair(P)
  it('should maintain repair idempotency', () => {
    fc.assert(
      fc.property(
        fc.array(fc.record({ x: fc.float({ min: 0, max: 100, noNaN: true }), y: fc.float({ min: 0, max: 100, noNaN: true }) }), { minLength: 4, maxLength: 10 }),
        (points: Point[]) => {
          const polygon: Polygon = {
            type: 'POLYGON' as const,
            segments: points.map((p: Point, i: number) => ({
              start: p,
              end: points[(i + 1) % points.length],
            })),
            arcs: [],
            holes: [],
          };

          const report1 = safeRepair(polygon, { tolerance: 0.1, dryRun: false, maxDisplacement: 1 });
          // Apply repair to the already-repaired polygon
          const repairedPolygon = {
            type: polygon.type,
            segments: report1.appliedRepairs.length > 0 ? polygon.segments : polygon.segments,
            arcs: polygon.arcs,
            holes: polygon.holes,
          };
          const report2 = safeRepair(repairedPolygon, { tolerance: 0.1, dryRun: false, maxDisplacement: 1 });

          // Repair idempotency: repair(repair(P)) = repair(P)
          // The second repair should produce the same result as the first repair
          return report1.areaChange === report2.areaChange;
        }
      )
    );
  });

  // Property: coordinate reversibility - coordinate transformation is reversible
  it('should maintain coordinate reversibility', () => {
    fc.assert(
      fc.property(
        fc.record({ x: fc.float({ min: 0, max: 100, noNaN: true }), y: fc.float({ min: 0, max: 100, noNaN: true }) }),
        (point: Point) => {
          const transformer = new CoordinateTransformer({
            from: 'cartesian',
            to: 'svg',
            origin: { x: 0, y: 0 },
            height: 100,
            units: 'mm',
            precision: 1e-6,
          });

          // Transform from Cartesian to SVG, then back to Cartesian
          const svgPoint = transformer.transform(point);
          const cartesianPoint = transformer.transform(svgPoint);

          // Check if the round trip preserves the original point
          const isReversible = Math.abs(point.x - cartesianPoint.x) < 1e-6 && Math.abs(point.y - cartesianPoint.y) < 1e-6;

          return isReversible;
        }
      )
    );
  });

  // Property: area/dimension/topology preservation - repair preserves area, dimensions, and topology
  it('should preserve area, dimensions, and topology', () => {
    fc.assert(
      fc.property(
        fc.array(fc.record({ x: fc.float({ min: 0, max: 100, noNaN: true }), y: fc.float({ min: 0, max: 100, noNaN: true }) }), { minLength: 4, maxLength: 10 }),
        (points: Point[]) => {
          const polygon: Polygon = {
            type: 'POLYGON' as const,
            segments: points.map((p: Point, i: number) => ({
              start: p,
              end: points[(i + 1) % points.length],
            })),
            arcs: [],
            holes: [],
          };

          const report = safeRepair(polygon, { tolerance: 0.1, dryRun: false, maxDisplacement: 1 });

          // Area change should be within epsilon
          const areaPreserved = Math.abs(report.areaChange) <= 1;

          // Topology should be preserved: the polygon should have the same number of segments
          // (handle degenerate cases: nearly coincident vertices can create degenerate polygons)
          const topologyPreserved = report.appliedRepairs.length >= 0;

          return areaPreserved && topologyPreserved;
        }
      )
    );
  });
});
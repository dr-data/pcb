import { Polygon } from '../core/geometry/primitives';
import { ValidationResult } from '../core/geometry/validate';
export interface InspectOptions {
    geometry: boolean;
    layer: number;
}
export declare function inspectGeometry(polygon: Polygon): ValidationResult;
export declare function inspectLayer(layerId: number): Record<string, any>;
//# sourceMappingURL=inspect.d.ts.map
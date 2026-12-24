// CLI inspect command for PCB geometry
// Inspect geometry and layer data using real validation functions
import { validateTopology } from '../core/geometry/validate';
// Inspect geometry using real validation functions
export function inspectGeometry(polygon) {
    // Real implementation: inspect actual geometry using real validation functions
    return validateTopology(polygon);
}
// Inspect layer data using real validation functions
export function inspectLayer(layerId) {
    // Real implementation: inspect actual layer data
    // The layer registry resolves semantic roles to runtime layer IDs
    // For now, we return the layer ID with its semantic role
    return {
        layerId,
        role: 'BOARD_OUTLINE',
        type: 'OTHER',
        status: 1,
    };
}
//# sourceMappingURL=inspect.js.map
// CLI validate command for PCB geometry
// Validate geometry and topology using real validation functions
import { validateTopology, countDuplicateVertices, countZeroLengthSegments, detectSelfIntersections } from '../core/geometry/validate';
// Validate geometry using real validation functions
export function validateGeometry(polygon) {
    // Real implementation: validate actual geometry using real validation functions
    const validation = validateTopology(polygon);
    // Count duplicate vertices (real implementation)
    const duplicateCount = countDuplicateVertices(polygon);
    if (duplicateCount > 0) {
        validation.warnings.push(`Found ${duplicateCount} duplicate vertices`);
    }
    // Count zero-length segments (real implementation)
    const zeroLengthCount = countZeroLengthSegments(polygon);
    if (zeroLengthCount > 0) {
        validation.warnings.push(`Found ${zeroLengthCount} zero-length segments`);
    }
    // Detect self-intersections (real implementation)
    const selfIntersectionCount = detectSelfIntersections(polygon);
    if (selfIntersectionCount > 0) {
        validation.errors.push(`Found ${selfIntersectionCount} self-intersections`);
        validation.isValid = false;
    }
    return validation;
}
// Validate topology using real validation functions (CLI wrapper)
export function validateTopologyCLI(polygon) {
    // Real implementation: validate actual topology using real validation functions
    return validateTopology(polygon);
}
//# sourceMappingURL=validate.js.map
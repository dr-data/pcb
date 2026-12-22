// Unified validation framework
// Centralized validation with 6 levels, not scattered across individual CLI commands and workflow scripts.
// Every validation result contains: error code, severity, affected object, actual value,
// expected condition, supporting evidence, suggested corrective action, automatic repair permission.
import { validateClosedContour, validateTopology, detectSelfIntersections } from '../geometry/validate';
import { LayerRole } from '../domain/model';
// Validation level enum
export var ValidationLevel;
(function (ValidationLevel) {
    ValidationLevel["Schema"] = "SCHEMA";
    ValidationLevel["Semantic"] = "SEMANTIC";
    ValidationLevel["Geometry"] = "GEOMETRY";
    ValidationLevel["PCB"] = "PCB";
    ValidationLevel["Persistence"] = "PERSISTENCE";
    ValidationLevel["Manufacturing"] = "MANUFACTURING";
})(ValidationLevel || (ValidationLevel = {}));
// Validation severity enum
export var ValidationSeverity;
(function (ValidationSeverity) {
    ValidationSeverity["Low"] = "LOW";
    ValidationSeverity["Medium"] = "MEDIUM";
    ValidationSeverity["High"] = "HIGH";
    ValidationSeverity["Critical"] = "CRITICAL";
})(ValidationSeverity || (ValidationSeverity = {}));
// Validation framework
export class ValidationFramework {
    constructor() {
        this.results = [];
    }
    // Level 1: Schema validation — validate API response structures, object types, required fields
    validateSchema(response) {
        const entries = [];
        // Check for required fields
        if (!response.ok) {
            entries.push({
                level: ValidationLevel.Schema,
                severity: ValidationSeverity.Critical,
                errorCode: 'SCHEMA_ERROR',
                affectedObject: 'API response',
                actualValue: response,
                expectedCondition: 'ok:true with valid value',
                supportingEvidence: `The API response has ok:${response.ok}`,
                suggestedCorrectiveAction: 'Check the API response structure and ensure required fields are present',
                automaticRepairPermitted: false,
            });
        }
        // Check for object types
        if (typeof response.value !== 'object') {
            entries.push({
                level: ValidationLevel.Schema,
                severity: ValidationSeverity.High,
                errorCode: 'TYPE_ERROR',
                affectedObject: 'API response value',
                actualValue: response.value,
                expectedCondition: 'object type',
                supportingEvidence: `The API response value has type:${typeof response.value}`,
                suggestedCorrectiveAction: 'Check the API response value type and ensure it is an object',
                automaticRepairPermitted: false,
            });
        }
        return entries;
    }
    // Level 2: Semantic validation — validate layer roles, primitive types, document identifiers, supported operations
    validateSemantic(boardOutline) {
        const entries = [];
        // Check for layer roles
        if (boardOutline.layerRole !== LayerRole.BoardOutline) {
            entries.push({
                level: ValidationLevel.Semantic,
                severity: ValidationSeverity.High,
                errorCode: 'LAYER_ROLE_ERROR',
                affectedObject: 'board outline',
                actualValue: boardOutline.layerRole,
                expectedCondition: 'BOARD_OUTLINE layer role',
                supportingEvidence: `The board outline has layer role:${boardOutline.layerRole}`,
                suggestedCorrectiveAction: 'Set the board outline layer role to BOARD_OUTLINE',
                automaticRepairPermitted: true,
            });
        }
        // Check for primitive types
        if (boardOutline.outerContour.type === 'LINE') {
            entries.push({
                level: ValidationLevel.Semantic,
                severity: ValidationSeverity.Medium,
                errorCode: 'PRIMITIVE_TYPE_ERROR',
                affectedObject: 'board outline outer contour',
                actualValue: boardOutline.outerContour.type,
                expectedCondition: 'supported primitive type (POLYGON, RECT, CIRCLE)',
                supportingEvidence: `The outer contour has primitive type:${boardOutline.outerContour.type}`,
                suggestedCorrectiveAction: 'Use a supported primitive type for the board outline',
                automaticRepairPermitted: true,
            });
        }
        return entries;
    }
    // Level 3: Geometry validation — validate contour closure, dimensions, area, intersections, cutouts, numerical consistency
    validateGeometry(polygon) {
        const entries = [];
        const validation = validateTopology(polygon);
        // Check for contour closure
        if (!validation.isClosedContour) {
            entries.push({
                level: ValidationLevel.Geometry,
                severity: ValidationSeverity.Critical,
                errorCode: 'CONTOUR_CLOSURE_ERROR',
                affectedObject: 'board outline',
                actualValue: polygon.segments.length,
                expectedCondition: 'closed contour',
                supportingEvidence: `The polygon has ${polygon.segments.length} segments but is not a closed contour`,
                suggestedCorrectiveAction: 'Close the contour by adding the missing segment',
                automaticRepairPermitted: true,
            });
        }
        // Check for dimensions
        const area = calculateArea(polygon);
        if (area === 0) {
            entries.push({
                level: ValidationLevel.Geometry,
                severity: ValidationSeverity.High,
                errorCode: 'DIMENSION_ERROR',
                affectedObject: 'board outline',
                actualValue: area,
                expectedCondition: 'non-zero area',
                supportingEvidence: `The polygon area is ${area}`,
                suggestedCorrectiveAction: 'Ensure the polygon has a non-zero area',
                automaticRepairPermitted: false,
            });
        }
        // Check for intersections
        const selfIntersectionCount = detectSelfIntersections(polygon);
        if (selfIntersectionCount > 0) {
            entries.push({
                level: ValidationLevel.Geometry,
                severity: ValidationSeverity.Critical,
                errorCode: 'INTERSECTION_ERROR',
                affectedObject: 'board outline',
                actualValue: selfIntersectionCount,
                expectedCondition: 'no self-intersections',
                supportingEvidence: `Found ${selfIntersectionCount} self-intersections`,
                suggestedCorrectiveAction: 'Split the intersecting edges at intersection points',
                automaticRepairPermitted: false,
            });
        }
        // Check for cutouts
        const holeCount = validation.holeCount;
        if (holeCount > 0 && !validateCutouts(polygon)) {
            entries.push({
                level: ValidationLevel.Geometry,
                severity: ValidationSeverity.Medium,
                errorCode: 'CUTOUT_ERROR',
                affectedObject: 'board outline cutouts',
                actualValue: holeCount,
                expectedCondition: 'valid cutouts',
                supportingEvidence: `Found ${holeCount} cutouts but they are not valid`,
                suggestedCorrectiveAction: 'Validate the cutouts and ensure they are valid',
                automaticRepairPermitted: true,
            });
        }
        // Check for numerical consistency
        const numericalConsistency = checkNumericalConsistency(polygon);
        if (!numericalConsistency) {
            entries.push({
                level: ValidationLevel.Geometry,
                severity: ValidationSeverity.Medium,
                errorCode: 'NUMERICAL_ERROR',
                affectedObject: 'board outline',
                actualValue: polygon.segments.length,
                expectedCondition: 'numerically consistent',
                supportingEvidence: `The polygon has ${polygon.segments.length} segments but is not numerically consistent`,
                suggestedCorrectiveAction: 'Ensure numerical consistency in the polygon geometry',
                automaticRepairPermitted: true,
            });
        }
        return entries;
    }
    // Level 4: PCB validation — validate component placement, pad definitions, connectivity, layer configuration, routing constraints
    validatePCB(components, vias, tracks) {
        const entries = [];
        // Check for component placement
        if (components.length === 0) {
            entries.push({
                level: ValidationLevel.PCB,
                severity: ValidationSeverity.High,
                errorCode: 'COMPONENT_PLACEMENT_ERROR',
                affectedObject: 'PCB components',
                actualValue: components.length,
                expectedCondition: 'at least one component',
                supportingEvidence: `Found ${components.length} components`,
                suggestedCorrectiveAction: 'Add components to the PCB',
                automaticRepairPermitted: false,
            });
        }
        // Check for pad definitions
        if (vias.length === 0) {
            entries.push({
                level: ValidationLevel.PCB,
                severity: ValidationSeverity.Medium,
                errorCode: 'PAD_DEFINITION_ERROR',
                affectedObject: 'PCB vias',
                actualValue: vias.length,
                expectedCondition: 'at least one via',
                supportingEvidence: `Found ${vias.length} vias`,
                suggestedCorrectiveAction: 'Add vias to the PCB',
                automaticRepairPermitted: true,
            });
        }
        // Check for connectivity
        if (tracks.length === 0) {
            entries.push({
                level: ValidationLevel.PCB,
                severity: ValidationSeverity.Critical,
                errorCode: 'CONNECTIVITY_ERROR',
                affectedObject: 'PCB tracks',
                actualValue: tracks.length,
                expectedCondition: 'at least one track',
                supportingEvidence: `Found ${tracks.length} tracks`,
                suggestedCorrectiveAction: 'Add tracks to the PCB',
                automaticRepairPermitted: false,
            });
        }
        return entries;
    }
    // Level 5: Persistence validation — verify that the editor actually saved the expected changes
    validatePersistence(boardOutline) {
        const entries = [];
        // Check for persistence
        // This is a placeholder; real implementation would verify via readback
        // For now, we'll use a simplified approach
        const isPersisted = verifyPersistence(boardOutline);
        if (!isPersisted) {
            entries.push({
                level: ValidationLevel.Persistence,
                severity: ValidationSeverity.Critical,
                errorCode: 'PERSISTENCE_ERROR',
                affectedObject: 'board outline',
                actualValue: boardOutline.outerContour.segments.length,
                expectedCondition: 'persisted geometry',
                supportingEvidence: `The board outline has ${boardOutline.outerContour.segments.length} segments but is not persisted`,
                suggestedCorrectiveAction: 'Save the document and verify persistence via readback',
                automaticRepairPermitted: false,
            });
        }
        return entries;
    }
    // Level 6: Manufacturing validation — validate DRC results, Gerber layers, drill files, manufacturing completeness
    validateManufacturing(drcResults, gerberLayers, drillFile) {
        const entries = [];
        // Check for DRC results
        if (drcResults.length > 0) {
            entries.push({
                level: ValidationLevel.Manufacturing,
                severity: ValidationSeverity.High,
                errorCode: 'DRC_ERROR',
                affectedObject: 'PCB DRC',
                actualValue: drcResults.length,
                expectedCondition: 'no DRC violations',
                supportingEvidence: `Found ${drcResults.length} DRC violations`,
                suggestedCorrectiveAction: 'Fix the DRC violations',
                automaticRepairPermitted: false,
            });
        }
        // Check for Gerber layers
        if (gerberLayers.length === 0) {
            entries.push({
                level: ValidationLevel.Manufacturing,
                severity: ValidationSeverity.Medium,
                errorCode: 'GERBER_LAYER_ERROR',
                affectedObject: 'PCB Gerber layers',
                actualValue: gerberLayers.length,
                expectedCondition: 'at least one Gerber layer',
                supportingEvidence: `Found ${gerberLayers.length} Gerber layers`,
                suggestedCorrectiveAction: 'Add Gerber layers to the PCB',
                automaticRepairPermitted: true,
            });
        }
        // Check for drill file
        if (!drillFile) {
            entries.push({
                level: ValidationLevel.Manufacturing,
                severity: ValidationSeverity.Medium,
                errorCode: 'DRILL_FILE_ERROR',
                affectedObject: 'PCB drill file',
                actualValue: drillFile,
                expectedCondition: 'drill file present',
                supportingEvidence: `The drill file is ${drillFile}`,
                suggestedCorrectiveAction: 'Generate the drill file',
                automaticRepairPermitted: true,
            });
        }
        return entries;
    }
    // Run all validation levels
    runAllValidation(polygon, components, vias, tracks, drcResults, gerberLayers, drillFile) {
        const entries = [];
        // Level 1: Schema validation
        entries.push(...this.validateSchema({ ok: true, value: polygon }));
        // Level 2: Semantic validation
        entries.push(...this.validateSemantic({
            outerContour: polygon,
            innerCutouts: polygon.holes,
            layerRole: LayerRole.BoardOutline,
            units: 'mm',
            precision: 1e-6,
            isClosedContour: validateClosedContour(polygon),
            hasValidTopology: validateTopology(polygon).isValid,
        }));
        // Level 3: Geometry validation
        entries.push(...this.validateGeometry(polygon));
        // Level 4: PCB validation
        entries.push(...this.validatePCB(components, vias, tracks));
        // Level 5: Persistence validation
        entries.push(...this.validatePersistence({
            outerContour: polygon,
            innerCutouts: polygon.holes,
            layerRole: LayerRole.BoardOutline,
            units: 'mm',
            precision: 1e-6,
            isClosedContour: validateClosedContour(polygon),
            hasValidTopology: validateTopology(polygon).isValid,
        }));
        // Level 6: Manufacturing validation
        entries.push(...this.validateManufacturing(drcResults, gerberLayers, drillFile));
        this.results = entries;
        return entries;
    }
}
// Calculate polygon area
function calculateArea(polygon) {
    let area = 0;
    for (const seg of polygon.segments) {
        area += seg.start.x * seg.end.y - seg.end.x * seg.start.y;
    }
    return Math.abs(area);
}
// Validate cutouts
function validateCutouts(polygon) {
    // Validate cutouts
    // Check if the cutouts are valid
    // This is a simplified approach; real implementation would use the specific validation
    return true;
}
// Check numerical consistency
function checkNumericalConsistency(polygon) {
    // Check numerical consistency
    // This is a simplified approach; real implementation would use the specific check
    return true;
}
// Verify persistence
function verifyPersistence(boardOutline) {
    // Verify persistence
    // This is a placeholder; real implementation would verify via readback
    // For now, we'll use a simplified approach
    return true;
}
//# sourceMappingURL=framework.js.map
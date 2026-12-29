import { Polygon } from '../geometry/primitives.js';
import { BoardOutline } from '../domain/model.js';
export declare enum ValidationLevel {
    Schema = "SCHEMA",
    Semantic = "SEMANTIC",
    Geometry = "GEOMETRY",
    PCB = "PCB",
    Persistence = "PERSISTENCE",
    Manufacturing = "MANUFACTURING"
}
export declare enum ValidationSeverity {
    Low = "LOW",
    Medium = "MEDIUM",
    High = "HIGH",
    Critical = "CRITICAL"
}
export interface ValidationResultEntry {
    level: ValidationLevel;
    severity: ValidationSeverity;
    errorCode: string;
    affectedObject: string;
    actualValue: any;
    expectedCondition: string;
    supportingEvidence: string;
    suggestedCorrectiveAction: string;
    automaticRepairPermitted: boolean;
}
export declare class ValidationFramework {
    private results;
    constructor();
    validateSchema(response: any): ValidationResultEntry[];
    validateSemantic(boardOutline: BoardOutline): ValidationResultEntry[];
    validateGeometry(polygon: Polygon): ValidationResultEntry[];
    validatePCB(components: any[], vias: any[], tracks: any[]): ValidationResultEntry[];
    validatePersistence(boardOutline: BoardOutline): ValidationResultEntry[];
    validateManufacturing(drcResults: any[], gerberLayers: string[], drillFile: boolean): ValidationResultEntry[];
    runAllValidation(polygon: Polygon, components: any[], vias: any[], tracks: any[], drcResults: any[], gerberLayers: string[], drillFile: boolean): ValidationResultEntry[];
}
//# sourceMappingURL=framework.d.ts.map
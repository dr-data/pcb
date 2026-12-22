import { Polygon } from './primitives';
export interface RepairOptions {
    tolerance: number;
    dryRun: boolean;
    maxDisplacement: number;
}
export interface RepairReport {
    appliedRepairs: string[];
    ambiguousRepairs: string[];
    rejectedRepairs: string[];
    originalArea: number;
    repairedArea: number;
    areaChange: number;
}
export declare enum RepairClassification {
    DeterministicSafe = "DETERMINISTIC_SAFE",
    RepairableAmbiguous = "REPAIRABLE_AMBIGUOUS",
    PotentiallyDestructive = "POTENTIALLY_DESTRUCTIVE",
    Unsupported = "UNSUPPORTED"
}
export interface RepairPolicy {
    classification: RepairClassification;
    eligibleForAutomaticRepair: boolean;
    requiresExplicitApproval: boolean;
    rejectAutomaticModification: boolean;
    reportLimitation: boolean;
}
export interface DefectDetectionResult {
    defectType: string;
    severity: string;
    affectedObject: string;
    actualValue: any;
    expectedCondition: string;
    supportingEvidence: string;
    suggestedCorrectiveAction: string;
    automaticRepairPermitted: boolean;
}
export declare function generalizedRepair(polygon: Polygon, options: RepairOptions): RepairReport;
export declare function dryRunRepair(polygon: Polygon, options: RepairOptions): RepairReport;
export declare function safeRepair(polygon: Polygon, options: RepairOptions): RepairReport;
//# sourceMappingURL=repair.d.ts.map
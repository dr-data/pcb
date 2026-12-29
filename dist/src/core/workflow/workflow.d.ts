import { CanonicalPCBDocument } from '../domain/model.js';
export declare enum DocumentState {
    DocumentLoaded = "DOCUMENT_LOADED",
    DocumentInspected = "DOCUMENT_INSPECTED",
    GeometryValidated = "GEOMETRY_VALIDATED",
    RepairPlanned = "REPAIR_PLANNED",
    RepairApplied = "REPAIR_APPLIED",
    PersistenceVerified = "PERSISTENCE_VERIFIED",
    RoutingReady = "ROUTING_READY",
    RoutingCompleted = "ROUTING_COMPLETED",
    DRCVerified = "DRC_VERIFIED",
    ManufacturingExported = "MANUFACTURING_EXPORTED"
}
export interface WorkflowStateTransition {
    fromState: DocumentState;
    toState: DocumentState;
    valid: boolean;
    invalid: boolean;
    auditLog: string[];
    error?: {
        code: string;
        message: string;
        suggestedAction: string;
    };
}
export declare class StateDrivenWorkflow {
    private document;
    private cliPath;
    private sessionId;
    private currentState;
    private validationFramework;
    private transaction;
    private auditLog;
    constructor(document: CanonicalPCBDocument, cliPath: string, sessionId: string);
    loadDocument(): Promise<WorkflowStateTransition>;
    inspectDocument(): Promise<WorkflowStateTransition>;
    validateGeometry(): Promise<WorkflowStateTransition>;
    planRepair(): Promise<WorkflowStateTransition>;
    applyRepair(): Promise<WorkflowStateTransition>;
    verifyPersistence(): Promise<WorkflowStateTransition>;
    prepareRouting(): Promise<WorkflowStateTransition>;
    completeRouting(): Promise<WorkflowStateTransition>;
    verifyDRC(): Promise<WorkflowStateTransition>;
    exportManufacturing(): Promise<WorkflowStateTransition>;
    runFullWorkflow(): Promise<WorkflowStateTransition[]>;
    getCurrentState(): DocumentState;
    getAuditLog(): string[];
}
//# sourceMappingURL=workflow.d.ts.map
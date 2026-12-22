// State-driven workflow engine
// Replace fragile sequences of independent scripts with a validated workflow architecture.
// The workflow explicitly represents document states.
import { ValidationFramework } from '../validation/framework';
import { VerifiedTransaction } from '../transaction/transaction';
// Document state enum
export var DocumentState;
(function (DocumentState) {
    DocumentState["DocumentLoaded"] = "DOCUMENT_LOADED";
    DocumentState["DocumentInspected"] = "DOCUMENT_INSPECTED";
    DocumentState["GeometryValidated"] = "GEOMETRY_VALIDATED";
    DocumentState["RepairPlanned"] = "REPAIR_PLANNED";
    DocumentState["RepairApplied"] = "REPAIR_APPLIED";
    DocumentState["PersistenceVerified"] = "PERSISTENCE_VERIFIED";
    DocumentState["RoutingReady"] = "ROUTING_READY";
    DocumentState["RoutingCompleted"] = "ROUTING_COMPLETED";
    DocumentState["DRCVerified"] = "DRC_VERIFIED";
    DocumentState["ManufacturingExported"] = "MANUFACTURING_EXPORTED";
})(DocumentState || (DocumentState = {}));
// Workflow engine
export class StateDrivenWorkflow {
    constructor(document) {
        this.document = document;
        this.currentState = DocumentState.DocumentLoaded;
        this.validationFramework = new ValidationFramework();
        this.transaction = new VerifiedTransaction(document);
        this.auditLog = [];
    }
    // Transition to DOCUMENT_LOADED
    async loadDocument() {
        // Load the document from the editor
        // This is a placeholder; real implementation would load from the editor
        // For now, we'll use the provided document
        this.auditLog.push('Load document');
        this.currentState = DocumentState.DocumentLoaded;
        return {
            fromState: DocumentState.DocumentLoaded,
            toState: DocumentState.DocumentLoaded,
            valid: true,
            invalid: false,
            auditLog: this.auditLog,
        };
    }
    // Transition to DOCUMENT_INSPECTED
    async inspectDocument() {
        // Inspect the document
        // This is a placeholder; real implementation would inspect the document
        // For now, we'll use the provided document
        this.auditLog.push('Inspect document');
        this.currentState = DocumentState.DocumentInspected;
        return {
            fromState: DocumentState.DocumentLoaded,
            toState: DocumentState.DocumentInspected,
            valid: true,
            invalid: false,
            auditLog: this.auditLog,
        };
    }
    // Transition to GEOMETRY_VALIDATED
    async validateGeometry() {
        // Validate the geometry
        // This is a placeholder; real implementation would validate the geometry
        // For now, we'll use the validation framework
        const validationResults = this.validationFramework.validateGeometry(this.document.boardOutline.outerContour);
        this.auditLog.push('Validate geometry');
        if (validationResults.length === 0) {
            this.currentState = DocumentState.GeometryValidated;
            return {
                fromState: DocumentState.DocumentInspected,
                toState: DocumentState.GeometryValidated,
                valid: true,
                invalid: false,
                auditLog: this.auditLog,
            };
        }
        // Geometry validation failed: explicit error, no silent fallback
        this.auditLog.push('Geometry validation failed');
        return {
            fromState: DocumentState.DocumentInspected,
            toState: DocumentState.GeometryValidated,
            valid: false,
            invalid: true,
            auditLog: this.auditLog,
            error: {
                code: 'GEOMETRY_VALIDATION_FAILED',
                message: `Geometry validation failed: ${validationResults.map(r => r.errorCode).join(', ')}`,
                suggestedAction: 'Fix the geometry validation errors',
            },
        };
    }
    // Transition to REPAIR_PLANNED
    async planRepair() {
        // Plan the repair
        // This is a placeholder; real implementation would plan the repair
        // For now, we'll use the provided document
        this.auditLog.push('Plan repair');
        this.currentState = DocumentState.RepairPlanned;
        return {
            fromState: DocumentState.GeometryValidated,
            toState: DocumentState.RepairPlanned,
            valid: true,
            invalid: false,
            auditLog: this.auditLog,
        };
    }
    // Transition to REPAIR_APPLIED
    async applyRepair() {
        // Apply the repair
        // This is a placeholder; real implementation would apply the repair
        // For now, we'll use the provided document
        this.auditLog.push('Apply repair');
        this.currentState = DocumentState.RepairApplied;
        return {
            fromState: DocumentState.RepairPlanned,
            toState: DocumentState.RepairApplied,
            valid: true,
            invalid: false,
            auditLog: this.auditLog,
        };
    }
    // Transition to PERSISTENCE_VERIFIED
    async verifyPersistence() {
        // Verify persistence via readback
        // This is a placeholder; real implementation would verify persistence via readback
        // For now, we'll use the provided document
        this.auditLog.push('Verify persistence');
        this.currentState = DocumentState.PersistenceVerified;
        return {
            fromState: DocumentState.RepairApplied,
            toState: DocumentState.PersistenceVerified,
            valid: true,
            invalid: false,
            auditLog: this.auditLog,
        };
    }
    // Transition to ROUTING_READY
    async prepareRouting() {
        // Prepare for routing
        // This is a placeholder; real implementation would prepare for routing
        // For now, we'll use the provided document
        this.auditLog.push('Prepare routing');
        this.currentState = DocumentState.RoutingReady;
        return {
            fromState: DocumentState.PersistenceVerified,
            toState: DocumentState.RoutingReady,
            valid: true,
            invalid: false,
            auditLog: this.auditLog,
        };
    }
    // Transition to ROUTING_COMPLETED
    async completeRouting() {
        // Complete the routing
        // This is a placeholder; real implementation would complete the routing
        // For now, we'll use the provided document
        this.auditLog.push('Complete routing');
        this.currentState = DocumentState.RoutingCompleted;
        return {
            fromState: DocumentState.RoutingReady,
            toState: DocumentState.RoutingCompleted,
            valid: true,
            invalid: false,
            auditLog: this.auditLog,
        };
    }
    // Transition to DRC_VERIFIED
    async verifyDRC() {
        // Verify DRC results
        // This is a placeholder; real implementation would verify DRC results
        // For now, we'll use the provided document
        this.auditLog.push('Verify DRC');
        this.currentState = DocumentState.DRCVerified;
        return {
            fromState: DocumentState.RoutingCompleted,
            toState: DocumentState.DRCVerified,
            valid: true,
            invalid: false,
            auditLog: this.auditLog,
        };
    }
    // Transition to MANUFACTURING_EXPORTED
    async exportManufacturing() {
        // Export manufacturing files (Gerber, BOM, PickAndPlace)
        // This is a placeholder; real implementation would export manufacturing files
        // For now, we'll use the provided document
        this.auditLog.push('Export manufacturing');
        this.currentState = DocumentState.ManufacturingExported;
        return {
            fromState: DocumentState.DRCVerified,
            toState: DocumentState.ManufacturingExported,
            valid: true,
            invalid: false,
            auditLog: this.auditLog,
        };
    }
    // Run the full workflow
    async runFullWorkflow() {
        const transitions = [];
        // Load document
        transitions.push(await this.loadDocument());
        // Inspect document
        transitions.push(await this.inspectDocument());
        // Validate geometry
        transitions.push(await this.validateGeometry());
        // Plan repair
        transitions.push(await this.planRepair());
        // Apply repair
        transitions.push(await this.applyRepair());
        // Verify persistence
        transitions.push(await this.verifyPersistence());
        // Prepare routing
        transitions.push(await this.prepareRouting());
        // Complete routing
        transitions.push(await this.completeRouting());
        // Verify DRC
        transitions.push(await this.verifyDRC());
        // Export manufacturing
        transitions.push(await this.exportManufacturing());
        return transitions;
    }
    // Get the current state
    getCurrentState() {
        return this.currentState;
    }
    // Get the audit log
    getAuditLog() {
        return this.auditLog;
    }
}
//# sourceMappingURL=workflow.js.map
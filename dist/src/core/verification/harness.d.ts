import { CanonicalPCBDocument } from '../domain/model.js';
import { WorkflowStateTransition } from '../workflow/workflow.js';
export interface VerificationPredicate {
    boardOutlinePersisted: boolean;
    boardOutlineOnCorrectLayer: boolean;
    boardOutlineClosedContour: boolean;
    boardOutlineValidCoordinateSystem: boolean;
    autoRoutingCompleted: boolean;
    drcNoViolations: boolean;
    manufacturingExported: boolean;
}
export declare class VerificationHarness {
    private document;
    private cliPath;
    private sessionId;
    private baseline;
    private validationFramework;
    private workflow;
    constructor(document: CanonicalPCBDocument, cliPath: string, sessionId: string);
    captureBaseline(): Promise<VerificationPredicate>;
    verify(): Promise<VerificationPredicate>;
    compareOldVsNew(): Promise<VerificationPredicate>;
    runFullWorkflowAndVerify(): Promise<WorkflowStateTransition[]>;
}
//# sourceMappingURL=harness.d.ts.map
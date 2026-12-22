import { CanonicalPCBDocument } from '../domain/model';
import { WorkflowStateTransition } from '../workflow/workflow';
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
    private baseline;
    private validationFramework;
    private workflow;
    constructor(document: CanonicalPCBDocument);
    captureBaseline(): Promise<VerificationPredicate>;
    verify(): Promise<VerificationPredicate>;
    compareOldVsNew(): Promise<VerificationPredicate>;
    runFullWorkflowAndVerify(): Promise<WorkflowStateTransition[]>;
}
//# sourceMappingURL=harness.d.ts.map
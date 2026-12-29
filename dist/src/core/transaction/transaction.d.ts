import { CanonicalPCBDocument } from '../domain/model.js';
import { ValidationResultEntry } from '../validation/framework.js';
export declare enum TransactionState {
    ReadCurrentDocument = "READ_CURRENT_DOCUMENT",
    CaptureBaseline = "CAPTURE_BASELINE",
    GenerateModificationPlan = "GENERATE_MODIFICATION_PLAN",
    ValidateProposedChanges = "VALIDATE_PROPOSED_CHANGES",
    ApplyChanges = "APPLY_CHANGES",
    SaveDocument = "SAVE_DOCUMENT",
    ReadBackDocument = "READ_BACK_DOCUMENT",
    CompareExpectedActual = "COMPARE_EXPECTED_ACTUAL",
    VerifyInvariants = "VERIFY_INVARIANTS",
    Commit = "COMMIT",
    Recover = "RECOVER"
}
export interface TransactionResult {
    state: TransactionState;
    valid: boolean;
    invalid: boolean;
    committed: boolean;
    recovered: boolean;
    auditLog: string[];
    error?: {
        code: string;
        message: string;
        suggestedAction: string;
    };
}
export declare class VerifiedTransaction {
    private document;
    private baseline;
    private modificationPlan;
    private validationFramework;
    private auditLog;
    constructor(document: CanonicalPCBDocument);
    readCurrentDocument(): Promise<CanonicalPCBDocument>;
    captureBaseline(): Promise<CanonicalPCBDocument>;
    generateModificationPlan(modification: any): Promise<any>;
    validateProposedChanges(): Promise<ValidationResultEntry[]>;
    applyChanges(): Promise<CanonicalPCBDocument>;
    saveDocument(): Promise<boolean>;
    readBackDocument(): Promise<CanonicalPCBDocument>;
    compareExpectedActual(): Promise<boolean>;
    verifyInvariants(): Promise<boolean>;
    commitOrRecover(): Promise<TransactionResult>;
    dryRun(modification: any): Promise<TransactionResult>;
    changePreview(modification: any): Promise<TransactionResult>;
    verifyDocumentIdentity(): Promise<boolean>;
    detectConcurrentModification(): Promise<boolean>;
    idempotentOperation(modification: any): Promise<TransactionResult>;
    recoverFromPartialFailure(): Promise<TransactionResult>;
}
//# sourceMappingURL=transaction.d.ts.map
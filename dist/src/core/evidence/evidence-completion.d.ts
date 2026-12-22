interface EvidenceType {
    commandOutput: string;
    passingTests: boolean;
    runtimeRecording: string;
    benchmark: {
        before: number;
        after: number;
    };
    architectureValidation: boolean;
    gitDiff: string;
    regressionPrevention: boolean;
}
export declare class EvidenceValidationService {
    private cliPath;
    private evidencePath;
    constructor(cliPath: string, evidencePath: string);
    validateEvidence(): Promise<EvidenceType>;
    runCommandOutput(): Promise<string>;
    runPassingTests(): Promise<boolean>;
    runRuntimeRecording(): Promise<string>;
    runBenchmark(): Promise<{
        before: number;
        after: number;
    }>;
    validateArchitecture(): Promise<boolean>;
    getGitDiff(): Promise<string>;
    validateRegressionPrevention(): Promise<boolean>;
}
export declare class EvidenceCompletionChecklist {
    private evidenceValidation;
    constructor(cliPath: string, evidencePath: string);
    checkEvidenceCompletion(): Promise<boolean>;
    runAllEvidenceChecks(): Promise<EvidenceType>;
}
export {};
//# sourceMappingURL=evidence-completion.d.ts.map
export interface SimplificationOpportunity {
    file: string;
    type: 'unused-import' | 'duplicated-implementation' | 'fake-validation' | 'unnecessary-abstraction' | 'deprecated-pattern';
    description: string;
    evidence: string;
    suggestedAction: string;
}
export interface SimplificationAnalysisResult {
    opportunities: SimplificationOpportunity[];
    totalOpportunities: number;
    passed: boolean;
}
export declare class SimplificationAnalyzer {
    private srcDir;
    constructor(srcDir: string);
    analyze(): SimplificationAnalysisResult;
    trackDefectRates(): number;
    trackVerificationCoverage(): number;
    trackPerformance(): number;
    trackAgentIntervention(): number;
    trackHandoffSuccess(): boolean;
    trackCostPerVerifiedTask(): number;
}
export declare const defaultSimplificationOpportunities: SimplificationOpportunity[];
//# sourceMappingURL=simplification-analysis.d.ts.map
interface LoopGuardTrigger {
    condition: 'duplicate-action' | 'repeated-error' | 'no-progress' | 'token-quota-exhaustion' | 'test-timeout' | 'build-passes-integration-fails' | 'placeholder-detected' | 'all-strategies-failed';
    action: 'check-new-evidence' | 'switch-strategy' | 'create-checkpoint' | 'save-state' | 'start-performance-diagnosis' | 'forbid-completion' | 'create-incomplete-task' | 'provide-blocker-evidence';
}
export declare class AgentLoopGuardService {
    private actionHistory;
    private errorHistory;
    private progressHistory;
    private strategyHistory;
    constructor();
    detectDuplicateAction(action: string): Promise<boolean>;
    detectRepeatedError(error: string): Promise<boolean>;
    detectNoProgress(action: string): Promise<boolean>;
    detectTokenQuotaExhaustion(): Promise<boolean>;
    detectTestTimeout(): Promise<boolean>;
    detectBuildPassesIntegrationFails(): Promise<boolean>;
    detectPlaceholder(): Promise<boolean>;
    detectAllStrategiesFailed(): Promise<boolean>;
    enforceLoopGuardRules(): Promise<LoopGuardTrigger[]>;
    maintainSolutionRecord(): Promise<Map<string, string>>;
}
export declare class AgentLoopGuardEnforcement {
    private loopGuard;
    constructor();
    enforceLoopGuard(): Promise<LoopGuardTrigger[]>;
}
export {};
//# sourceMappingURL=agent-loop-guard.d.ts.map
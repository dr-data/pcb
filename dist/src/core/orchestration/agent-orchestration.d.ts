interface TaskOwnership {
    agentId: string;
    taskId: string;
    worktreePath: string;
    lastCheckpoint: string;
    status: 'active' | 'completed' | 'blocked' | 'abandoned';
}
interface CheckpointState {
    completedWork: string[];
    remainingWork: string[];
    gitState: {
        commits: string[];
        workingTreeClean: boolean;
        buildStatus: string;
        verifyStatus: string;
    };
    verificationResults: {
        build: boolean;
        tests: boolean;
        verify: boolean;
    };
    blockers: string[];
    nextExecutableAction: string;
}
export declare class AgentOrchestrationService {
    private checkpointPath;
    private worktreePath;
    private taskId;
    private agentId;
    constructor(checkpointPath: string, worktreePath: string, taskId: string, agentId: string);
    createCheckpoint(): Promise<CheckpointState>;
    detectProgress(): Promise<CheckpointState>;
    enforceRetryLimit(): Promise<number>;
    automaticHandoff(): Promise<CheckpointState>;
    preventConcurrentModifications(): Promise<boolean>;
}
export declare class TaskOwnershipRegistry {
    private tasks;
    constructor();
    registerTask(agentId: string, taskId: string, worktreePath: string): TaskOwnership;
    checkTaskOwnership(taskId: string): TaskOwnership | undefined;
    preventMultipleAgents(taskId: string): boolean;
}
export {};
//# sourceMappingURL=agent-orchestration.d.ts.map
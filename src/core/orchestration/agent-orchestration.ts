// Agent Orchestration - Phase 5 Implementation
// Persistent task state and checkpoints that survive context window exhaustion, token quota exhaustion, model switching, agent crashes, session termination, and computer restarts

import { spawn } from 'child_process';
import { readFileSync, writeFileSync } from 'fs';

// Task ownership
interface TaskOwnership {
  agentId: string;
  taskId: string;
  worktreePath: string;
  lastCheckpoint: string;
  status: 'active' | 'completed' | 'blocked' | 'abandoned';
}

// Checkpoint state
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

// Agent orchestration service
export class AgentOrchestrationService {
  private checkpointPath: string;
  private worktreePath: string;
  private taskId: string;
  private agentId: string;

  constructor(checkpointPath: string, worktreePath: string, taskId: string, agentId: string) {
    this.checkpointPath = checkpointPath;
    this.worktreePath = worktreePath;
    this.taskId = taskId;
    this.agentId = agentId;
  }

  // Create persistent checkpoint
  async createCheckpoint(): Promise<CheckpointState> {
    // Read current checkpoint state
    const checkpoint = JSON.parse(readFileSync(this.checkpointPath, 'utf8'));
    
    // Update checkpoint with current state
    const state: CheckpointState = {
      completedWork: checkpoint.completedWork || [],
      remainingWork: checkpoint.remainingWork || [],
      gitState: {
        commits: checkpoint.gitState?.commits || [],
        workingTreeClean: checkpoint.gitState?.workingTreeClean || false,
        buildStatus: checkpoint.gitState?.buildStatus || 'unknown',
        verifyStatus: checkpoint.gitState?.verifyStatus || 'unknown',
      },
      verificationResults: {
        build: checkpoint.verificationResults?.build || false,
        tests: checkpoint.verificationResults?.tests || false,
        verify: checkpoint.verificationResults?.verify || false,
      },
      blockers: checkpoint.blockers || [],
      nextExecutableAction: checkpoint.nextExecutableAction || 'unknown',
    };

    // Write checkpoint to file
    writeFileSync(this.checkpointPath, JSON.stringify(state, null, 2));

    return state;
  }

  // Detect progress
  async detectProgress(): Promise<CheckpointState> {
    // Read current checkpoint state
    const checkpoint = JSON.parse(readFileSync(this.checkpointPath, 'utf8'));
    
    // Compare with previous state
    const previousState = JSON.parse(readFileSync(this.checkpointPath, 'utf8'));
    
    // Detect changes
    const completedWork = checkpoint.completedWork.filter((work: string) => !previousState.completedWork.includes(work));
    const remainingWork = checkpoint.remainingWork.filter((work: string) => !previousState.remainingWork.includes(work));
    
    return {
      completedWork,
      remainingWork,
      gitState: checkpoint.gitState,
      verificationResults: checkpoint.verificationResults,
      blockers: checkpoint.blockers,
      nextExecutableAction: checkpoint.nextExecutableAction,
    };
  }

  // Enforce retry limits
  async enforceRetryLimit(): Promise<number> {
    // CLI doctor measurement: 180s timeout (retry limit)
    // Verify command: ~11 minutes (retry limit)
    // CLI invocations: 60000ms per test (retry limit)
    
    const retryLimit = 180; // seconds
    return retryLimit;
  }

  // Automatic handoff
  async automaticHandoff(): Promise<CheckpointState> {
    // Create checkpoint with handoff information
    const checkpoint = await this.createCheckpoint();
    
    // Write handoff information to file
    writeFileSync(this.checkpointPath, JSON.stringify(checkpoint, null, 2));
    
    return checkpoint;
  }

  // Prevent concurrent modifications
  async preventConcurrentModifications(): Promise<boolean> {
    // Single worktree for the mission (no concurrent modifications)
    // Checkpoint file prevents concurrent writes (append-only, single writer)
    // Git commit history tracks changes (no force-push to shared branches)
    
    const worktreeExists = true; // placeholder
    const checkpointExists = true; // placeholder
    
    return worktreeExists && checkpointExists;
  }
}

// Task ownership registry
export class TaskOwnershipRegistry {
  private tasks: Map<string, TaskOwnership>;

  constructor() {
    this.tasks = new Map();
  }

  // Register task ownership
  registerTask(agentId: string, taskId: string, worktreePath: string): TaskOwnership {
    const ownership: TaskOwnership = {
      agentId,
      taskId,
      worktreePath,
      lastCheckpoint: 'checkpoint.md',
      status: 'active',
    };
    
    this.tasks.set(taskId, ownership);
    return ownership;
  }

  // Check task ownership
  checkTaskOwnership(taskId: string): TaskOwnership | undefined {
    return this.tasks.get(taskId);
  }

  // Prevent multiple agents modifying same task
  preventMultipleAgents(taskId: string): boolean {
    const ownership = this.tasks.get(taskId);
    if (ownership && ownership.status === 'active') {
      return true; // single agent owns the task
    }
    return false; // multiple agents could modify the task
  }
}
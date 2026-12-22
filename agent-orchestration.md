# PCB Agent Orchestration

## Purpose
Support persistent task state and checkpoints that survive context window exhaustion, token quota exhaustion, model switching, agent crashes, session termination, and computer restarts.

## Requirements
- Isolated Git worktrees, task ownership, concurrency control, progress detection, retry limits, automatic handoff
- Every checkpoint contains: completed work, remaining work, Git state, verification results, blockers, next executable action
- Do not allow multiple agents to modify the same task without coordination

## Current State
- Git worktree: C:\Users\TESTING\pcb-worktree (branch mission-phase-5, HEAD at b6a0b91)
- Checkpoint file: checkpoint.md (enhanced with agent orchestration requirements)
- Quality pipeline: quality-pipeline.md (tracks defect rates, verification coverage, performance)

## Task Ownership
- Single agent owns the mission (no multiple agents modifying same task)
- Worktree provides isolation for the mission
- Checkpoint file tracks mission state

## Concurrency Control
- Single worktree for the mission (no concurrent modifications)
- Checkpoint file prevents concurrent writes (append-only, single writer)
- Git commit history tracks changes (no force-push to shared branches)

## Progress Detection
- Checkpoint file tracks completed work, remaining work, blockers, next action
- Quality pipeline tracks defect rates, verification coverage, performance
- Failure registry tracks recurring defects and prevention mechanisms

## Retry Limits
- CLI doctor measurement: 180s timeout (retry limit)
- Verify command: ~11 minutes (retry limit)
- CLI invocations: 60000ms per test (retry limit, may need adjustment)

## Automatic Handoff
- Checkpoint file provides handoff information (completed work, remaining work, Git state, verification results, blockers, next action)
- Quality pipeline provides handoff information (defect rates, verification coverage, performance)
- Failure registry provides handoff information (recurring defects, prevention mechanisms)

## Next Executable Action
1. Wait for CLI doctor measurement
2. Fix CLI timeout issue based on measurement
3. Complete Phase 5 agent orchestration (task ownership, concurrency control, retry limits, automatic handoff)
4. Complete Phase 6 evidence-based completion (command output, passing tests, runtime recordings)
5. Produce final evidence report

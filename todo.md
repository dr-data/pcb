# Self-Improving AI Software Engineering Environment — todo checklist

## Phase A: Frame
1. Read Principles section of poteto-mode (done)
2. Definition of done: `npm run verify` passes all gates on real artifact, evidence report produced
3. Scope: audit, deterministic constraints, bug prevention, verification infra, agent orchestration, evidence-based completion, continuous improvement
4. Rigor level: high (production-readiness mission with external gates)

## Phase B: Design the workflow
5. Audit existing implementation (src/core, src/cli, tests)
6. Identify duplicated logic, hidden assumptions, hardcoded dimensions, numerical instability, incomplete error handling
7. Verify all scripts use shared geometry engine instead of bypassing it
8. Establish measurable baseline (test counts, build status, performance)
9. Build verification harness before the work, baseline captured from pre-change state
10. Design deterministic constraints (type checking, schema validation, architecture enforcement, forbidden APIs, module boundaries, state transitions, data integrity, security, performance budgets, quality gates)
11. Design bug prevention pipeline (reproduce, failing regression test, root cause, generalise, fix, property tests, search for similar defects, verify independently, record in failure registry)
12. Design verification infrastructure (unified verify command, feature map)
13. Design agent orchestration (persistent task state, checkpoints, worktrees, task ownership, concurrency, retry limits, handoff)
14. Design evidence-based completion (command output, passing tests, runtime recordings, benchmarks, architecture validation, git diff, regression prevention evidence)
15. Design continuous improvement (failure registry, quality pipeline, simplification opportunities, defect rate tracking)

## Phase C: Run the loop
16. Execute repository audit (Phase 1 of mission)
17. Execute deterministic constraints (Phase 2 of mission)
18. Execute bug prevention (Phase 3 of mission)
19. Execute verification infrastructure (Phase 4 of mission)
20. Execute agent orchestration (Phase 5 of mission)
21. Execute evidence-based completion (Phase 6 of mission)
22. Execute continuous improvement (Phase 7 of mission)

## Phase D: Keep the audit trail
23. Log decisions via show-me-your-work (decisions.tsv)

## Phase E: Verify and hand back
24. Verify against definition of done on real product
25. Final evidence report with before/after, confirmed defects, test counts, verification results, performance comparisons, code line count changes, dependency changes, remaining limitations

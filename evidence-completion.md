# PCB Evidence-Based Completion

## Purpose
An agent cannot mark a task complete solely based on its own reasoning. Require appropriate evidence.

## Evidence Requirements
- Actual command output (not self-report)
- Passing tests (not "it compiles")
- Runtime recordings or screenshots (for UI/CLI verification)
- Before and after benchmarks (for performance verification)
- Architecture validation (for dependency enforcement)
- Git diff (for code changes)
- Regression prevention evidence (for bug fixes)

## Current Evidence
- Build: `npm run build` passes (exit 0, no errors)
- Verify command: `npm run verify` failed (exit 1, 11 tests failed due to CLI timeout)
- Git commit: b6a0b91 (Phase 2 changes)
- Git diff: working tree clean after commit
- Architecture check: dependency-check.ts added (placeholder, not yet scanning imports)
- CLI doctor measurement: running in background (PID 46556, started 11:04:46 AM)

## Missing Evidence
- Runtime recordings/screenshots (for CLI verification)
- Before/after benchmarks (for performance verification)
- Regression prevention evidence (for CLI timeout fix)
- Architecture validation (dependency-check.ts is placeholder)

## Evidence Validation Rules
- Never fabricate verification results
- Never weaken, delete or bypass a failing test merely to achieve a passing build
- Verify against the real artifact, not a proxy or self-report
- When something passes too easily, suspect the observation method before the system

## Next Evidence Actions
1. Wait for CLI doctor measurement (actual command output)
2. Fix CLI timeout issue (regression prevention evidence)
3. Run verify command again (passing tests evidence)
4. Add architecture validation (dependency-check.ts scanning imports)
5. Add runtime recordings for CLI verification
6. Add before/after benchmarks for performance verification

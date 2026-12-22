# PCB Feature Map

## Overview
This feature map enables agents to operate and verify the PCB geometry engine from a user's perspective.

## Core Modules

### Geometry Engine
- `src/core/geometry/` — coordinate transformation, validation, repair, polygonization, serialization
- Key functions: `validateTopology`, `validateClosedContour`, `detectSelfIntersections`, `generalizedRepair`, `safeRepair`
- Coordinate convention: height-minus (`ySVG = height - yCartesian`)
- Layer 11 = "Board Outline Layer" (type OTHER)

### Validation Framework
- `src/core/validation/framework.ts` — unified validation with 6 levels (Schema, Semantic, Geometry, PCB, Persistence, Manufacturing)
- Uses imported validate.ts functions (not local placeholders)

### Transport Layer
- `src/core/transport/transport.ts` — reliable API transport with binary support, chunked transfers, checksums
- `src/core/transport/binary-transport.ts` — binary payload extraction
- `src/core/transport/cli-capture-verification.ts` — CLI output capture verification

### Adapters
- `src/core/adapters/editor-api.ts` — editor API adapter (placeholder)
- `src/core/adapters/editor-api-real.ts` — real editor API adapter
- `src/core/adapters/autorouter.ts` — autorouter adapter (placeholder)
- `src/core/adapters/autorouter-real.ts` — real autorouter adapter
- `src/core/adapters/gerber.ts` — Gerber adapter (placeholder)
- `src/core/adapters/gerber-real.ts` — real Gerber adapter
- `src/core/adapters/lceda-cli.ts` — LCEDA Pro CLI adapter

### CLI Commands
- `src/cli/validate.ts` — validate PCB geometry
- `src/cli/test.ts` — run tests
- `src/cli/route.ts` — autoroute PCB
- `src/cli/repair.ts` — repair PCB geometry
- `src/cli/inspect.ts` — inspect PCB
- `src/cli/export.ts` — export PCB (Gerber, BOM, image)
- `src/cli/doctor.ts` — probe endpoint

### Domain Model
- `src/core/domain/model.ts` — canonical typed PCB domain model
- `src/core/layer/registry.ts` — semantic layer registry
- `src/core/api/capability.ts` — capability-driven API integration

### Transaction & Workflow
- `src/core/transaction/transaction.ts` — verified document transactions
- `src/core/workflow/workflow.ts` — state-driven workflow engine
- `src/core/verification/harness.ts` — verification harness

## Verification Commands
- `npm run build` — TypeScript compilation
- `npm run test` — full test suite (jest)
- `npm run verify` — build + architecture-check + test
- `npm run test:geometry` — geometry tests
- `npm run test:integration` — integration tests
- `npm run test:regression` — regression tests
- `npm run test:property` — property-based tests
- `npm run test:performance` — performance benchmarks
- `npm run architecture-check` — architecture dependency enforcement

## CLI Executable
- `C:\Users\TESTING\Downloads\lceda-pro-windows-x64-4.1.128.exe` — LCEDA Pro CLI (238MB)
- CLI help: `lceda-pro --help`
- CLI commands: `doctor`, `invoke`, `session list`, `mode query`, `doc api`, `format validate`

## Test Structure
- `tests/geometry/` — geometry validation, repair, polygonization tests
- `tests/integration/` — editor API, autorouter, Gerber integration tests
- `tests/regression/` — auto-routing, binary transport, board outline, CLI capture, Gerber export tests
- `tests/fixtures/` — board outline fixtures

## Known Issues
- CLI stdout capture: PowerShell does not capture stdout, use pipe (`| Out-String`) or Start-Process
- Code injection: `extractBinary` interpolates `request.code` directly (now validated)
- Hardcoded layer 11 throughout tests/CLI/diagnostics
- Hardcoded board dimensions 96.5 x 49.5
- Root scripts use `require` under `"type": "module"` (throws at runtime)
- Root scripts use `JSON.stringify(code)` for `--code` (contradicting transport guidance)

## Agent Orchestration
- Persistent task state and checkpoints survive context window exhaustion, token quota exhaustion, model switching, agent crashes, session termination, computer restarts
- Isolated Git worktrees, task ownership, concurrency control, progress detection, retry limits, automatic handoff
- Every checkpoint contains: completed work, remaining work, Git state, verification results, blockers, next executable action

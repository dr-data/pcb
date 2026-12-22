# PCB Failure Registry

## Purpose
Track recurring defects, prevention mechanisms, and quality improvement opportunities.

## Known Failures

### 1. ESM/require bug
- **Defect:** `require('crypto')` in ESM project throws at runtime
- **Root cause:** Package is `"type": "module"` but code uses `require`
- **Prevention:** Use `import` instead of `require` in ESM project
- **Fix applied:** Fixed in `src/core/transport/transport.ts` (import crypto at top level)
- **Status:** FIXED

### 2. Coordinate convention conflict
- **Defect:** `canonical.ts` uses negate-Y, contradicting verified height-minus convention
- **Root cause:** Two conflicting coordinate conventions (canonical.ts vs coordinate.ts)
- **Prevention:** Use authoritative coordinate.ts (height-minus convention)
- **Fix applied:** Deleted `canonical.ts` (unused, contradicts verified convention)
- **Status:** FIXED

### 3. Validation framework shadowing
- **Defect:** `framework.ts` redefines local functions that shadow imported validate.ts versions
- **Root cause:** Local placeholder functions instead of imported validate.ts functions
- **Prevention:** Import validate.ts functions and use them instead of local placeholders
- **Fix applied:** Removed local placeholders, imported validate.ts functions
- **Status:** FIXED

### 4. Code injection in extractBinary
- **Defect:** `extractBinary` interpolates `request.code` directly into generated JS without sanitization
- **Root cause:** String interpolation without validation
- **Prevention:** Validate request.code before interpolation
- **Fix applied:** Added `isValidExpression` validation function
- **Status:** FIXED

### 5. CLI stdout capture broken
- **Defect:** PowerShell does not capture stdout, CLI invocations fail
- **Root cause:** PowerShell stdout capture broken, Node.js spawn with stdio:'pipe' may not work
- **Prevention:** Use pipe (`| Out-String`) or Start-Process -Wait -RedirectStandardOutput
- **Status:** OPEN (needs investigation)

### 6. Root scripts require/import inconsistency
- **Defect:** Root scripts mix `require` and `import` under `"type": "module"`
- **Root cause:** Inconsistent module system usage
- **Prevention:** Use `import` consistently in ESM project
- **Fix applied:** Fixed export_pcb_image*.js scripts to use import
- **Status:** PARTIALLY FIXED (other scripts still need fixing)

### 7. Root scripts JSON.stringify(code)
- **Defect:** Root scripts use `JSON.stringify(code)` for `--code`, contradicting transport guidance
- **Root cause:** Incorrect CLI invocation pattern
- **Prevention:** Pass code directly as `--code`, not JSON.stringify'd
- **Fix applied:** Fixed export_pcb_image*.js scripts to pass code directly
- **Status:** PARTIALLY FIXED (other scripts still need fixing)

### 8. Jest worker OOM crashes
- **Defect:** Jest workers run out of memory, 9 failing suites
- **Root cause:** Memory pressure from large test suites
- **Prevention:** Use `--maxWorkers=1` to reduce memory pressure
- **Status:** OPEN (needs investigation)

### 9. CLI invocations slow
- **Defect:** CLI invocations exceed 60000ms timeout
- **Root cause:** CLI executable is slow (238MB), 7 invocations per test exceed timeout
- **Prevention:** Reduce CLI invocations per test or increase timeout
- **Status:** OPEN (needs investigation)

### 10. Hardcoded layer 11
- **Defect:** Hardcoded layer 11 throughout tests/CLI/diagnostics
- **Root cause:** Unverified assumption baked into code
- **Prevention:** Use semantic layer registry instead of hardcoded layer IDs
- **Status:** OPEN (needs investigation)

### 11. Hardcoded board dimensions
- **Defect:** Hardcoded board dimensions 96.5 x 49.5 throughout tests/fixtures
- **Root cause:** Unverified assumption baked into code
- **Prevention:** Use configurable board dimensions from fixtures
- **Status:** OPEN (needs investigation)

## Quality Improvement Opportunities
- Reduce root scripts (68+ step*.js scripts, near-identical variants)
- Remove unused geometry libraries (clipper2-ts, flatten-js, jsts installed but unused)
- Fix fake validations that always pass (validateCutouts, checkNumericalConsistency, verifyPersistence)
- Add tests for -real adapters (editor-api-real, autorouter-real, gerber-real)
- Add tests for core modules (CapabilityRegistry, LayerRegistry, ValidationFramework)

## Defect Rate Tracking
- Baseline: 23 suites, 11 failed, 100 passed (from subagent audit)
- Current: verify command running (build + architecture-check + test)
- Target: all tests pass, no OOM crashes, CLI invocations within timeout

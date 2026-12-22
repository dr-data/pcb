# PCB Geometry Pipeline Fixing Plan

## Current Status
- Build succeeds with `module: "ESNext`, `moduleResolution: "bundler"`
- 50 tests pass (18 suites) — fast-check ESM issue resolved by renaming test file to `.mts` and using `--experimental-vm-modules`
- Polygonize test passes (4 segments for rectangle)
- Coordinate.ts fixes applied (verifyRoundTrip and private options access)
- Coordinate convention confirmed as height-minus (`ySVG = height - yCartesian`)

## Completed Work

### Step 1: Fix fast-check ESM module issue
- Renamed test file to `.test.mts`
- Changed package.json to `"type": "module"`
- Renamed jest.config.js to jest.config.cjs
- Updated test script to use `node --experimental-vm-modules node_modules/jest/bin/jest.js`
- Added `noNaN: true` to fc.float to avoid NaN values in property tests
- Fixed property test logic to check correct properties (area preservation and topology preservation)

### Step 2: Run tests to verify implementation
- All 50 tests pass (18 suites)
- fast-check property tests now pass

### Step 3: Verify build compiles cleanly
- Build compiles cleanly with `npm run build`

### Step 4: End-to-end verification
- Autorouting completed successfully with new polyline primitive (jobId fe-auto-mxvpbaol-8glrhs, state completed, progress 100)
- AUTO_ROUTE_FAILED resolved
- Board outline on correct semantic layer (Board Outline Layer, layer 11)
- Geometry valid (closed contour, valid topology)

## Expected Outcome
- 50 tests passing (18 suites)
- Build compiles cleanly
- AUTO_ROUTE_FAILED resolved
- Board outline on correct semantic layer (Board Outline Layer, layer 11)
- Geometry valid (closed contour, valid topology)
- Autorouting completed successfully

## Notes
- Coordinate convention: height-minus (`ySVG = height - yCartesian`)
- Layer 11 = "Board Outline Layer" (type OTHER)
- 260 layers total
- Existing libraries: `clipper2-ts`, `flatten-js`, `jsts`, `fast-check`
- `robust-predicates` not installed (may be needed for robust polygonization)
- fast-check is ESM-only (`"type": "module"`), resolved by renaming test file to `.mts` and using `--experimental-vm-modules`
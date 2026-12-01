# TPE–Canon Runtime Verification

Date: 2026-12-01. Runtime checks distinguish observed behavior from source-level assumptions. The source snapshot baseline is GitHub `main` at `acc55659f81b947448e89c2132fc0a0167970fb4`.

## Environment and commands

- Node.js v20.19.5, npm 10.8.2, Bun 1.4.5.
- `bun install --frozen-lockfile`: PASS (clean GitHub clone; no dependency or lockfile changes).
- `bun run lint`: PASS.
- `bun run test`: PASS (existing suites plus TPE importer and adaptive-coordinate suites; unsafe exact-integer regression included).
- `bun run build`: PASS. Vite reports its existing native config `__dirname` advisory and a >500 kB chunk advisory; neither prevents a successful build.
- `bun run compare:tpe`: PASS.
- `bun run example:tpe`: PASS.
- Standalone schema checked with temporary AJV CLI 5, not added to project dependencies: actual TPE 1.1 and TGP 1.0 fixtures accepted; unsupported version and missing required envelope rejected.
- Some first attempts to run TSX commands in the restricted sandbox failed with EPERM creating `/tmp/tsx-1000/*.pipe`. The same commands were rerun successfully in the approved process context; the EPERM attempts are environment restrictions and are not counted as test results.

## Passport/browser scenario

The actual TPE 1.1.0 3–4–5 fixture was imported and explicitly applied in the local Canon app. UI displayed `TPE_1_1`, `DISCRETE / EXACT_INTEGER_STRING`, sides `3 / 4 / 5`, `r / S / P / p = 1 / 6 / 12 / 6`, TGP digest PASS, TPE wrapper digest PASS, and math invariants PASS. Canon runtime aliases were vertical `a=4`, horizontal `b=3`.

Real SVG background pointer drags moved the scene in multiple directions, followed by return to fit-view. Pan was combined with zoom in/out, manual grid step `2`, and viewport resize to 1100×760; additional panning was performed at the resized viewport. After these operations, the import panel still showed 3–4–5, `a=4,b=3`, both digests PASS and math PASS. The original JSON inspector remained available and showed the same deterministic digest `111c539473d6e8c00ff5c19b603a13fd438080df48987feb249c204a2b98f7b0`. Viewport was reset to default after testing. Browser console errors/warnings: none. Pan, Pan+Zoom, Pan+Grid, Pan+viewport resize, repeated pan/zoom and return-to-fit: PASS.

## Fixture inventory and comparisons

Thirteen actual TPE API-generated fixtures were imported and compared: 3–4–5, 6–8–10, 5–12–13, 8–15–17, 7–24–25, 1–100, 100–1, 1–1–√2, 3e-6–4e-6, discrete 3e6–4e6, continuous 3,000,000.25–4,000,000, and 0.001–250 / 250–0.001. The C=6 tampered passport is synthetic negative data and is not used as a valid comparison input.

All 13 valid TPE fixtures were imported via the public Canon adapter. All 18 shared metrics each passed: 234/234 PASS, 0 FAIL. Tolerance remains `1e-9 × max(1, |TPE|, |Canon|)`. The Markdown and JSON reports include absolute residual, relative residual, allowed absolute residual and result for each comparison.

## Known scope limits

The passport contract does not contain Canon exterior-square, Four Circles, or Thales outputs; those are not claimed as TPE cross-engine matches. Canon calculates them independently from imported sides. Canon does not generate a new passport or digest, so view operations do not produce a new Canon passport; the imported original JSON remains inspectable and unchanged.

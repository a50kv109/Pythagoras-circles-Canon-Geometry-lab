# TPE–Canon Integration Audit

Date: 2026-12-01. Initial review used a separate workspace copy of the provided ZIP because it has no `.git` directory. After review and verification, the resulting tracked source/documentation changes were copied into the requested local project folder. No Git history was created.

## Baseline architecture

- `src/math/RightTriangle.ts` builds the legacy OAB frame: O=(0,0), A=(0,a) and B=(b,0); `FourCirclesModel.ts` derives squares, circles and invariants from the runtime legs `a,b`.
- `src/canonical/canonicalFourCircles.ts` is a separate canonical stand. `src/canonical/legacyMapping.ts` verifies the semantic bridge: `sideA = legacy triangle.b` and `sideB = legacy triangle.a`.
- `calculateCanonicalFourCircles(sideA, sideB)` accepts opposite-side semantics; canonical C=(0,0), A=(0,sideB), B=(sideA,0).
- `src/geometry/transforms.ts` already separates math-to-screen and inverse transforms. `GeometryBoard.tsx` maintains view scale and origin independently of the `App.tsx` geometry state; wheel zoom is cursor-anchored, drag pans, a ResizeObserver tracks viewport size, and AutoFit computes an isotropic scale.
- `CoordinateGrid.tsx` originally chose a fixed coarse step from screen scale, with no manual step input or density bound. AutoFit used fixed scale limits and absolute padding that failed to fit very small/large scenes consistently.
- Existing user state is the pair of runtime legs `(a,b)`; controls, undo/redo, geometric drags and export are connected in `App.tsx` and `BottomToolbar.tsx`.

## TPE public contract reviewed

Reviewed TPE v1.1.0 sources and public docs: `docs/api/TGP_FORMAT.md`, `docs/api/TPE_API.md`, `docs/architecture/CANONICAL_GEOMETRY_ADAPTER.md`, `docs/architecture/ADAPTIVE_COORDINATE_SYSTEM.md`, `docs/mathematics/TRIANGLE_RECONSTRUCTION_MODEL.md`, `src/tgp/types.ts`, `src/tgp/digest.ts`, `src/tgp/validation.ts`, and `src/tpe/passport.ts`.

- TGP 1.0 is a standalone object with `metadata`, `identification`, `geometry`, `incircle`, `invariants`, `provenance`, and `validation`. DISCRETE sides and metrics are decimal integer strings/rationals; CONTINUOUS uses finite float64 and an explicit tolerance.
- TPE 1.1.0 wraps a TGP 1.0 passport, adding reconstruction, `CANONICAL_OPPOSITE_SIDE_V1` geometry, provenance, verification and its own full deterministic digest.
- These versions and digests are distinct. Import validates the embedded TGP digest and extended TPE digest independently.
- Status is found in validation/verification reports; it is not an assumed top-level `status` property. Only a valid, unique, mathematically consistent passport is applicable.

## Compatibility mapping and boundary

TPE A→Canon `sideA`→legacy runtime `b`; TPE B→Canon `sideB`→legacy runtime `a`; C→`sideC`. A 3–4–5 TPE passport therefore applies as runtime `(a=4,b=3)`. The integration imports JSON without a TPE runtime dependency, validates it, preserves the original document in the panel, then maps it into the existing Canon calculation model. Canon math, formula passports and experiments are not replaced.

## Baseline status (before implementation)

Frozen lockfile install succeeded with Bun 1.4.5. `bun run lint` and `bun run build` passed. The first sandboxed test invocation hit `EPERM` opening tsx's `/tmp/tsx-1000/*.pipe`; the same unmodified test suite passed when rerun outside the sandbox. Build emitted the existing Vite native config loader and large-chunk advisories.

## Risks tracked

- Converting huge exact integer strings to JavaScript numbers can lose exactness; the importer currently requires safe integers for exact strings before making a runtime model and retains source exact values for inspection.
- The legacy state names are counterintuitive relative to opposite-side notation; mapping tests prevent a swapped-leg regression.
- Canon's TPE passport does not carry every research output (e.g. all exterior circles/squares); comparisons must state which values derive from shared side data and which are not serialized by TPE.
- No Git metadata exists in the provided ZIP. Changes are now present in the requested local folder; no Git history or push was made.

## Atlas design reference

Atlas was used as a reasoning reference, not as a runtime dependency. Its separation of canonical knowledge from implementations, visible external provenance, and preservation of failed/invalid research outcomes informed the integration boundary: the source passport remains inspectable, Canon recomputation is identified separately, and rejected data does not mutate the current scene.

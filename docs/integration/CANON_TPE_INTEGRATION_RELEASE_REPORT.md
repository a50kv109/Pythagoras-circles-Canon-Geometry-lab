# Canon–TPE/TGP Integration Release Report

## Baseline and scope

- Existing GitHub repository: `a50kv109/Pythagoras-circles-Canon-Geometry-lab`.
- Default branch: `main`; starting commit: `acc55659f81b947448e89c2132fc0a0167970fb4`.
- Working integration branch: `integration/tpe-tgp-passport-0.1`, created from the starting commit. `origin/main` still pointed to the starting commit during integration; main was updated only by the normal merge of PR #1.
- Supplied ZIP tree has no `.git`; it was treated as a source snapshot. Remote-only tracked files were preserved. Transfer review did not identify deleted files.
- Detailed baseline file counts, diff inventory, source paths and frozen-hash findings: [`CANON_TPE_BASELINE_REPORT.md`](CANON_TPE_BASELINE_REPORT.md).
- Frozen integrity: `src/canonical/**`, `src/math/**`, canonical formula passports F01–F19, mathematical experiments, TGP 1.0/TPE M1–M5 contracts and implementations, and `bun.lock` are protected. Hash comparison against the extracted snapshot passed for `src/canonical/**`, `src/math/**`, experiments and lockfile; formula passport tree unchanged.

## Changed files

The merged PR diff has 44 files: 7 modified (README and changelog, package scripts, app integration, coordinate grid and geometry board) and 37 added (importer/digest/mapper and UI panel, 13 actual TPE fixtures plus the synthetic tamper fixture, tests and report generator, baseline/contract/runtime/release reports, agent guide, schema and runnable example, and the scoped Actions workflow). No files were removed. The full name/status list is in [PR #1](https://github.com/a50kv109/Pythagoras-circles-Canon-Geometry-lab/pull/1).

## Verification

- Dependencies: `bun install --frozen-lockfile` PASS.
- Lint, tests, build and runnable example: PASS. Expanded comparison: 13 actual TPE fixtures × 18 common metrics = 234/234 PASS at the unchanged tolerance.
- Structural JSON Schema: 2 valid fixtures accepted and 2 invalid fixtures rejected by AJV CLI 5. It is not an integrity or mathematical validator.
- Passport validation independently checks supported version/status, TGP digest, TPE wrapper digest, and mathematical invariants. Exact and approximate domains remain identified separately. No digest check is described as proof of mathematical correctness.
- Browser import/apply and Pan combined with zoom, grid and viewport resize: PASS. The actual passport and digest remain unchanged, and the console is clean.
- GitHub Actions: PR-triggered run #3 (run ID `46732165339`) on integration head `e69c4ca5b934077f2c8b6cca75d18b792a484987` completed with conclusion `success`. Push-triggered run #2 (run ID `46732047181`) on the same commit also completed successfully, including frozen install, lint, tests, build, cross-engine comparison and example.
- A preliminary workflow bootstrap run (run ID `46731977182`) failed before the integration project scripts were available; it was superseded by the two successful runs above. No separate Actions run was reported for the final GitHub merge commit; CI status is attributed to the checked PR head.

## Cross-engine policy

Comparison covers all passport metrics shared with Canon's canonical triangle calculator: sides, angles, inradius, area, perimeter, semiperimeter, incenter, tangency points and incircle area (18 values per fixture). Tolerance remains `1e-9 × max(1, |TPE|, |Canon|)`. Each row reports absolute and relative residual and allowed absolute residual. Canon-only exterior-square/Four-Circle/Thales values are not comparable through these passports and are excluded. The synthetic C=6 tamper remains a negative importer test, never a comparison fixture.

## JSON Schema status

`schemas/tpe-canon-passport-1.0.schema.json` validates a versioned structural envelope for standalone TGP 1.0.0 and TPE 1.1.0/TGP 1.0.0. It does not verify cryptographic digests, status truth, number-safe conversion, or mathematical invariants. The application importer remains authoritative for those checks. AJV CLI 5 accepted the valid TPE and TGP fixtures and rejected unsupported-version and missing-required-field variants.

## Agent interoperability

The source interface is discoverable at `src/integrations/tpe/index.ts`; `bun run example:tpe` loads a real fixture, verifies it, maps sides and calculates Canon results. See [`TPE_CANON_AGENT_GUIDE.md`](TPE_CANON_AGENT_GUIDE.md). Current limitation: no package entry point/public npm package exists, so external agents need a repository checkout plus Bun/TypeScript runner. Publishing a package is outside this task.

## Publication and verdict

- Pull request [#1](https://github.com/a50kv109/Pythagoras-circles-Canon-Geometry-lab/pull/1) was merged normally into the existing `main` branch.
- Integration head: `e69c4ca5b934077f2c8b6cca75d18b792a484987`.
- GitHub `main` merge commit: `d6a8dba0513a7200534fa29dc315eca27154a612`; its tree SHA `c4172c5e934ce3936a291a3994eabf81117cf66a` matches the local integration-head tree exactly.
- Existing history is preserved as the merge commit's first parent. No force push, new repository or deleted files.

**Verdict: READY.** Runtime verification, local CI checks, successful GitHub Actions on the PR head, merge status, and exact remote/local tree match are evidenced above.
# Canon–TPE Baseline and Tree Comparison

## Source and GitHub baseline

- Requested local source: `/home/andrii/Общедоступные/Pythagoras-circles-Canon-Geometry-lab/Pythagoras-circles-Canon-Geometry-lab-main` (ZIP extraction; `.git` absent).
- Compared snapshot: previous verified integration archive `Canon_TPE_Integration_2026-12-01.zip`, extracted into a disposable working copy. Archive contains 230 project files; generated `node_modules`, `dist`, logs and caches are excluded.
- Clean GitHub clone: `/home/andrii/Documents/Codex/2026-12-01/https-github-com-a50kv109-triangle-passport/work/canon-github-clone`.
- Remote URL: `https://github.com/a50kv109/Pythagoras-circles-Canon-Geometry-lab.git`.
- Default branch: `main`; starting commit: `acc55659f81b947448e89c2132fc0a0167970fb4` (`test: update Pythagorean triple labels for consistency`).
- Main was unprotected at baseline. No GitHub Actions workflows/runs existed at baseline.
- Git baseline had 208 project files; source snapshot had 230. Hash comparison: 201 identical, 7 changed locally, 22 present only in source snapshot, 0 remote-only files. Exact changed set: `CHANGELOG.md`, `README.md`, `README_RU.md`, `package.json`, `src/App.tsx`, `src/components/geometry/CoordinateGrid.tsx`, `src/components/geometry/GeometryBoard.tsx`. Source-only set comprised adaptive-coordinate documentation, five TPE integration reports/contracts, TPE UI adapter, importer/digest/mapping modules, fixtures, and tests.

## Integration files found in the source snapshot

- `src/integrations/tpe/{types.ts,passportImporter.ts,digestVerifier.ts,canonicalMapper.ts,index.ts}`
- `src/components/panels/TpePassportPanel.tsx`
- `docs/integration/TPE_CANON_*` reports/contract and `docs/architecture/ADAPTIVE_COORDINATE_SYSTEM.md`
- TGP/TPE fixtures, integration and adaptive-coordinate tests, and `src/tests/generateTpeCanonComparison.ts`.

## Frozen-work baseline integrity

Direct SHA-256 tree comparison against the supplied source snapshot found no differences in `src/canonical/**`, `src/math/**`, mathematical experiments, canonical semantic formula passports F01–F19, or `bun.lock`. No repository-level frozen-integrity manifest was present in either snapshot or GitHub baseline; this report therefore records direct file-hash comparison, not a manifest verification. No frozen files were edited during finalization.

## Transfer and generated-file policy

Remote-only files: none. No source-snapshot-only deletions were transferred. `node_modules`, `dist`, browser downloads, logs, temporary scripts and caches are excluded from commits. Final branch changes are reviewed in the Git diff before commit.

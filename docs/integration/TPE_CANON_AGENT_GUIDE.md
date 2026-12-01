# TPE Passport Agent Guide

This guide describes the repository's supported source interface for a repository-aware automation. Canon does not call TPE internals: TPE creates the portable passport, and Canon's adapter independently validates and maps its data.

## Obtain a passport

Use the TPE 1.1.0 public API `createTrianglePassport` with a complete or supported partial triangle input, then serialize the returned `tpePassport` as JSON. A verified example input is `{ mode: 'PARTIAL', A: 3, B: 4 }`; the expected sides are A=3, B=4, C=5. Keep the producer's JSON unchanged so both digests remain verifiable.

The producer export is available from TPE's public source module as `import { createTrianglePassport } from './src/tpe/api.ts'`; do not import TPE calculation internals directly.

## Import and calculate in Canon

From the repository root, run:

```sh
bun run example:tpe
```

The example loads the checked-in actual TPE fixture using the public Canon adapter exports from `src/integrations/tpe/index.ts`, calls `importTrianglePassport`, applies `mapPassportToCanon`, and calculates Canon's independent four-circle model. It prints digest and math results before the inradius and area.

For another local file, the same public functions accept either parsed JSON or a JSON string:

```ts
const result = await importTrianglePassport(jsonText);
if (!result.triangle || result.diagnostics.status !== 'UNIQUE') {
  throw new Error(result.diagnostics.errors.join('; '));
}
const mapped = mapPassportToCanon(result.triangle);
```

## Interpret checks and side conventions

Require `supported`, `status === 'UNIQUE'`, `digestValid === true`, and `mathematicalValid === true`. `tgpDigestValid` checks the embedded TGP payload; `tpeDigestValid` checks the TPE wrapper. They are separate from each other and from the independent math checks.

TPE canonical opposite-side `A` maps to Canon `sideA`, and `B` maps to `sideB`. The legacy runtime geometry aliases them as vertical `a = B` and horizontal `b = A`. Use `mapPassportToCanon`; don't infer this from screen coordinates.

## Errors and safe application

Malformed JSON, unsupported versions, non-unique status, digest mismatch, unsafe exact integer conversion, and failed mathematical invariants must not be applied. The UI retains the last verified passport after a rejected import and offers reapply and restore-manual actions. Treat view zoom, pan, grid and viewport state as presentation only; none is part of the passport.

The repository has no published npm entry point and no standalone public API package. Agents currently need a repository checkout and Bun/TypeScript runner to import this source-level interface. The example is runnable in this repository, not from an installed package.

For editor-side structural inspection, see [`schemas/tpe-canon-passport-1.0.schema.json`](../../schemas/tpe-canon-passport-1.0.schema.json). It is not a substitute for the runtime checks above.

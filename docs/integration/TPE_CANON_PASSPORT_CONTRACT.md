# TPE Passport Import Contract

Canon accepts only explicitly supported TGP `tgp.triangle-geometry-passport@1.0.0` and TPE `1.1.0` wrapping TGP 1.0. Unknown versions and malformed documents are retained for inspection but cannot be applied.

The importer checks required sections, format/version, domain/exactness, positive finite sides, Pythagorean relation, inradius, area, perimeter, semiperimeter, and `S=pr`. TGP content digest and TPE wrapper digest are separate checks. A digest match is not a mathematical proof. Exact source strings remain attached as provenance; exact integer strings outside JavaScript's safe integer range are rejected for numeric runtime mapping.

TPE validation status is read from `verification.isValid`; TGP status from `validation.isValid`. Only a valid passport passing independent checks returns an applicable `UNIQUE` result. Other statuses/results remain non-applicable.

Mapping: `TPE A → Canon sideA → legacy runtime b`; `TPE B → Canon sideB → legacy runtime a`; `C → sideC`. Canon's runtime uses vertical `a` and horizontal `b`, so imported runtime legs are `a=B`, `b=A`.

The panel keeps the original JSON visible, shows ID, version, domain, exactness, sides, inradius, area and perimeter, and requires an explicit Apply action. The prior manual pair can be restored. Later manual edits mark geometry as modified.

The versioned structural envelope is described in [`schemas/tpe-canon-passport-1.0.schema.json`](../../schemas/tpe-canon-passport-1.0.schema.json). JSON Schema validates object shape and version constants only. It cannot establish digest validity, that a producer's `isValid` claim is true, safe numeric conversion for exact values, or geometric correctness. Those remain runtime importer checks; a schema pass is never sufficient to apply a passport.

Rejection rules: invalid JSON/root, unsupported TGP/TPE version, missing required TGP sections, unknown domain/exactness mismatch, non-positive/non-finite or unsafe exact side values, non-unique producer status, digest mismatch, or failed independent invariants all produce a non-applicable result. A failed import does not overwrite the currently applied geometry or the prior inspectable passport.

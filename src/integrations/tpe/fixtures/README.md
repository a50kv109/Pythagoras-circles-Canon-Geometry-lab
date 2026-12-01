# TPE Import Fixtures

- `3-4-5.tpe-1.1.json`, `6-8-10.tpe-1.1.json`, `1-100.tpe-1.1.json`, and `100-1.tpe-1.1.json` were emitted by TPE v1.1.0 `createTrianglePassport` from its source/API (the first matches the runtime-verified TPE evidence file).
- `3-4-5.tgp-1.0.json` is the embedded TGP 1.0 object from the actual 3–4–5 TPE passport.
- `3-4-5-tampered-C6.json` is a deliberate negative test derived from the TPE fixture by changing the TPE reconstruction/canonical hypotenuse to 6 while retaining source digests.

- `5-12-13`, `8-15-17`, `7-24-25`, `isosceles-1-1-sqrt2`, `small-3e-6-4e-6`, `large-3e6-4e6`, `large-continuous-3000000.25-4000000`, and both `asymmetric-*` fixtures were generated with the TPE 1.1.0 public `createTrianglePassport({ mode: 'PARTIAL', A, B })` API. Exact discrete and approximate continuous domains are identified by each passport. The comparison generator discovers all valid `*.tpe-1.1.json` fixtures automatically.

The tampered fixture is synthetic test data and is not presented as TPE-generated valid output.

import type { ImportedTriangle, PassportImportResult, PassportDiagnostics, TriangleStatus } from './types.ts';
import { verifyTgpDigest, verifyTpeDigest } from './digestVerifier.ts';

type Obj = Record<string, any>;
const isObj = (v: unknown): v is Obj => typeof v === 'object' && v !== null && !Array.isArray(v);
const number = (v: unknown): number | undefined => {
  if (typeof v === 'number' && Number.isFinite(v)) return v;
  if (typeof v === 'string' && /^-?(0|[1-9]\d*)$/.test(v)) {
    const n = Number(v);
    if (Number.isSafeInteger(n)) return n;
  }
  return undefined;
};
const close = (left: number, right: number, tolerance: number) => Math.abs(left - right) <= tolerance * Math.max(1, Math.abs(left), Math.abs(right));

export async function importTrianglePassport(raw: string | unknown): Promise<PassportImportResult> {
  let original: unknown;
  const errors: string[] = [];
  try { original = typeof raw === 'string' ? JSON.parse(raw) : raw; }
  catch (error) {
    return { original: raw, diagnostics: { format: null, status: 'INVALID_INPUT', supported: false, digestValid: null, mathematicalValid: false, errors: [`Invalid JSON: ${error instanceof Error ? error.message : String(error)}`], warnings: [] } };
  }
  if (!isObj(original)) return { original, diagnostics: { format: null, status: 'INVALID_INPUT', supported: false, digestValid: null, mathematicalValid: false, errors: ['Passport JSON root must be an object.'], warnings: [] } };

  const extended = original.tpeVersion !== undefined || original.tgpPassport !== undefined;
  const format = extended ? 'TPE_1_1' : 'TGP_1_0';
  const supported = extended
    ? original.tpeVersion === '1.1.0' && original.tgpVersion === '1.0.0'
    : original.metadata?.schema === 'tgp.triangle-geometry-passport' && original.metadata?.specVersion === '1.0.0';
  const diagnostics: PassportDiagnostics = { format: supported ? format : null, status: 'UNKNOWN', supported, digestValid: null, tgpDigestValid: null, tpeDigestValid: extended ? null : undefined, mathematicalValid: false, errors, warnings: [] };
  if (!supported) {
    diagnostics.errors.push(`Unsupported passport or version (TGP schema 1.0.0; TPE 1.1.0 with TGP 1.0.0 required).`);
    return { original, diagnostics };
  }

  const tgp: Obj = extended ? original.tgpPassport : original;
  if (!isObj(tgp?.metadata) || !isObj(tgp?.identification) || !isObj(tgp?.geometry) || !isObj(tgp?.incircle) || !isObj(tgp?.provenance)) {
    diagnostics.supported = false;
    diagnostics.errors.push('Passport is missing one or more required TGP sections.');
    return { original, diagnostics };
  }
  if (tgp.metadata.schema !== 'tgp.triangle-geometry-passport' || tgp.metadata.specVersion !== '1.0.0') {
    diagnostics.supported = false;
    diagnostics.format = null;
    diagnostics.errors.push('Embedded TGP schema/version is not supported.');
    return { original, diagnostics };
  }
  const domain = tgp.identification.domain;
  const exact = domain === 'DISCRETE';
  if ((exact && tgp.metadata.exactness !== 'EXACT_INTEGER_STRING') || (!exact && domain === 'CONTINUOUS' && tgp.metadata.exactness !== 'APPROXIMATE_FLOAT64')) errors.push('Domain and exactness declaration do not match.');
  const g = tgp.geometry;
  const a = number(g.a); const b = number(g.b); const c = number(g.c);
  if (domain !== 'DISCRETE' && domain !== 'CONTINUOUS') diagnostics.errors.push('Unknown TGP mathematical domain.');
  if (a === undefined || b === undefined || c === undefined || a <= 0 || b <= 0 || c <= 0) diagnostics.errors.push('A, B and C must be positive finite sides.');

  const reconstruction = extended ? original.reconstruction : null;
  const canon = extended ? original.canonicalGeometry : null;
  const A = number(reconstruction?.A) ?? a ?? Number.NaN;
  const B = number(reconstruction?.B) ?? b ?? Number.NaN;
  const C = number(reconstruction?.C) ?? c ?? Number.NaN;
  const inc = tgp.incircle;
  const r = number(extended ? reconstruction?.r : inc.r);
  const S = number(extended ? reconstruction?.S : g.areaS);
  const P = number(extended ? reconstruction?.P : g.perimeter);
  const p = number(extended ? reconstruction?.p : g.semiPerimeter);
  const relTol = exact ? 0 : Math.max(number(tgp.tolerance?.absTol) ?? 1e-9, number(tgp.tolerance?.relTol) ?? 1e-9);
  const tol = exact ? 0 : Math.max(relTol, 1e-9);
  const checks: boolean[] = [];
  if (a !== undefined && b !== undefined && c !== undefined && A > 0 && B > 0 && C > 0) {
    checks.push(exact ? BigInt(g.a) ** 2n + BigInt(g.b) ** 2n === BigInt(g.c) ** 2n : close(a * a + b * b, c * c, tol));
    if (extended) checks.push(close(A, a, tol) && close(B, b, tol) && close(C, c, tol));
    const expectedR = (A * B) / (A + B + C);
    if (r !== undefined) checks.push(close(r, expectedR, tol) && close(r, (A + B - C) / 2, tol)); else checks.push(false);
    if (S !== undefined) checks.push(close(S, A * B / 2, tol)); else checks.push(false);
    if (P !== undefined) checks.push(close(P, A + B + C, tol)); else checks.push(false);
    if (p !== undefined) checks.push(close(p, (A + B + C) / 2, tol)); else checks.push(false);
    if (r !== undefined && S !== undefined && p !== undefined) checks.push(close(S, p * r, tol));
    if (canon && canon.notationStandard !== 'CANONICAL_OPPOSITE_SIDE_V1') checks.push(false);
  }
  diagnostics.mathematicalValid = errors.length === 0 && checks.length >= 6 && checks.every(Boolean);
  if (!diagnostics.mathematicalValid) diagnostics.errors.push('Independent mathematical validation failed (side, inradius, area, perimeter, semiperimeter or area partition invariant).');

  diagnostics.tgpDigestValid = await verifyTgpDigest(tgp);
  diagnostics.tpeDigestValid = extended ? await verifyTpeDigest(original) : undefined;
  diagnostics.digestValid = diagnostics.tgpDigestValid && (diagnostics.tpeDigestValid ?? true);
  if (!diagnostics.digestValid) diagnostics.errors.push('Deterministic passport digest validation failed.');

  const valid = extended ? original.verification?.isValid : tgp.validation?.isValid;
  if (valid !== true) diagnostics.errors.push('Passport validation status is not VALID.');
  diagnostics.status = valid !== true ? (original.solverResult?.status ?? 'INVALID_INPUT') : diagnostics.mathematicalValid && diagnostics.digestValid ? 'UNIQUE' : 'INVALID_INPUT';
  if (valid !== true) diagnostics.errors.push(...(original.verification?.errors ?? tgp.validation?.errors ?? []));
  if (diagnostics.status !== 'UNIQUE') diagnostics.warnings.push('Only a uniquely verified triangle can be applied to Canon geometry.');
  if (A <= B) diagnostics.warnings.push('Passport side ordering was preserved; Canon runtime aliases are mapped explicitly (vertical a=B, horizontal b=A).');

  let triangle: ImportedTriangle | undefined;
  if (diagnostics.status === 'UNIQUE') triangle = {
    source: extended ? 'TPE 1.1' : 'TGP 1.0', id: extended ? String(original.identification.tgpId) : String(tgp.identification.tgpId),
    domain, exactness: tgp.metadata.exactness, A, B, C, r, S, P, p,
    exactValues: isObj(reconstruction?.exactValues) ? reconstruction.exactValues : undefined,
    runtimeA: B, runtimeB: A,
  };
  return { original, triangle, diagnostics };
}

export function classifyPassportStatus(value: unknown): TriangleStatus {
  return typeof value === 'string' && ['UNIQUE','MULTIPLE','INSUFFICIENT_DATA','NO_SOLUTION','INVALID_INPUT'].includes(value) ? value as TriangleStatus : 'UNKNOWN';
}

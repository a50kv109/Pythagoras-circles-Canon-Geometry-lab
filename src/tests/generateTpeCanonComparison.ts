import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { calculateCanonicalFourCircles } from '../canonical/canonicalFourCircles.ts';
import { importTrianglePassport } from '../integrations/tpe/passportImporter.ts';

const fixtureDir = new URL('../integrations/tpe/fixtures/', import.meta.url);
const names = readdirSync(fixtureDir)
  .filter((name) => name.endsWith('.tpe-1.1.json') && !name.includes('tampered'))
  .map((name) => name.replace('.tpe-1.1.json', ''))
  .sort();
const tolerance = 1e-9;
const output: any[] = [];
for (const name of names) {
  const raw = JSON.parse(readFileSync(new URL(`${name}.tpe-1.1.json`, fixtureDir), 'utf8'));
  const imported = await importTrianglePassport(raw);
  if (!imported.triangle) throw new Error(`${name}: passport did not validate: ${imported.diagnostics.errors.join('; ')}`);
  const tpe = raw.canonicalGeometry;
  const canon = calculateCanonicalFourCircles(imported.triangle.A, imported.triangle.B);
  const metrics: Record<string, { tpe: number; canon: number }> = {
    A: { tpe: tpe.A, canon: canon.triangle.sideA }, B: { tpe: tpe.B, canon: canon.triangle.sideB }, C: { tpe: tpe.C, canon: canon.triangle.sideC },
    alphaDeg: { tpe: tpe.alphaDeg, canon: canon.triangle.angleAlphaDeg }, betaDeg: { tpe: tpe.betaDeg, canon: canon.triangle.angleBetaDeg },
    inradius: { tpe: tpe.incircle.r, canon: canon.incircleKi.radius }, area: { tpe: tpe.area, canon: canon.triangle.triangleArea },
    perimeter: { tpe: tpe.perimeter, canon: canon.triangle.perimeter }, semiperimeter: { tpe: tpe.semiperimeter, canon: canon.triangle.semiperimeter },
    incenterX: { tpe: tpe.incircle.center.x, canon: canon.incircleKi.center.x }, incenterY: { tpe: tpe.incircle.center.y, canon: canon.incircleKi.center.y },
    tangencyTaX: { tpe: tpe.incircle.touchPoints.Ta.x, canon: canon.incircleKi.tangencySideA.x }, tangencyTaY: { tpe: tpe.incircle.touchPoints.Ta.y, canon: canon.incircleKi.tangencySideA.y },
    tangencyTbX: { tpe: tpe.incircle.touchPoints.Tb.x, canon: canon.incircleKi.tangencySideB.x }, tangencyTbY: { tpe: tpe.incircle.touchPoints.Tb.y, canon: canon.incircleKi.tangencySideB.y },
    tangencyTcX: { tpe: tpe.incircle.touchPoints.Tc.x, canon: canon.incircleKi.tangencySideC.x }, tangencyTcY: { tpe: tpe.incircle.touchPoints.Tc.y, canon: canon.incircleKi.tangencySideC.y },
    incircleArea: { tpe: tpe.incircle.area, canon: canon.incircleKi.area },
  };
  const checks = Object.entries(metrics).map(([metric, values]) => {
    const absoluteResidual = Math.abs(values.tpe - values.canon);
    const relativeResidual = absoluteResidual / Math.max(Math.abs(values.tpe), Math.abs(values.canon), Number.MIN_VALUE);
    const allowed = tolerance * Math.max(1, Math.abs(values.tpe), Math.abs(values.canon));
    return { metric, ...values, absoluteResidual, relativeResidual, tolerance, allowedAbsoluteResidual: allowed, result: absoluteResidual <= allowed ? 'PASS' : 'FAIL' };
  });
  output.push({ sample: name, format: 'TPE 1.1.0 / embedded TGP 1.0', domain: imported.triangle.domain, mapping: { sideA: imported.triangle.A, sideB: imported.triangle.B, runtimeA: imported.triangle.runtimeA, runtimeB: imported.triangle.runtimeB }, checks, overall: checks.every((x) => x.result === 'PASS') ? 'PASS' : 'FAIL' });
}
writeFileSync(new URL('../../docs/integration/TPE_CANON_CONSISTENCY_REPORT.json', import.meta.url), JSON.stringify({ tolerance, samples: output, unsupportedByTPEPassport: ['Canon exterior-square areas', 'Canon four-circle and Thales-circle model outputs'] }, null, 2) + '\n');
const lines = ['# TPE–Canon Cross-Engine Consistency', '', 'TPE 1.1.0 passports were generated with the TPE API and independently imported by Canon. Canon values below come from `calculateCanonicalFourCircles` after the explicit opposite-side mapping. Absolute tolerance is `1e-9 × max(1, |TPE|, |Canon|)`; relative residual is reported separately. The exact 3–4–5 and 6–8–10 fixtures are integer-string TGP passports; 1–100 and 100–1 use TPE continuous float64 passports.', '', 'All required shared passport/canonical values must pass; this report compares sides, acute angles, inradius, area, perimeter, semiperimeter, incenter, side touch points and incircle area. TPE passport schema does not serialize Canon exterior square/four-circle/Thales outputs, so those are NOT COMPARABLE from passport data and are not claimed as TPE cross-engine matches.', ''];
for (const sample of output) {
  lines.push(`## ${sample.sample}: ${sample.overall}`, '', '| Quantity | TPE | Canon | Absolute residual | Relative residual | Tolerance | Result |', '|---|---:|---:|---:|---:|---:|---|');
  for (const row of sample.checks) lines.push(`| ${row.metric} | ${row.tpe} | ${row.canon} | ${row.absoluteResidual.toExponential(3)} | ${row.relativeResidual.toExponential(3)} | ${row.tolerance} × max(1, magnitudes) | ${row.result} |`);
  lines.push('');
}
writeFileSync(new URL('../../docs/integration/TPE_CANON_CONSISTENCY_REPORT.md', import.meta.url), lines.join('\n'));
console.log('Wrote machine-readable and human-readable cross-engine reports.');

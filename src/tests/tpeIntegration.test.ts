import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { importTrianglePassport, mapPassportToCanon } from '../integrations/tpe/index.ts';
import { calculateFourCircles } from '../math/FourCirclesModel.ts';
import { calculateIncenterPartition } from '../math/IncenterPartition.ts';
import { computeFourCirclesSpectralAnalysis } from '../math/FourCirclesSpectralAnalysis.ts';

const fixture = (name: string) => JSON.parse(readFileSync(new URL(`../integrations/tpe/fixtures/${name}`, import.meta.url), 'utf8'));

async function main() {
  for (const [file, a, b, c, r, area, perimeter] of [
    ['3-4-5.tpe-1.1.json', 3, 4, 5, 1, 6, 12],
    ['6-8-10.tpe-1.1.json', 6, 8, 10, 2, 24, 24],
    ['1-100.tpe-1.1.json', 1, 100, Math.sqrt(10001), (101 - Math.sqrt(10001)) / 2, 50, 101 + Math.sqrt(10001)],
    ['100-1.tpe-1.1.json', 100, 1, Math.sqrt(10001), (101 - Math.sqrt(10001)) / 2, 50, 101 + Math.sqrt(10001)],
  ] as const) {
    const result = await importTrianglePassport(fixture(file));
    assert.equal(result.diagnostics.status, 'UNIQUE');
    assert.equal(result.diagnostics.digestValid, true);
    assert.equal(result.diagnostics.mathematicalValid, true);
    const tolerance = 1e-9;
    assert.ok(Math.abs(result.triangle!.A - a) <= tolerance * Math.max(1, a));
    assert.ok(Math.abs(result.triangle!.B - b) <= tolerance * Math.max(1, b));
    assert.ok(Math.abs(result.triangle!.C - c) <= tolerance * Math.max(1, c));
    assert.ok(Math.abs(result.triangle!.r! - r) <= tolerance * Math.max(1, r));
    assert.ok(Math.abs(result.triangle!.S! - area) <= tolerance * Math.max(1, area));
    assert.ok(Math.abs(result.triangle!.P! - perimeter) <= tolerance * Math.max(1, perimeter));
    assert.deepEqual([result.triangle?.runtimeA, result.triangle?.runtimeB], [b, a]);
    const mapped = mapPassportToCanon(result.triangle!);
    assert.equal(mapped.canonical.triangle.sideA, a);
    assert.equal(mapped.canonical.triangle.sideB, b);
    assert.equal(mapped.runtime.a, b);
    assert.equal(mapped.runtime.b, a);
    const runtime = calculateFourCircles(mapped.runtime.a, mapped.runtime.b);
    assert.ok(Math.abs(runtime.triangle.c - c) <= tolerance * Math.max(1, c));
    assert.ok(Math.abs(runtime.incircle.radius - r) <= tolerance * Math.max(1, r));
    assert.ok(Math.abs(calculateIncenterPartition(runtime).areaSum - area) <= tolerance * Math.max(1, area));
    assert.ok(Number.isFinite(computeFourCirclesSpectralAnalysis(runtime).totalArea));
    assert.ok(Math.abs(runtime.circumcircle.radius - c / 2) <= tolerance * Math.max(1, c));
  }

  const portable = await importTrianglePassport(fixture('3-4-5.tgp-1.0.json'));
  assert.equal(portable.diagnostics.format, 'TGP_1_0');
  assert.equal(portable.diagnostics.status, 'UNIQUE');
  assert.equal(portable.diagnostics.digestValid, true);
  assert.deepEqual([portable.triangle?.A, portable.triangle?.B, portable.triangle?.C], [3, 4, 5]);

  const source = fixture('3-4-5.tpe-1.1.json');
  const tampered = structuredClone(source);
  tampered.reconstruction.C = 6;
  tampered.canonicalGeometry.C = 6;
  const bad = await importTrianglePassport(tampered);
  assert.equal(bad.diagnostics.digestValid, false);
  assert.equal(bad.diagnostics.tgpDigestValid, true);
  assert.equal(bad.diagnostics.tpeDigestValid, false);
  assert.equal(bad.diagnostics.mathematicalValid, false);
  assert.equal(bad.triangle, undefined);

  const unsupported = structuredClone(source);
  unsupported.tpeVersion = '9.0.0';
  assert.equal((await importTrianglePassport(unsupported)).diagnostics.supported, false);
  assert.equal((await importTrianglePassport('{')).diagnostics.status, 'INVALID_INPUT');
  const nonUnique = { ...source, verification: { ...source.verification, isValid: false, errors: ['synthetic non-unique test state'] } };
  const rejected = await importTrianglePassport(nonUnique);
  assert.equal(rejected.triangle, undefined);
  assert.equal(rejected.diagnostics.status, 'INVALID_INPUT');
  const unsafeExactInteger = structuredClone(source);
  unsafeExactInteger.tgpPassport.geometry.a = '9007199254740992';
  const unsafe = await importTrianglePassport(unsafeExactInteger);
  assert.equal(unsafe.triangle, undefined);
  assert.equal(unsafe.diagnostics.mathematicalValid, false);
  assert.equal(unsafe.diagnostics.status, 'INVALID_INPUT');
  console.log('TPE passport integration fixtures and rejection checks passed.');
}

void main();

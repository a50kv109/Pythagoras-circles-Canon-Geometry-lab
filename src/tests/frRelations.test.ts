/**
 * @license
 * SPDX-License-Identifier: MIT
 */

/**
 * Isolated F/R Relation Verification Suite (`R01`–`R14`)
 *
 * Strictly read-only with respect to the math kernel (`src/math/*`, `src/canonical/*`)
 * and existing tests. Independently verifies:
 *   - Multi-configuration geometry checks (isosceles, balanced triples, extreme imbalance,
 *     small/large t, multiple scales lambda, boundary/invalid inputs)
 *   - R01, R02, R03a, R03b, R04, R05, R06, R07, R08, R09, R10, R11, R12, R13, R14
 *   - R13 asymptotic theorem verification: Area(Ki)/Area(Kc) = t^2 - t^3 + O(t^4) ~ t^2 (NOT 4t^2)
 *   - Homogeneity scaling laws (deg 1, deg 2, deg 0) and numerical conditioning limits
 */

import assert from 'node:assert/strict';
import {
  calculateCanonicalFourCircles,
  evaluateCanonicalSpectralByShapeRatio,
  validateCanonicalFourCirclesInvariants,
  verifyLegacyToCanonicalMapping,
} from '../canonical/index.ts';
import { calculateFourCircles } from '../math/FourCirclesModel.ts';
import {
  evaluateParametricFourCircles,
  legsFromRatioAndHypotenuse,
} from '../math/FourCirclesSpectralAnalysis.ts';
import { calculateIncenterPartition } from '../math/IncenterPartition.ts';
import { scaleTriangleGeometry } from '../math/ThalesCircumcircle.ts';
import { calculateSixCircleRelationsExplicit } from '../math/SixCircleRelations.ts';
import { computeArcSideAreaFromOppositeSides } from '../math/experiments/arcSideAreaCorrespondence.ts';
import { mapPassportToCanon } from '../integrations/tpe/canonicalMapper.ts';

function absErr(actual: number, expected: number): number {
  return Math.abs(actual - expected);
}

function relErr(actual: number, expected: number): number {
  const denom = Math.max(1e-300, Math.abs(expected));
  return Math.abs(actual - expected) / denom;
}

function assertAbsClose(actual: number, expected: number, label: string, tol = 1e-11): void {
  const err = absErr(actual, expected);
  assert.ok(err <= tol, `${label}: actual=${actual}, expected=${expected}, absErr=${err} > ${tol}`);
}

function assertRelClose(actual: number, expected: number, label: string, tol = 1e-11): void {
  const err = relErr(actual, expected);
  assert.ok(err <= tol, `${label}: actual=${actual}, expected=${expected}, relErr=${err} > ${tol}`);
}

console.log('Running Isolated F/R Relation Verification Suite (R01–R14)...\n');

// ============================================================================
// 1. Multi-configuration Matrix: R01, R02, R03a, R03b, R04, R05, R06
// ============================================================================
interface ConfigCase {
  name: string;
  sideA: number;
  sideB: number;
}

const configurations: ConfigCase[] = [
  { name: 'Isosceles (1,1)', sideA: 1, sideB: 1 },
  { name: 'Isosceles (4,4)', sideA: 4, sideB: 4 },
  { name: 'Classical (4,3,5)', sideA: 4, sideB: 3 },
  { name: 'Classical (3,4,5)', sideA: 3, sideB: 4 },
  { name: 'Classical (5,12,13)', sideA: 5, sideB: 12 },
  { name: 'Classical (7,24,25)', sideA: 7, sideB: 24 },
  { name: 'Acute imbalance (1,100)', sideA: 1, sideB: 100 },
  { name: 'Reverse imbalance (100,1)', sideA: 100, sideB: 1 },
  { name: 'Small t=1e-4 (1,1e4)', sideA: 1, sideB: 1e4 },
  { name: 'Large t=1e4 (1e4,1)', sideA: 1e4, sideB: 1 },
];

for (const cfg of configurations) {
  // Canonical opposite-side engine
  const canon = calculateCanonicalFourCircles(cfg.sideA, cfg.sideB);
  // Runtime legacy engine takes (legOA = sideB, legOB = sideA) in vertex-preserving mode
  const leg = calculateFourCircles(cfg.sideB, cfg.sideA);
  const part = calculateIncenterPartition(leg);

  const a = cfg.sideA;
  const b = cfg.sideB;
  const c = Math.hypot(a, b);
  const r = (a / (a + b + c)) * b;

  // Geometry foundations check
  assertRelClose(canon.triangle.sideC, c, `${cfg.name} sideC`, 1e-13);
  assertAbsClose(canon.triangle.vertexC.x, 0, `${cfg.name} C.x`);
  assertAbsClose(canon.triangle.vertexC.y, 0, `${cfg.name} C.y`);
  assertRelClose(canon.triangle.vertexA.y, b, `${cfg.name} A.y = sideB`, 1e-13);
  assertRelClose(canon.triangle.vertexB.x, a, `${cfg.name} B.x = sideA`, 1e-13);

  // R01: sqrt(Area(Ka)) + sqrt(Area(Kb)) = sqrt(Area(Kc)) + sqrt(Area(Ki))
  const r01Lhs = Math.sqrt(canon.circleKa.area) + Math.sqrt(canon.circleKb.area);
  const r01Rhs = Math.sqrt(canon.circleKc.area) + Math.sqrt(canon.incircleKi.area);
  assertRelClose(r01Lhs, r01Rhs, `${cfg.name} R01`, 1e-11);

  // R02: Area(Ka) + Area(Kb) = Area(Kc) and Area(Ka)+Area(Kb)-Area(Kc)-Area(Ki) = -Area(Ki) < 0
  assertRelClose(canon.areaSumLegs, canon.circleKc.area, `${cfg.name} R02 Ka+Kb=Kc`, 1e-11);
  assert.ok(canon.areaMinusAll < 0, `${cfg.name} R02 strict negative contrast`);
  // Note: for extreme imbalance (1, 1e4), areaKc ~ 7.85e7 while areaKi ~ 0.785, so raw subtraction
  // areaKa + areaKb - areaKc retains ~1e-8 precision relative to areaKc (still << 1e-6 * areaKc,
  // though relative to areaKi itself float64 subtraction loses ~8 digits of mantissa).
  assertAbsClose(
    canon.areaMinusAll,
    -canon.incircleKi.area,
    `${cfg.name} R02 contrast abs`,
    Math.max(1e-11, canon.circleKc.area * 1e-14)
  );

  // R03a: S = p * r (general triangle partition identity)
  const S = 0.5 * a * b;
  const p = (a + b + c) / 2;
  assertRelClose(S, p * r, `${cfg.name} R03a S=pr`, 1e-12);

  // R03b: S_A + S_B + S_C = S = p * r (computational subtriangle consistency)
  assertRelClose(canon.incenterPartition.subtriangleAreaSum, S, `${cfg.name} R03b canon sum`, 1e-12);
  assertRelClose(part.areaSum, part.triangleArea, `${cfg.name} R03b runtime sum`, 1e-12);
  assertRelClose(part.productPR, part.triangleArea, `${cfg.name} R03b runtime pr`, 1e-12);

  // R04: Area(Qc) = Area(Qa) + Area(Qb)
  assertRelClose(canon.squareC.area, canon.squareA.area + canon.squareB.area, `${cfg.name} R04`, 1e-12);

  // R05: Thales Ko metric equality with Kc & center shift |Oo - Oc| = c/2
  assertRelClose(canon.circumcircleKo.area, canon.circleKc.area, `${cfg.name} R05 Ko=Kc area`, 1e-12);
  assertRelClose(canon.circumcircleKo.circumference, canon.circleKc.circumference, `${cfg.name} R05 Co=Cc`, 1e-12);
  assertRelClose(canon.circumcircleKo.centerDistanceToKc, c / 2, `${cfg.name} R05 |Oo-Oc|=c/2`, 1e-12);
  assertRelClose(canon.circumcircleKo.vertexDistances.toA, c / 2, `${cfg.name} R05 |Oo-A|`, 1e-12);
  assertRelClose(canon.circumcircleKo.vertexDistances.toB, c / 2, `${cfg.name} R05 |Oo-B|`, 1e-12);
  assertRelClose(canon.circumcircleKo.vertexDistances.toC, c / 2, `${cfg.name} R05 |Oo-C|`, 1e-12);

  // R06: shapeRatio rho = sideA/sideB = tan(alpha) === runtime t = b_leg/a_leg
  const rho = a / b;
  const tRuntime = leg.triangle.b / leg.triangle.a;
  assertRelClose(canon.triangle.shapeRatio, rho, `${cfg.name} R06 rho`, 1e-14);
  assertRelClose(tRuntime, rho, `${cfg.name} R06 runtime t == canon rho`, 1e-14);
  assertRelClose(Math.tan(canon.triangle.angleAlphaRad), rho, `${cfg.name} R06 tan(alpha) == rho`, Math.max(1e-13, rho * 1e-15));

  // R14: Frame mapping bridge (Legacy <-> Canon)
  const { mapping } = verifyLegacyToCanonicalMapping(leg, 1e-11);
  assert.equal(mapping.overallEquivalencePassed, true, `${cfg.name} R14 legacy->canon failed`);

  // Core invariants pass for all practical configurations
  const coreInvs = validateCanonicalFourCirclesInvariants(canon, 1e-9);
  for (const inv of coreInvs) {
    assert.ok(inv.isValid, `${cfg.name} core inv ${inv.id} failed: delta=${inv.delta}`);
  }
}
console.log('✓ Multi-configuration matrix (10 shapes) passed for R01–R06 & R14.');

// ============================================================================
// 2. Spectral Curves, Reciprocal Duality, & Global Extremum: R07, R08, R09
// ============================================================================
{
  const ratios = [0.001, 0.01, 0.1, 0.25, 0.5, 1.0, 2.0, 4.0, 10.0, 100.0, 1000.0];
  const maxTheoreticalAreaRatio = 3 - 2 * Math.SQRT2;
  const maxTheoreticalRadRatio = Math.SQRT2 - 1;

  for (const t of ratios) {
    const pT = evaluateParametricFourCircles(t);
    const pInv = evaluateParametricFourCircles(1 / t);
    const cT = evaluateCanonicalSpectralByShapeRatio(t);

    // R07: Closed-form spectral curve checks & linear curve collapse
    const expectedKaKc = 1 / (1 + t * t);
    const expectedKbKc = (t * t) / (1 + t * t);
    const expectedKiKc = Math.pow(1 + t - Math.sqrt(1 + t * t), 2) / (1 + t * t);
    assertRelClose(pT.areas.Ka, expectedKaKc, `R07 t=${t} Ka/Kc`, 1e-12);
    assertRelClose(pT.areas.Kb, expectedKbKc, `R07 t=${t} Kb/Kc`, 1e-12);
    assertRelClose(pT.areas.Ki, expectedKiKc, `R07 t=${t} Ki/Kc`, 1e-12);
    assertRelClose(pT.thalesNorm.KoOverKc, 1.0, `R07 t=${t} Ko/Kc=1`, 1e-13);
    assertRelClose(pT.thalesNorm.RoOverC, 0.5, `R07 t=${t} Ro/c=0.5`, 1e-13);

    // Canonical engine uses rho = sideA / sideB with sideB = 1 => Ka/Kc(rho) = Kb_leg/Kc(t=rho)
    assertRelClose(cT.areaRatiosToKc.Ka, expectedKbKc, `R07 canon rho=${t} Ka/Kc`, 1e-12);
    assertRelClose(cT.areaRatiosToKc.Kb, expectedKaKc, `R07 canon rho=${t} Kb/Kc`, 1e-12);
    assertRelClose(cT.areaRatiosToKc.Ki, expectedKiKc, `R07 canon rho=${t} Ki/Kc`, 1e-12);

    // R08: Reciprocal duality t <-> 1/t
    assertRelClose(pT.areas.Ka, pInv.areas.Kb, `R08 t=${t} Ka(t)=Kb(1/t)`, 1e-12);
    assertRelClose(pT.areas.Ki, pInv.areas.Ki, `R08 t=${t} Ki(t)=Ki(1/t)`, 1e-12);

    // R09: Strict global maximum at t = 1
    if (Math.abs(t - 1) < 1e-12) {
      assertRelClose(pT.areas.Ki, maxTheoreticalAreaRatio, `R09 t=1 Ki/Kc = 3 - 2sqrt(2)`, 1e-14);
      assertRelClose(pT.radii.Ki, maxTheoreticalRadRatio, `R09 t=1 Ri/Rc = sqrt(2) - 1`, 1e-14);
    } else {
      assert.ok(pT.areas.Ki < maxTheoreticalAreaRatio, `R09 t=${t} strictly below global max`);
      assert.ok(pT.radii.Ki < maxTheoreticalRadRatio, `R09 t=${t} radius strictly below global max`);
    }
  }

  // Numerical derivative d(Ki/Kc)/dt at t = 1 is zero (central difference)
  const h = 1e-5;
  const fPlus = evaluateParametricFourCircles(1 + h).areas.Ki;
  const fMinus = evaluateParametricFourCircles(1 - h).areas.Ki;
  const derivAt1 = (fPlus - fMinus) / (2 * h);
  assertAbsClose(derivAt1, 0, 'R09/R13 d(Ki/Kc)/dt at t=1 == 0', 1e-10);
}
console.log('✓ Spectral curves, reciprocal duality, and global extremum (R07–R09) passed.');

// ============================================================================
// 3. Scaling Operator R10 & Homogeneity Across Scales lambda in [0.001, 1000]
// ============================================================================
{
  const baseA = 4;
  const baseB = 3;
  const base = scaleTriangleGeometry(baseA, baseB, 1);
  const lambdas = [0.001, 0.1, 1, 10, 1000];

  for (const lam of lambdas) {
    const scaled = scaleTriangleGeometry(baseA, baseB, lam);
    // Degree 1 (lengths)
    assertRelClose(scaled.a, base.a * lam, `R10 lam=${lam} a`, 1e-12);
    assertRelClose(scaled.b, base.b * lam, `R10 lam=${lam} b`, 1e-12);
    assertRelClose(scaled.c, base.c * lam, `R10 lam=${lam} c`, 1e-12);
    assertRelClose(scaled.Ro, base.Ro * lam, `R10 lam=${lam} Ro`, 1e-12);
    assertRelClose(scaled.Lo, base.Lo * lam, `R10 lam=${lam} Lo`, 1e-12);

    // Degree 2 (areas)
    const lam2 = lam * lam;
    assertRelClose(scaled.Ka, base.Ka * lam2, `R10 lam=${lam} Ka`, 1e-12);
    assertRelClose(scaled.Kb, base.Kb * lam2, `R10 lam=${lam} Kb`, 1e-12);
    assertRelClose(scaled.Kc, base.Kc * lam2, `R10 lam=${lam} Kc`, 1e-12);
    assertRelClose(scaled.Ki, base.Ki * lam2, `R10 lam=${lam} Ki`, 1e-12);
    assertRelClose(scaled.Ko, base.Ko * lam2, `R10 lam=${lam} Ko`, 1e-12);
    assertRelClose(scaled.Sc, base.Sc * lam2, `R10 lam=${lam} Sc`, 1e-12);

    // Degree 0 (ratios invariant under lambda)
    assertRelClose(scaled.Ki / scaled.Kc, base.Ki / base.Kc, `R10 lam=${lam} Ki/Kc invariant`, 1e-12);
    assertRelClose(scaled.b / scaled.a, base.b / base.a, `R10 lam=${lam} shape t invariant`, 1e-12);
  }

  // Domain clamp boundary of legsFromRatioAndHypotenuse: [1/75, 75] for [0.2, 15]
  const inBounds = legsFromRatioAndHypotenuse(50, 5);
  assertRelClose(inBounds.b / inBounds.a, 50, 'R10 inverse mapping preserves t=50 inside [1/75, 75]', 1e-12);
  const clamped = legsFromRatioAndHypotenuse(100, 5);
  assertRelClose(clamped.b / clamped.a, 75, 'R10 inverse mapping saturates at clamp ratio 75 for t=100', 1e-12);
}
console.log('✓ Homogeneity scaling operator R10 & clamp boundary checks passed.');

// ============================================================================
// 4. Six-Circle Relations R11 & Arc-Side-Area Laws R12
// ============================================================================
{
  const six43 = calculateSixCircleRelationsExplicit(4, 3);
  const six247 = calculateSixCircleRelationsExplicit(24, 7);
  // (rhoA + rhoB)/r varies across shapes (refuting naive constant=1 hypothesis)
  const sum43 = (six43.rhoA + six43.rhoB) / six43.r;
  const sum247 = (six247.rhoA + six247.rhoB) / six247.r;
  assert.ok(sum43 < 0.91 && sum247 > 1.00, 'R11 proves (rhoA+rhoB)/r is non-constant');

  // Scaling invariance of rhoA/r, rhoB/r
  const sixScaled = calculateSixCircleRelationsExplicit(4 * 7.5, 3 * 7.5);
  assertRelClose(sixScaled.rhoA / sixScaled.r, six43.rhoA / six43.r, 'R11 scale invariance rhoA/r', 1e-13);
  assertRelClose(sixScaled.rhoB / sixScaled.r, six43.rhoB / six43.r, 'R11 scale invariance rhoB/r', 1e-13);

  // Limit t -> 0+: (rhoA + rhoB)/r -> 4 - 2*sqrt(2) ~= 1.171572875
  const sixTinyT = calculateSixCircleRelationsExplicit(1e5, 1); // t = b/a = 1e-5 => A -> 0, B -> 90 deg
  const limitSumRatio = 4 - 2 * Math.SQRT2;
  assertRelClose((sixTinyT.rhoA + sixTinyT.rhoB) / sixTinyT.r, limitSumRatio, 'R11 limit t->0+', 1e-4);

  // R12: Arc-Side-Area Correspondence (L-01..L-08) on (3,4,5) and (5,12,13)
  const pt345 = computeArcSideAreaFromOppositeSides(3, 4);
  assertAbsClose(pt345.arcShareC, 0.25, 'R12 constant w_C^arc = 1/4', 1e-14);
  assertAbsClose(pt345.sideAreaShareMaxDiff, 0, 'R12 L-01 w_area == w_side', 1e-14);
  assertAbsClose(pt345.sineBridgeMaxDiff, 0, 'R12 L-03 sine bridge', 1e-14);
  assertAbsClose(pt345.hyperbolicTangentResidual, 0, 'R12 L-04 hyperbolic tangent law', 1e-13);
  assertAbsClose(pt345.pythagoreanAreaResidual, 0, 'R12 L-05 Sa^2+Sb^2=Sc^2', 1e-13);
  assertAbsClose(pt345.areaDefectVsRSquaredDiff, 0, 'R12 L-06 Sa+Sb-Sc=r^2', 1e-13);
  assertAbsClose(pt345.psiCDeg, 135, 'R12 L-08 psi_C = 135 deg', 1e-13);
  assert.equal(pt345.allThreeArcEqualAreaShares, false, 'R12 L-07 w_arc != w_area');
}
console.log('✓ Six-circle R11 & Arc-Side-Area R12 checks passed.');

// ============================================================================
// 5. R13 Asymptotics & Numerical Conditioning Proof Verification
// ============================================================================
{
  // Analytical expansion as t -> 0+:
  //   r/c = t/2 - t^2/4 + O(t^3)  ~  t/2
  //   Area(Ki)/Area(Kc) = (2r/c)^2 = t^2 - t^3 + O(t^4)  ~  t^2  (coefficient = 1, NOT 4!)
  const smallTs = [1e-1, 1e-2, 1e-3, 1e-4, 1e-6, 1e-8];
  let prevRatioOverT2 = 0;

  for (const t of smallTs) {
    const calc = calculateCanonicalFourCircles(t, 1); // shapeRatio = t => sideA = t, sideB = 1
    const c = calc.triangle.sideC;
    const r = calc.incircleKi.radius;
    const kiOverKc = calc.incircleKi.area / calc.circleKc.area;

    // 1. r/c ~ t/2
    const rcOverHalfT = (r / c) / (t / 2);
    // Exact bound: (r/c)/(t/2) = 1 - t/2 + O(t^2)
    assert.ok(Math.abs(rcOverHalfT - (1 - t / 2)) < Math.max(1e-12, 2 * t * t), `R13 r/c at t=${t}`);

    // 2. Area(Ki)/Area(Kc) ~ t^2 (NOT 4*t^2!)
    const ratioOverT2 = kiOverKc / (t * t);
    const twoTermApprox = 1 - t; // from t^2 - t^3 + O(t^4)
    assert.ok(
      Math.abs(ratioOverT2 - twoTermApprox) < Math.max(1e-12, 2 * t * t),
      `R13 (Ki/Kc)/t^2 = ${ratioOverT2} should converge to 1 (NOT 4) at t=${t}`
    );
    // Explicitly assert ratioOverT2 approaches 1, far from 4
    if (t <= 1e-3) {
      assertRelClose(ratioOverT2, 1.0, `R13 t=${t} confirms coefficient 1 (not 4)`, 2e-3);
    }
    if (prevRatioOverT2 > 0) {
      assert.ok(ratioOverT2 > prevRatioOverT2, `R13 (Ki/Kc)/t^2 monotonically approaches 1 from below`);
    }
    prevRatioOverT2 = ratioOverT2;

    // 3. Cancellation-free r = ab/(a+b+c) vs naive (a+b-c)/2 at extreme t = 1e-8
    const naiveR = (t + 1 - c) / 2;
    const exactSeriesR = t / 2 - (t * t) / 4; // accurate to O(t^3) ~ 1e-24 at t=1e-8
    if (t === 1e-8) {
      const errFree = relErr(r, exactSeriesR);
      const errNaive = relErr(naiveR, exactSeriesR);
      assert.ok(errFree < 1e-15, `Cancellation-free r relErr=${errFree} < 1e-15 at t=1e-8`);
      assert.ok(errNaive > 1e-9, `Naive (a+b-c)/2 suffers cancellation relErr=${errNaive} at t=1e-8`);
    }
  }

  // Dual tail t -> +inf: Area(Ki)/Area(Kc) ~ t^(-2)
  for (const t of [1e2, 1e4, 1e6]) {
    const calc = calculateCanonicalFourCircles(t, 1);
    const kiOverKc = calc.incircleKi.area / calc.circleKc.area;
    assertRelClose(kiOverKc * t * t, 1.0, `R13 dual tail t=${t}: (Ki/Kc)*t^2 -> 1`, 2 / t);
  }
}
console.log('✓ R13 asymptotic theorem (Ki/Kc ~ t^2, coefficient=1) & conditioning proof passed.');

// ============================================================================
// 6. R14 TPE Integration & Invalid / Degenerate Input Rejection
// ============================================================================
{
  const mapped345 = mapPassportToCanon({
    source: 'TGP 1.0',
    id: 'fr-test-3-4-5',
    domain: 'RIGHT_TRIANGLE',
    exactness: 'EXACT',
    A: 3,
    B: 4,
    C: 5,
    runtimeA: 4,
    runtimeB: 3,
  });
  assertAbsClose(mapped345.canonical.triangle.sideA, 3, 'R14 TPE A -> canon sideA');
  assertAbsClose(mapped345.canonical.triangle.sideB, 4, 'R14 TPE B -> canon sideB');
  assertAbsClose(mapped345.runtime.a, 4, 'R14 TPE B -> runtime a');
  assertAbsClose(mapped345.runtime.b, 3, 'R14 TPE A -> runtime b');

  for (const bad of [0, -1, NaN, Infinity, -Infinity]) {
    assert.throws(() => calculateCanonicalFourCircles(bad, 3), RangeError, `Canon rejects sideA=${bad}`);
    assert.throws(() => calculateFourCircles(3, bad), RangeError, `Legacy rejects b=${bad}`);
    assert.throws(() => evaluateParametricFourCircles(bad), RangeError, `Spectral rejects t=${bad}`);
    assert.throws(() => scaleTriangleGeometry(4, 3, bad), RangeError, `Scale rejects lambda=${bad}`);
  }
}
console.log('✓ R14 TPE frame mapping & degenerate/invalid input guards passed.');
console.log('\nALL ISOLATED F/R RELATION VERIFICATION CHECKS (R01–R14) PASSED!');

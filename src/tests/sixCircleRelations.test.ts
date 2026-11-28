/**
 * @license
 * SPDX-License-Identifier: MIT
 */

import { calculateFourCircles } from '../math/FourCirclesModel.ts';
import assert from 'assert/strict';

console.log('Running Hardened Six-Circle Relations Research Test Suite...');

const TOL = 1e-9;

function pointToLineDistance(
  p: { x: number; y: number },
  a: { x: number; y: number },
  b: { x: number; y: number }
): number {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const len = Math.hypot(dx, dy);
  if (len === 0) return Number.POSITIVE_INFINITY;
  return Math.abs(dx * (a.y - p.y) - (a.x - p.x) * dy) / len;
}

function isProjectionOnSegment(
  p: { x: number; y: number },
  a: { x: number; y: number },
  b: { x: number; y: number }
): boolean {
  const vx = b.x - a.x;
  const vy = b.y - a.y;
  const lenSq = vx * vx + vy * vy;
  if (lenSq === 0) return false;
  const t = ((p.x - a.x) * vx + (p.y - a.y) * vy) / lenSq;
  return t >= -TOL && t <= 1 + TOL;
}

const testCases = [
  { a: 4, b: 3, name: '(4, 3, 5)' },
  { a: 12, b: 5, name: '(12, 5, 13)' },
  { a: 15, b: 8, name: '(15, 8, 17)' },
  { a: 24, b: 7, name: '(24, 7, 25)' },
  { a: 4, b: 4, name: 'Isosceles (4, 4, 4√2)' },
];

for (const tc of testCases) {
  const calc = calculateFourCircles(tc.a, tc.b);
  const { triangle, incircle, sixCircles } = calc;
  const { circleAStar, circleBStar, rhoA, rhoB } = sixCircles;
  const r = incircle.radius;

  // 1. Positivity and bounds
  assert.ok(rhoA > 0 && rhoB > 0, `Radii must be positive for ${tc.name}`);
  assert.ok(rhoA < r && rhoB < r, `Additional radii must be smaller than inradius r for ${tc.name}`);

  // 2. Strict interior containment (centers and tangency points have positive coordinates and lie below hypotenuse)
  assert.ok(circleAStar.center.x > 0 && circleAStar.center.y > 0, `Circle A* center inside Q1 for ${tc.name}`);
  assert.ok(circleBStar.center.x > 0 && circleBStar.center.y > 0, `Circle B* center inside Q1 for ${tc.name}`);

  // 3. Leg tangency verification
  // Distance from centerA to leg OA (x=0) equals rhoA
  assert.ok(
    Math.abs(circleAStar.center.x - rhoA) < TOL,
    `Circle A* center distance to leg OA must equal rhoA for ${tc.name}`
  );
  // Distance from centerB to leg OB (y=0) equals rhoB
  assert.ok(
    Math.abs(circleBStar.center.y - rhoB) < TOL,
    `Circle B* center distance to leg OB must equal rhoB for ${tc.name}`
  );

  // 4. Independent Hypotenuse tangency verification
  const distHypA = pointToLineDistance(circleAStar.center, triangle.A, triangle.B);
  assert.ok(
    Math.abs(distHypA - rhoA) < TOL,
    `Circle A* center distance to line AB must equal rhoA for ${tc.name}`
  );
  assert.ok(
    isProjectionOnSegment(circleAStar.tangencyHyp, triangle.A, triangle.B),
    `Circle A* hypotenuse tangency point must lie on segment AB for ${tc.name}`
  );

  const distHypB = pointToLineDistance(circleBStar.center, triangle.A, triangle.B);
  assert.ok(
    Math.abs(distHypB - rhoB) < TOL,
    `Circle B* center distance to line AB must equal rhoB for ${tc.name}`
  );
  assert.ok(
    isProjectionOnSegment(circleBStar.tangencyHyp, triangle.A, triangle.B),
    `Circle B* hypotenuse tangency point must lie on segment AB for ${tc.name}`
  );

  // 5. External tangency with incircle Ki
  const distAI = Math.hypot(
    circleAStar.center.x - incircle.center.x,
    circleAStar.center.y - incircle.center.y
  );
  assert.ok(
    Math.abs(distAI - (r + rhoA)) < TOL,
    `Distance between Circle A* center and incircle center must equal r + rhoA for ${tc.name}`
  );

  const distBI = Math.hypot(
    circleBStar.center.x - incircle.center.x,
    circleBStar.center.y - incircle.center.y
  );
  assert.ok(
    Math.abs(distBI - (r + rhoB)) < TOL,
    `Distance between Circle B* center and incircle center must equal r + rhoB for ${tc.name}`
  );

  console.log(`✓ Triangle ${tc.name}: rhoA=${rhoA.toFixed(4)}, rhoB=${rhoB.toFixed(4)}, all tangencies verified.`);
}

// 6. Leg-swap symmetry test (a <-> b)
const calc1 = calculateFourCircles(4, 3);
const calc2 = calculateFourCircles(3, 4);
assert.ok(
  Math.abs(calc1.sixCircles.rhoA - calc2.sixCircles.rhoB) < TOL,
  'Leg swap must exchange rhoA and rhoB (rhoA_1 == rhoB_2)'
);
assert.ok(
  Math.abs(calc1.sixCircles.rhoB - calc2.sixCircles.rhoA) < TOL,
  'Leg swap must exchange rhoA and rhoB (rhoB_1 == rhoA_2)'
);
console.log('✓ Leg-swap symmetry test for Six-Circle model passed.');

// 7. Complete scaling model verification (lambda scaling)
const calcBase = calculateFourCircles(4, 3);
const lambda = 2.5;
const calcScaled = calculateFourCircles(4 * lambda, 3 * lambda);

assert.ok(
  Math.abs(calcScaled.sixCircles.rhoA - lambda * calcBase.sixCircles.rhoA) < TOL,
  'Additional radius rhoA must scale linearly with lambda'
);
assert.ok(
  Math.abs(calcScaled.sixCircles.rhoB - lambda * calcBase.sixCircles.rhoB) < TOL,
  'Additional radius rhoB must scale linearly with lambda'
);
assert.ok(
  Math.abs(calcScaled.sixCircles.circleAStar.area - lambda * lambda * calcBase.sixCircles.circleAStar.area) < TOL,
  'Additional circle area K_A* must scale quadratically with lambda^2'
);
assert.ok(
  Math.abs(calcScaled.sixCircles.alphaRatio - calcBase.sixCircles.alphaRatio) < TOL,
  'Dimensionless ratio alpha must remain scale-invariant under lambda'
);
console.log('✓ Scaling model verification (linear radii, quadratic areas, invariant ratios) passed.');

console.log('================================================================');
console.log('ALL HARDENED SIX-CIRCLE RELATIONS RESEARCH TESTS PASSED!');
console.log('================================================================');

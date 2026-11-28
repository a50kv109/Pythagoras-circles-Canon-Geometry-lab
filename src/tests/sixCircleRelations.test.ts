/**
 * @license
 * SPDX-License-Identifier: MIT
 */

import { calculateFourCircles } from '../math/FourCirclesModel.ts';
import assert from 'assert/strict';

console.log('Running Six-Circle Relations Research Test Suite...');

const testCases = [
  { a: 4, b: 3, name: '(3, 4, 5)' },
  { a: 12, b: 5, name: '(5, 12, 13)' },
  { a: 15, b: 8, name: '(8, 15, 17)' },
  { a: 24, b: 7, name: '(7, 24, 25)' },
  { a: 4, b: 4, name: 'Isosceles (4, 4, 4√2)' },
];

for (const tc of testCases) {
  const calc = calculateFourCircles(tc.a, tc.b);
  const { sixCircles, incircle, triangle } = calc;
  const { circleAStar, circleBStar, rhoA, rhoB } = sixCircles;

  // 1. Positivity of radii
  assert.ok(rhoA > 0, `rhoA must be positive for ${tc.name}`);
  assert.ok(rhoB > 0, `rhoB must be positive for ${tc.name}`);
  assert.ok(rhoA < incircle.radius, `rhoA must be smaller than inradius r for ${tc.name}`);
  assert.ok(rhoB < incircle.radius, `rhoB must be smaller than inradius r for ${tc.name}`);

  // 2. Tangency checks (distance from center to leg and hypotenuse equals radius)
  // Distance from centerA to leg OA (x=0) is centerA.x, should equal rhoA
  assert.ok(
    Math.abs(circleAStar.center.x - rhoA) < 1e-9,
    `Circle A* must touch leg OA at distance rhoA for ${tc.name}`
  );
  // Distance from centerB to leg OB (y=0) is centerB.y, should equal rhoB
  assert.ok(
    Math.abs(circleBStar.center.y - rhoB) < 1e-9,
    `Circle B* must touch leg OB at distance rhoB for ${tc.name}`
  );

  // 3. External tangency with incircle Ki: distance between centers equals r + rho
  const distAI = Math.hypot(
    circleAStar.center.x - incircle.center.x,
    circleAStar.center.y - incircle.center.y
  );
  assert.ok(
    Math.abs(distAI - (incircle.radius + rhoA)) < 1e-9,
    `Circle A* must be externally tangent to Ki for ${tc.name}`
  );

  const distBI = Math.hypot(
    circleBStar.center.x - incircle.center.x,
    circleBStar.center.y - incircle.center.y
  );
  assert.ok(
    Math.abs(distBI - (incircle.radius + rhoB)) < 1e-9,
    `Circle B* must be externally tangent to Ki for ${tc.name}`
  );

  console.log(`✓ Triangle ${tc.name}: rhoA=${rhoA.toFixed(4)}, rhoB=${rhoB.toFixed(4)} verified successfully.`);
}

// 4. Leg-swap symmetry test (a <-> b should swap rhoA and rhoB)
const calc1 = calculateFourCircles(4, 3);
const calc2 = calculateFourCircles(3, 4);
assert.ok(
  Math.abs(calc1.sixCircles.rhoA - calc2.sixCircles.rhoB) < 1e-9,
  'Leg swap must swap rhoA and rhoB (rhoA_1 == rhoB_2)'
);
assert.ok(
  Math.abs(calc1.sixCircles.rhoB - calc2.sixCircles.rhoA) < 1e-9,
  'Leg swap must swap rhoA and rhoB (rhoB_1 == rhoA_2)'
);
console.log('✓ Leg-swap symmetry test for Six-Circle model passed.');

// 5. Scaling invariance test (lambda scaling)
const calcBase = calculateFourCircles(4, 3);
const calcScaled = calculateFourCircles(8, 6); // lambda = 2.0
assert.ok(
  Math.abs(calcScaled.sixCircles.rhoA - 2.0 * calcBase.sixCircles.rhoA) < 1e-9,
  'Six-circle radii must scale linearly with lambda'
);
console.log('✓ Linear scaling test for Six-Circle model passed.');

console.log('================================================================');
console.log('ALL SIX-CIRCLE RELATIONS RESEARCH TESTS PASSED!');
console.log('================================================================');

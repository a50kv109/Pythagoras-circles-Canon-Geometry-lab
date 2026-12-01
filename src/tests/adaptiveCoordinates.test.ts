import assert from 'node:assert/strict';
import { toMath, toScreen } from '../geometry/transforms.ts';
import { calculateFourCircles } from '../math/FourCirclesModel.ts';

const origin = { x: 360, y: 240 };
const points = [{ x: 0, y: 0 }, { x: 3, y: 4 }, { x: -12, y: 1.5 }];
for (const zoom of [0.01, 0.2, 1, 15, 10000]) {
  for (const p of points) {
    const screen = toScreen(p, origin, zoom);
    const recovered = toMath(screen, origin, zoom);
    assert.ok(Math.abs(recovered.x - p.x) < 1e-10);
    assert.ok(Math.abs(recovered.y - p.y) < 1e-10);
  }
}

const base = calculateFourCircles(3, 4);
for (const lambda of [0.001, 0.01, 1, 10, 1000]) {
  const scaled = calculateFourCircles(3 * lambda, 4 * lambda);
  assert.ok(Math.abs(scaled.triangle.c - base.triangle.c * lambda) < 1e-9 * Math.max(1, lambda));
  assert.ok(Math.abs(scaled.triangle.area - base.triangle.area * lambda * lambda) < 1e-8 * Math.max(1, lambda * lambda));
  assert.ok(Math.abs(scaled.incircle.radius - base.incircle.radius * lambda) < 1e-9 * Math.max(1, lambda));
  assert.ok(Math.abs(scaled.triangle.alphaDeg - base.triangle.alphaDeg) < 1e-10);
}
for (const [a, b] of [[1, 100], [100, 1], [0.003, 0.004], [0.004, 0.003]]) {
  const calc = calculateFourCircles(a, b);
  assert.ok(Number.isFinite(calc.triangle.c));
  assert.ok(Math.abs(calc.triangle.area - a * b / 2) < 1e-9);
}
console.log('Adaptive view transforms, geometric scaling and asymmetric cases passed.');

/**
 * @license
 * SPDX-License-Identifier: MIT
 */

import { Point2D, FourCirclesCalculations } from '../types/geometry.ts';

export interface AdditionalCircleGeometry {
  id: 'KaStar' | 'KbStar';
  label: string;
  center: Point2D;
  radius: number;
  diameter: number;
  area: number;
  sqrtArea: number;
  vertex: Point2D; // Vertex A or B
  tangencyLeg: Point2D; // Point of tangency on leg OA or OB
  tangencyHyp: Point2D; // Point of tangency on hypotenuse AB
  tangencyIncircle: Point2D; // Point of tangency with incircle Ki
}

export interface SixCircleRelationsData {
  circleAStar: AdditionalCircleGeometry;
  circleBStar: AdditionalCircleGeometry;
  rhoA: number;
  rhoB: number;
  sinHalfAlpha: number; // sin(A/2)
  sinHalfBeta: number;  // sin(B/2)
  alphaRatio: number;   // alpha = 2 * rhoA / a
  betaRatio: number;    // beta = 2 * rhoB / b
  areaRatioA: number;   // K_A^* / K_a
  areaRatioB: number;   // K_B^* / K_b
  radiiSumRatio: number; // (rhoA + rhoB) / r
  areaSumRatio: number;  // (K_A^* + K_B^*) / K_c
}

/**
 * Calculates the two additional internal circles (K_A*, K_B*) tangent to the incircle,
 * the hypotenuse AB, and the respective legs OA and OB.
 */
export function calculateSixCircleRelations(calc: FourCirclesCalculations): SixCircleRelationsData {
  const { triangle, incircle } = calc;
  const { a, b, c, A, B } = triangle;
  const r = incircle.radius;

  // Half-angle sines:
  // For vertex A (angle alpha between leg OA [length a] and hypotenuse AB): cos(alpha) = a / c
  // sin(alpha / 2) = sqrt((1 - cos(alpha)) / 2) = sqrt((c - a) / (2c))
  const sinHalfAlpha = Math.sqrt(Math.max(0, (c - a) / (2 * c)));
  // For vertex B (angle beta between leg OB [length b] and hypotenuse AB): cos(beta) = b / c
  // sin(beta / 2) = sqrt((1 - cos(beta)) / 2) = sqrt((c - b) / (2c))
  const sinHalfBeta = Math.sqrt(Math.max(0, (c - b) / (2 * c)));

  // Radii of additional circles: rho = r * (1 - sin(theta/2)) / (1 + sin(theta/2))
  const rhoA = r * ((1 - sinHalfAlpha) / (1 + sinHalfAlpha));
  const rhoB = r * ((1 - sinHalfBeta) / (1 + sinHalfBeta));

  // Centers along angle bisector from vertex A and B towards incenter I(r, r):
  // C_A = A + (rhoA / r) * (I - A)
  // C_B = B + (rhoB / r) * (I - B)
  const I = incircle.center;
  const centerA: Point2D = {
    x: A.x + (rhoA / r) * (I.x - A.x),
    y: A.y + (rhoA / r) * (I.y - A.y),
  };
  const centerB: Point2D = {
    x: B.x + (rhoB / r) * (I.x - B.x),
    y: B.y + (rhoB / r) * (I.y - B.y),
  };

  const areaA = Math.PI * rhoA * rhoA;
  const areaB = Math.PI * rhoB * rhoB;
  const sqrtPi = Math.sqrt(Math.PI);

  // Tangency point on leg OA (x=0, y = centerA.y) and OB (y=0, x = centerB.x)
  const tangencyLegA: Point2D = { x: 0, y: centerA.y };
  const tangencyLegB: Point2D = { x: centerB.x, y: 0 };

  // Tangency point on hypotenuse AB: project center onto line AB or vector offset
  // Line AB: from A(0,a) to B(b,0), equation ax + by - ab = 0, unit normal vector pointing inside (a/c, b/c)
  // Tangency point on AB is center + rho * (-normal towards AB) or calculated via angle bisector projection.
  // More robustly, the line from vertex to center has direction, and tangency point on hypotenuse can be found
  // by dropping a perpendicular from center to line AB.
  // Direction vector of AB: (b, -a), unit vector along AB: (b/c, -a/c).
  // Normal vector to AB pointing towards origin: (a/c, b/c).
  // Distance from center to AB line is rho. So tangency point on AB = center - rho * (a/c, b/c)?
  // Let's check: center is inside triangle, normal pointing towards origin points away from AB.
  // So normal pointing to AB line from center is -(a/c, b/c) or +(a/c, b/c) depending on center position.
  // Alternatively, the tangency point on AB for circle at C_A is C_A + rho_A * unit_normal_to_AB.
  // Let's compute unit normal vector of line AB pointing into triangle:
  // Line equation: a*x + b*y - a*b = 0. For interior point (r,r), a*r + b*r - ab < 0.
  // So normal pointing to interior is (a/c, b/c) normalized or similar.
  // Actually, even simpler: tangency point on AB is the projection of center onto segment AB.
  // Since circle is tangent to AB, the distance from center to AB is exactly rho, and the projection
  // point on AB is the tangency point!
  // Let's compute projection of centerA on segment AB:
  const getHypotenuseTangency = (center: Point2D, rho: number): Point2D => {
    // Vector AB: v = (B.x - A.x, B.y - A.y) = (b, -a)
    const vx = B.x - A.x;
    const vy = B.y - A.y;
    const lenSq = vx * vx + vy * vy;
    // Vector AC = center - A
    const acx = center.x - A.x;
    const acy = center.y - A.y;
    const t = (acx * vx + acy * vy) / lenSq;
    const projX = A.x + t * vx;
    const projY = A.y + t * vy;
    return { x: projX, y: projY };
  };

  const tangencyHypA = getHypotenuseTangency(centerA, rhoA);
  const tangencyHypB = getHypotenuseTangency(centerB, rhoB);

  // Tangency point with incircle Ki: segment connecting centerA and I, at distance rhoA from centerA (or distance r from I)
  // Since centerA, I, and A are collinear, the tangency point between K_A* and K_i is:
  // T_Ai = centerA + rhoA * unit_vector(I - centerA) = centerA + (rhoA / (r - rhoA)) * (I - centerA)?
  // Since I - centerA has length r - rhoA and points towards I:
  const getIncircleTangency = (center: Point2D, rho: number): Point2D => {
    const dx = I.x - center.x;
    const dy = I.y - center.y;
    const distCI = Math.hypot(dx, dy);
    if (distCI === 0) return center;
    const scale = rho / distCI;
    return {
      x: center.x + dx * scale,
      y: center.y + dy * scale,
    };
  };

  const tangencyIncircleA = getIncircleTangency(centerA, rhoA);
  const tangencyIncircleB = getIncircleTangency(centerB, rhoB);

  const circleAStar: AdditionalCircleGeometry = {
    id: 'KaStar',
    label: 'K_A^*',
    center: centerA,
    radius: rhoA,
    diameter: 2 * rhoA,
    area: areaA,
    sqrtArea: sqrtPi * rhoA,
    vertex: A,
    tangencyLeg: tangencyLegA,
    tangencyHyp: tangencyHypA,
    tangencyIncircle: tangencyIncircleA,
  };

  const circleBStar: AdditionalCircleGeometry = {
    id: 'KbStar',
    label: 'K_B^*',
    center: centerB,
    radius: rhoB,
    diameter: 2 * rhoB,
    area: areaB,
    sqrtArea: sqrtPi * rhoB,
    vertex: B,
    tangencyLeg: tangencyLegB,
    tangencyHyp: tangencyHypB,
    tangencyIncircle: tangencyIncircleB,
  };

  const alphaRatio = (2 * rhoA) / a;
  const betaRatio = (2 * rhoB) / b;
  const areaKa = (Math.PI * a * a) / 4;
  const areaKb = (Math.PI * b * b) / 4;
  const areaKc = (Math.PI * c * c) / 4;

  const areaRatioA = areaA / areaKa;
  const areaRatioB = areaB / areaKb;
  const radiiSumRatio = (rhoA + rhoB) / r;
  const areaSumRatio = (areaA + areaB) / areaKc;

  return {
    circleAStar,
    circleBStar,
    rhoA,
    rhoB,
    sinHalfAlpha,
    sinHalfBeta,
    alphaRatio,
    betaRatio,
    areaRatioA,
    areaRatioB,
    radiiSumRatio,
    areaSumRatio,
  };
}

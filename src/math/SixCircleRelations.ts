/**
 * @license
 * SPDX-License-Identifier: MIT
 */

import { Point2D } from '../types/geometry.ts';

export interface AdditionalCircleResult {
  rho: number;
  center: Point2D;
  sinHalfAngle: number;
}

/**
 * Calculates sin(A/2) for the acute angle at vertex A (between leg OA and hypotenuse AB).
 * a is vertical leg OA, c is hypotenuse.
 */
export function calculateSinHalfAngleA(a: number, c: number): number {
  if (!Number.isFinite(a) || !Number.isFinite(c) || c <= 0) return 0;
  // cos(A) = a / c
  // sin(A / 2) = sqrt((1 - cos(A)) / 2) = sqrt((c - a) / (2c))
  return Math.sqrt(Math.max(0, (c - a) / (2 * c)));
}

/**
 * Calculates sin(B/2) for the acute angle at vertex B (between leg OB and hypotenuse AB).
 * b is horizontal leg OB, c is hypotenuse.
 */
export function calculateSinHalfAngleB(b: number, c: number): number {
  if (!Number.isFinite(b) || !Number.isFinite(c) || c <= 0) return 0;
  // cos(B) = b / c
  // sin(B / 2) = sqrt((1 - cos(B)) / 2) = sqrt((c - b) / (2c))
  return Math.sqrt(Math.max(0, (c - b) / (2 * c)));
}

/**
 * Calculates the radius rho_A of the additional circle near vertex A:
 * rho_A = r * (1 - sin(A/2)) / (1 + sin(A/2))
 */
export function calculateRhoA(r: number, sinHalfA: number): number {
  if (!Number.isFinite(r) || r <= 0 || !Number.isFinite(sinHalfA)) return 0;
  const denom = 1 + sinHalfA;
  if (denom === 0) return 0;
  return r * ((1 - sinHalfA) / denom);
}

/**
 * Calculates the radius rho_B of the additional circle near vertex B:
 * rho_B = r * (1 - sin(B/2)) / (1 + sin(B/2))
 */
export function calculateRhoB(r: number, sinHalfB: number): number {
  if (!Number.isFinite(r) || r <= 0 || !Number.isFinite(sinHalfB)) return 0;
  const denom = 1 + sinHalfB;
  if (denom === 0) return 0;
  return r * ((1 - sinHalfB) / denom);
}

/**
 * Calculates the complete geometry for both additional internal circles (K_A*, K_B*)
 * based on triangle legs a and b.
 */
export function calculateSixCircleRelationsExplicit(a: number, b: number) {
  const c = Math.hypot(a, b);
  const perimeter = a + b + c;
  const r = (a / perimeter) * b; // inradius

  const sinHalfA = calculateSinHalfAngleA(a, c);
  const sinHalfB = calculateSinHalfAngleB(b, c);

  const rhoA = calculateRhoA(r, sinHalfA);
  const rhoB = calculateRhoB(r, sinHalfB);

  const incenter: Point2D = { x: r, y: r };
  const vertexA: Point2D = { x: 0, y: a };
  const vertexB: Point2D = { x: b, y: 0 };

  const centerA: Point2D = {
    x: vertexA.x + (rhoA / r) * (incenter.x - vertexA.x),
    y: vertexA.y + (rhoA / r) * (incenter.y - vertexA.y),
  };

  const centerB: Point2D = {
    x: vertexB.x + (rhoB / r) * (incenter.x - vertexB.x),
    y: vertexB.y + (rhoB / r) * (incenter.y - vertexB.y),
  };

  return {
    a,
    b,
    c,
    r,
    rhoA,
    rhoB,
    sinHalfA,
    sinHalfB,
    centerA,
    centerB,
  };
}

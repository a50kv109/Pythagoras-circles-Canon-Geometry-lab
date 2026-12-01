import { calculateCanonicalFourCircles } from '../../canonical/canonicalFourCircles.ts';
import type { ImportedTriangle } from './types.ts';

/** TPE opposite-side semantics map directly to Canon sideA/B/C; legacy OAB stores a=B vertically and b=A horizontally. */
export function mapPassportToCanon(triangle: ImportedTriangle) {
  return {
    canonical: calculateCanonicalFourCircles(triangle.A, triangle.B),
    runtime: { a: triangle.B, b: triangle.A },
  };
}

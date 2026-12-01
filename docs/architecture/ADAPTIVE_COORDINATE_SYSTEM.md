# Adaptive Coordinate System

Canon math coordinates remain the sole source of geometry. `GeometryBoard` applies an independent isotropic view transform: one screen scale is used on X and Y and an origin offset handles pan. Wheel zoom preserves the math point under the cursor. ResizeObserver reads viewport dimensions; AutoFit recalculates the view without changing triangle values.

The grid is a display overlay. Auto mode chooses 1/2/5 × 10^k intervals near 30 screen pixels; a manual interval is also available. Excessive grid density is reduced to at most about 120 intervals per viewport axis. Labels are formatted copies of coordinates and do not replace source values.

Geometric homothety remains distinct from screen zoom: lengths scale as λ, areas as λ², and angles/ratios remain unchanged. `src/tests/adaptiveCoordinates.test.ts` exercises view round-trips, scales 0.001, 0.01, 1, 10, 1000, and asymmetric leg orders. Browser interactions and viewport resize still require manual/browser verification.

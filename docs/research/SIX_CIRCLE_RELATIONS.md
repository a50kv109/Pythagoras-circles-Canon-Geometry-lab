# Research Report: Six-Circle Unified Relation Model
**Project:** Pythagoras Circles — Canonical Geometry Research Laboratory  
**Module:** 10. Six-Circle Relations (`six_circle_relations`)  
**Status:** `VERIFIED_COMPUTATIONALLY` & `PROVEN` (Epistemic audit hardened)

---

## 1. Objective & Geometric Construction

We extend the baseline five-circle system ($K_a, K_b, K_c, K_i, K_o$) by adding two internal circles $K_A^*$ and $K_B^*$ near acute vertices $A$ and $B$.

Each additional circle is uniquely determined by three tangency conditions:
1. Tangent to the respective leg ($OA$ or $OB$).
2. Tangent to the hypotenuse ($AB$).
3. Tangent externally to the central incircle ($K_i$).

---

## 2. Mathematical Derivation of Radii (`PROVEN`)

Let $r$ be the radius of the central incircle $K_i$, and $A, B$ the acute angles of the right triangle.
The distance from vertex $A$ to the center of a circle of radius $\rho_A$ tangent to both sides of angle $A$ is:
$$d_A = \frac{\rho_A}{\sin(A/2)}$$

The distance from vertex $A$ to the incenter $I$ along the angle bisector is:
$$d_{\text{incircle}} = \frac{r}{\sin(A/2)}$$

Since $K_A^*$ and $K_i$ are externally tangent:
$$\frac{r - \rho_A}{\sin(A/2)} = r + \rho_A$$

Solving for $\rho_A$ yields the proven formula:
$$\rho_A = r \frac{1 - \sin(A/2)}{1 + \sin(A/2)}, \qquad \rho_B = r \frac{1 - \sin(B/2)}{1 + \sin(B/2)}$$

Using right triangle side lengths $a, b, c$:
$$\sin(A/2) = \sqrt{\frac{c - a}{2c}}, \qquad \sin(B/2) = \sqrt{\frac{c - b}{2c}}$$

---

## 3. Isosceles Right Triangle Control Case (`PROVEN`)

For an isosceles right triangle ($a = b$, $c = a\sqrt{2}$, $A = B = 45^\circ$):
- Cosine and half-angle sine:
  $$\cos(45^\circ) = \frac{a}{c} = \frac{1}{\sqrt{2}}$$
  $$\sin(22.5^\circ) = \sqrt{\frac{1 - \cos(45^\circ)}{2}} = \sqrt{\frac{1 - \frac{1}{\sqrt{2}}}{2}} = \frac{\sqrt{2 - \sqrt{2}}}{2} \approx 0.3826834324$$
- Substituting into the radius formula yields the exact dimensionless ratio:
  $$\frac{\rho_A}{r} = \frac{\rho_B}{r} = \frac{1 - \sin(22.5^\circ)}{1 + \sin(22.5^\circ)} = \frac{1 - \frac{\sqrt{2 - \sqrt{2}}}{2}}{1 + \frac{\sqrt{2 - \sqrt{2}}}{2}} = \frac{2 - \sqrt{2 - \sqrt{2}}}{2 + \sqrt{2 - \sqrt{2}}} \approx 0.4464626922$$
- The normalized sum of the two additional radii is therefore:
  $$\frac{\rho_A + \rho_B}{r} = 2 \cdot \frac{\rho_A}{r} \approx 0.8929253843 < 1$$
- For the concrete isosceles control triangle $(a, b, c) = (4, 4, 4\sqrt{2})$:
  - $r = 4 - 2\sqrt{2} \approx 1.1715728753$
  - $\rho_A = \rho_B = r \cdot \frac{1 - \sin(22.5^\circ)}{1 + \sin(22.5^\circ)} \approx 0.5230635800$
  - $\rho_A + \rho_B \approx 1.0461271599$
  - $\frac{\rho_A + \rho_B}{r} \approx 0.8929253843 < 1$

Thus, in the symmetric right triangle, $(\rho_A + \rho_B)/r$ is strictly less than $1$.

---

## 4. Experimental Matrix & Epistemic Classification

All rows below are computed directly from the runtime leg-indexed formulas (`a = |OA|`, `b = |OB|`, `c = |AB|`) at full IEEE-754 precision and rounded consistently to 5 decimal places:

| Triangle $(a, b, c)$ | Inradius $r$ | $\rho_A$ | $\rho_B$ | $\rho_A + \rho_B$ | $(\rho_A + \rho_B)/r$ | Status |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| $(4, 3, 5)$ | $1.00000$ | $0.51949$ | $0.38197$ | $0.90146$ | $0.90146$ | `VERIFIED_COMPUTATIONALLY` |
| $(12, 5, 13)$ | $2.00000$ | $1.34416$ | $0.57284$ | $1.91700$ | $0.95850$ | `VERIFIED_COMPUTATIONALLY` |
| $(15, 8, 17)$ | $3.00000$ | $1.82884$ | $0.96171$ | $2.79055$ | $0.93018$ | `VERIFIED_COMPUTATIONALLY` |
| $(24, 7, 25)$ | $3.00000$ | $2.25660$ | $0.75000$ | $3.00660$ | $1.00220$ | `VERIFIED_COMPUTATIONALLY` |
| $(4, 4, 4\sqrt{2})$ | $4 - 2\sqrt{2} \approx 1.17157$ | $0.52306$ | $0.52306$ | $1.04613$ | $0.89293$ | `VERIFIED_COMPUTATIONALLY` |

*Notes on table recalculation:*
- Earlier 4-decimal entries listed `(8, 15, 17)` sum as `2.7905` (sum of rounded components `1.8288 + 0.9617`) rather than the rounded exact sum `2.79055` (`2.7906` at 4 decimals), and listed `(4, 4, 4\sqrt{2})` as `1.0462` / `0.8932` due to an arithmetic rounding error in the earlier isosceles ratio approximation (`0.44658` instead of `0.44646`).

- **Epistemic Classification:**
  - Radius formulas ($\rho_A, \rho_B$): `PROVEN`.
  - Center placement along angle bisectors ($C_A, C_B$) and triple-tangency conditions: `PROVEN` analytically; `VERIFIED_COMPUTATIONALLY` across tested triangles in `src/tests/sixCircleRelations.test.ts`.
  - Sum-of-radii ratio $(\rho_A + \rho_B)/r$: `VERIFIED_COMPUTATIONALLY` over the tested triangles (spanning $[0.89293, 1.00220]$ across this matrix; does **not** equal $1$ universally).
  - Universal six-circle invariant: `HYPOTHESIS` (not yet analytically established).

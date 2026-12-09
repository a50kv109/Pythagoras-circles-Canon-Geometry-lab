# Relation Passport: R04 — Пифагорово сопряжение площадей внешних квадратов

```yaml
A_identity_and_status:
  relation_id: R04
  relation_name: Exterior Squares Pythagorean Area Coupling
  relation_subtype: JOINT_INVARIANT
  mathematical_status: PROVEN
  verification_status: NUMERICALLY_VERIFIED
  canonical_frame: CANONICAL_OPPOSITE_SIDE_V1
  version: "1.0.0"

B_mathematical_core:
  canonical_statement: >
    Area(Q_c) = Area(Q_a) + Area(Q_b)
  equivalent_forms:
    - "c^2 = a_c^2 + b_c^2"
    - "Area(Q_a)/Area(Q_c) + Area(Q_b)/Area(Q_c) = 1"
  analytical_derivation: >
    По определениям площадей внешних квадратов на катетах F11 (Area(Q_a) = a_c^2) и F12 (Area(Q_b) = b_c^2),
    а также площади квадрата на гипотенузе F13 (Area(Q_c) = c^2), применение теоремы Пифагора F01
    (c^2 = a_c^2 + b_c^2) непосредственно даёт системный инвариант площадей трёх квадратов:
    Area(Q_c) = Area(Q_a) + Area(Q_b). Тем самым из смешанного паспорта F13 выделена чисто связностная часть.
  domain_of_validity: "Евклидов прямоугольный треугольник: (a_c, b_c) in R_{>0}^2, gamma = 90 deg"

C_connected_entities:
  f_anchors: [F01, F11, F12, F13]
  upstream_r_dependencies: []
  coupled_subsystems: [ExteriorSquares, RightTriangle]
  symbol_mapping:
    Area_Qa: "squareA.area"
    Area_Qb: "squareB.area"
    Area_Qc: "squareC.area"

D_structural_coupling:
  coupling_nature: "Прямое квадратичное пифагорово сохранение площадей трёх внешних геометрических квадратов"
  residual_or_measure: "deltaSquaresArea = |squareC.area - (squareA.area + squareB.area)| / squareC.area"
  sign_and_bounds: "Все три площади строго положительны; Area(Q_c) > max(Area(Q_a), Area(Q_b))"

E_parameter_space_behavior:
  shape_dependence_t: "Тождество выполняется при любом t > 0; отношения к Area(Q_c) равны 1/(1+t^2) и t^2/(1+t^2)"
  scale_dependence_lambda: "Однородность степени 2: Area(Q_x(t, lambda)) = lambda^2 * Area(Q_x(t, 1))"
  critical_points_and_limits: "При t = 1 имеем Area(Q_a) = Area(Q_b) = (1/2)*Area(Q_c)"

F_verification_contract:
  source_implementations:
    - "src/canonical/canonicalFourCircles.ts"
    - "src/math/SquareConstruction.ts"
  runtime_validators:
    - "src/canonical/canonicalValidators.ts (squares_construction, tol = 1e-9)"
    - "src/math/FourCirclesValidators.ts (squares_construction, tol = 1e-9)"
  test_evidence:
    - "src/tests/geometry.test.ts"
    - "src/tests/canonical/test01_controlTriangles.canonical.test.ts"
    - "src/tests/frRelations.test.ts"
  numerical_stability_notes: >
    В float64 квадрат длины стороны безопасен при max(a_c, b_c) <= 1e154; в тестах проверена линейная
    ортогональность рёбер Qc и сопряжение площадей до relErr < 1e-12.

G_traceability:
  legacy_registry_aliases: ["PCL-B07", "F-001", "F13 (square-coupling part)"]
  epistemic_notes: >
    В формулах категорически запрещено использовать S_a, S_b, S_c для площадей квадратов Q_a, Q_b, Q_c
    (S_A, S_B, S_C зарезервированы за подтреугольниками R03b).
```

## Дедуктивное обоснование и контрольные проверки

$$\operatorname{Area}(Q_c) = c^2 = a_{\text{c}}^2 + b_{\text{c}}^2 = \operatorname{Area}(Q_a) + \operatorname{Area}(Q_b).$$

- **Треугольник $(3, 4, 5)$:** $9 + 16 = 25$ (`relErr = 0`).
- **Треугольник $(5, 12, 13)$:** $25 + 144 = 169$ (`relErr = 0`).

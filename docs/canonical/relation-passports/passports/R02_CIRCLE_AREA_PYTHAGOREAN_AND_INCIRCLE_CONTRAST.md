# Relation Passport: R02 — Пифагорова сумма площадей кругов и отрицательный контраст $K_i$

```yaml
A_identity_and_status:
  relation_id: R02
  relation_name: Pythagorean Circle Area Additivity & Incircle Contrast
  relation_subtype: JOINT_INVARIANT
  mathematical_status: PROVEN
  verification_status: NUMERICALLY_VERIFIED
  canonical_frame: CANONICAL_OPPOSITE_SIDE_V1
  version: "1.0.0"

B_mathematical_core:
  canonical_statement: >
    Area(K_a) + Area(K_b) = Area(K_c)  AND
    Area(K_a) + Area(K_b) - Area(K_c) - Area(K_i) = -Area(K_i) = -pi * r^2 < 0
  equivalent_forms:
    - "Area(K_a)/Area(K_c) + Area(K_b)/Area(K_c) = 1"
    - "(Area(K_a) + Area(K_b) - Area(K_c) - Area(K_i)) / Area(K_c) = -(1 + t - sqrt(1 + t^2))^2 / (1 + t^2)"
  analytical_derivation: >
    Из F01 (c^2 = a_c^2 + b_c^2) и определений площадей кругов (F14–F16: Area(K_x) = pi*s_x^2/4)
    умножение на pi/4 даёт Area(K_a) + Area(K_b) = Area(K_c). Поскольку по F06 при a_c, b_c > 0
    радиус r = a_c*b_c/(a_c+b_c+c) > 0, вычитание Area(K_i) = pi*r^2 > 0 оставляет строго
    отрицательную невязку -Area(K_i) < 0, что прямо опровергает гипотезу Area(K_a)+Area(K_b)=Area(K_c)+Area(K_i).
  domain_of_validity: "Евклидов прямоугольный треугольник: (a_c, b_c) in R_{>0}^2, gamma = 90 deg"

C_connected_entities:
  f_anchors: [F01, F06, F11, F12, F13, F14, F15, F16]
  upstream_r_dependencies: []
  coupled_subsystems: [ExteriorSquares, SquareCircles, Incircle]
  symbol_mapping:
    Area_Ka: "circleKa.area"
    Area_Kb: "circleKb.area"
    Area_Kc: "circleKc.area"
    Area_Ki: "incircleKi.area"

D_structural_coupling:
  coupling_nature: "Прямое квадратичное сохранение площади трёх внешних кругов vs строгий отрицательный дефицит при включении K_i"
  residual_or_measure: "areaMinusAll = areaKa + areaKb - areaKc - areaKi"
  sign_and_bounds: "areaMinusAll = -Area(K_i) < 0; нормированный контраст принадлежит [-(3 - 2*sqrt(2)), 0)"

E_parameter_space_behavior:
  shape_dependence_t: "Тождество выполняется при любом t > 0; нормированный дефект -Area(K_i)/Area(K_c) экстремален при t = 1"
  scale_dependence_lambda: "Однородность степени 2: Area(K_x(t, lambda)) = lambda^2 * Area(K_x(t, 1))"
  critical_points_and_limits: "Глобальный минимум нормированного дефекта равен -(3 - 2*sqrt(2)) ~= -0.171573 при t=1; стремится к 0 при t->0+, +inf"

F_verification_contract:
  source_implementations:
    - "src/canonical/canonicalFourCircles.ts"
    - "src/math/FourCirclesModel.ts"
  runtime_validators:
    - "src/canonical/canonicalValidators.ts (pythagorean_circle_areas, area_non_equality_contrast, tol = 1e-9)"
    - "src/math/FourCirclesValidators.ts (pythagorean_circle_areas, area_non_equality_contrast, tol = 1e-9)"
  test_evidence:
    - "src/tests/geometry.test.ts"
    - "src/tests/canonical/test01_controlTriangles.canonical.test.ts"
    - "src/tests/frRelations.test.ts"
  numerical_stability_notes: >
    При экстремальной асимметрии, например (1, 100), Area(K_c) ~= 7854.76 на 4 порядка больше Area(K_i) ~= 0.7776,
    из-за чего прямая разность areaKa + areaKb - areaKc - areaKi имеет шаг float64 ULP ~1.819e-12 относительно -Area(K_i).

G_traceability:
  legacy_registry_aliases: ["PCL-C11", "PCL-E17", "F-006 (Sec. 7 & 15)"]
  epistemic_notes: >
    Явно фиксирует статус REFUTED для прямого равенства площадей Area(K_a)+Area(K_b)=Area(K_c)+Area(K_i);
    сбалансированное равенство с участием K_i требует квадратных корней (R01).
```

## Дедуктивное обоснование и контрольные проверки

$$\operatorname{Area}(K_a) + \operatorname{Area}(K_b) = \frac{\pi}{4}(a_{\text{c}}^2 + b_{\text{c}}^2) = \frac{\pi c^2}{4} = \operatorname{Area}(K_c),$$
$$\operatorname{Area}(K_a) + \operatorname{Area}(K_b) - \operatorname{Area}(K_c) - \operatorname{Area}(K_i) = -\operatorname{Area}(K_i) = -\pi r^2 < 0.$$

- **Треугольник $(3, 4, 5)$, $r=1$:** `areaSumLegs = 25*pi/4`, `areaMinusAll = -pi = -3.141592653589793` (`absErr = 0`).
- **Треугольник $(5, 12, 13)$, $r=2$:** `areaSumLegs = 169*pi/4`, `areaMinusAll = -4*pi = -12.566370614359172` (`absErr = 0`).

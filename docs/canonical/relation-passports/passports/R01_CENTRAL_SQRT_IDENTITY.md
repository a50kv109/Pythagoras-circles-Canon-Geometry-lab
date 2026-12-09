# Relation Passport: R01 — Центральное корневое тождество четырёх окружностей

```yaml
A_identity_and_status:
  relation_id: R01
  relation_name: Central Four-Circle Square-Root Identity
  relation_subtype: JOINT_INVARIANT
  mathematical_status: PROVEN
  verification_status: NUMERICALLY_VERIFIED
  canonical_frame: CANONICAL_OPPOSITE_SIDE_V1
  version: "1.0.0"

B_mathematical_core:
  canonical_statement: >
    sqrt(Area(K_a)) + sqrt(Area(K_b)) = sqrt(Area(K_c)) + sqrt(Area(K_i))
  equivalent_forms:
    - "(sqrt(pi)/2) * a_c + (sqrt(pi)/2) * b_c = (sqrt(pi)/2) * c + sqrt(pi) * r"
    - "a_c + b_c = c + 2 * r"
  analytical_derivation: >
    Из F14–F16 имеем Area(K_a) = pi*a_c^2/4, Area(K_b) = pi*b_c^2/4, Area(K_c) = pi*c^2/4,
    а Area(K_i) = pi*r^2. При a_c, b_c, c, r > 0 извлечение арифметических квадратных корней даёт
    sqrt(Area(K_x)) = (sqrt(pi)/2)*s_x и sqrt(Area(K_i)) = sqrt(pi)*r. Подстановка тождества
    r = (a_c + b_c - c)/2 из F06 даёт sqrt(Area(K_c)) + sqrt(Area(K_i)) =
    (sqrt(pi)/2)*(c + a_c + b_c - c) = (sqrt(pi)/2)*(a_c + b_c) = sqrt(Area(K_a)) + sqrt(Area(K_b)).
  domain_of_validity: "Евклидов прямоугольный треугольник: (a_c, b_c) in R_{>0}^2, gamma = 90 deg"

C_connected_entities:
  f_anchors: [F01, F06, F14, F15, F16]
  upstream_r_dependencies: []
  coupled_subsystems: [SquareCircles, Incircle, RightTriangle]
  symbol_mapping:
    Area_Ka: "circleKa.area (Canon) / circleB.area (Legacy OB)"
    Area_Kb: "circleKb.area (Canon) / circleA.area (Legacy OA)"
    Area_Kc: "circleKc.area (Canon) / circleC.area (Legacy AB)"
    Area_Ki: "incircleKi.area (Canon) / incircle.area (Legacy)"

D_structural_coupling:
  coupling_nature: "Аддитивный баланс линейно-корневых мер четырёх окружностей, переводящий квадратичные площади в линейное пространство длин"
  residual_or_measure: "identityResidualAbs = |sqrtSumLegs - sqrtSumHypAndIn|"
  sign_and_bounds: "Тождественный нулевой дисбаланс (residual = 0) для любых a_c, b_c > 0"

E_parameter_space_behavior:
  shape_dependence_t: "Инвариантное уравнение: выполняется тождественно при любом t = b_leg/a_leg = 1/rho > 0"
  scale_dependence_lambda: "Однородность степени 1: sqrt(Area(K_x(t, lambda))) = lambda * sqrt(Area(K_x(t, 1)))"
  critical_points_and_limits: "При t=1 обе суммы равны sqrt(pi)*a_c; при t->0+ сумма стремится к (sqrt(pi)/2)*b_c"

F_verification_contract:
  source_implementations:
    - "src/canonical/canonicalFourCircles.ts"
    - "src/math/FourCirclesModel.ts"
  runtime_validators:
    - "src/canonical/canonicalValidators.ts (central_sqrt_identity, tol = 1e-9)"
    - "src/math/FourCirclesValidators.ts (central_sqrt_identity, tol = 1e-9)"
  test_evidence:
    - "src/tests/geometry.test.ts"
    - "src/tests/canonical/test01_controlTriangles.canonical.test.ts"
    - "src/tests/frRelations.test.ts"
  numerical_stability_notes: >
    sqrtArea вычисляется линейно как (sqrt(pi)/2)*s без промежуточного возведения в квадрат;
    в 10 тестовых конфигурациях frRelations.test.ts относительная невязка не превышает 1.6e-16.

G_traceability:
  legacy_registry_aliases: ["PCL-E16", "F-006"]
  epistemic_notes: >
    Это выводимое тождество для плоских прямоугольных треугольников (эквивалентно a+b=c+2r),
    а не произвольное равенство самих площадей (см. R02). Не переносится без поправки на непрямоугольные треугольники.
```

## Дедуктивное обоснование и контрольные проверки

$$\sqrt{\operatorname{Area}(K_a)} + \sqrt{\operatorname{Area}(K_b)} = \frac{\sqrt{\pi}}{2}(a_{\text{c}} + b_{\text{c}}) = \frac{\sqrt{\pi}}{2}(c + 2r) = \sqrt{\operatorname{Area}(K_c)} + \sqrt{\operatorname{Area}(K_i)}.$$

- **Треугольник $(3, 4, 5)$, $r=1$:** $\frac{3+4}{2}\sqrt{\pi} = \frac{7}{2}\sqrt{\pi} = \frac{5}{2}\sqrt{\pi} + \sqrt{\pi}$ (`relErr = 1.432e-16`).
- **Треугольник $(5, 12, 13)$, $r=2$:** $\frac{5+12}{2}\sqrt{\pi} = \frac{17}{2}\sqrt{\pi} = \frac{13}{2}\sqrt{\pi} + 2\sqrt{\pi}$ (`relErr = 0`).

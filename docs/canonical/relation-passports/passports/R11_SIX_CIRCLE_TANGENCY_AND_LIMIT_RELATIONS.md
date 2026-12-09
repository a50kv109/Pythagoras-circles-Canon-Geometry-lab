# Relation Passport: R11 — Связность шести окружностей: $K_A^*, K_B^*$ и $K_i$

```yaml
A_identity_and_status:
  relation_id: R11
  relation_name: Six-Circle Relations (Inscribed Corner Circles K_A*, K_B* & Incircle K_i)
  relation_subtype: FUNCTIONAL_RELATION
  mathematical_status: PROVEN
  verification_status: NUMERICALLY_VERIFIED
  canonical_frame: CANONICAL_OPPOSITE_SIDE_V1
  version: "1.0.0"
  epistemic_breakdown:
    radii_and_tangency_formulas: "PROVEN / NUMERICALLY_VERIFIED"
    asymptotic_sum_ratio_limit: "ANALYTICALLY_VERIFIED / NUMERICALLY_VERIFIED"
    universal_six_circle_invariant: "HYPOTHESIS / UNVERIFIED"
    naive_constant_sum_ratio_1: "REFUTED"

B_mathematical_core:
  canonical_statement: >
    rho_A = r * (1 - sin(A/2)) / (1 + sin(A/2)),
    rho_B = r * (1 - sin(B/2)) / (1 + sin(B/2)),
    ||I - C_A|| = r + rho_A,  ||I - C_B|| = r + rho_B,
    lim_{t -> 0+} (rho_A + rho_B)/r = lim_{t -> +inf} (rho_A + rho_B)/r = 4 - 2*sqrt(2)
  equivalent_forms:
    - "В legacy-коде SixCircleRelations.ts: cos(A) = a_leg/c => sin(A/2) = sqrt((c - a_leg)/(2c)), sin(B/2) = sqrt((c - b_leg)/(2c))"
    - "(r - rho_A) / sin(A/2) = r + rho_A"
    - "rho_A/r = ((1 - sin(A/2))/cos(A/2))^2 = tan^2(pi/4 - A/4)"
  analytical_derivation: >
    Центр C_A дополнительной внутренней окружности K_A* лежит на биссектрисе угла A на расстоянии
    rho_A/sin(A/2) от вершины A, а инцентр I лежит на той же биссектрисе на расстоянии r/sin(A/2).
    Условие внешнего касания K_A* и K_i (||I - C_A|| = r + rho_A) даёт (r - rho_A)/sin(A/2) = r + rho_A,
    откуда однозначно следует rho_A = r*(1 - sin(A/2))/(1 + sin(A/2)). Аналогично для K_B*. При A -> 0+ и B -> pi/2:
    sin(A/2) -> 0 (rho_A/r -> 1), sin(B/2) -> 1/sqrt(2), откуда (rho_A + rho_B)/r -> 1 + (1 - 1/sqrt(2))/(1 + 1/sqrt(2)) = 4 - 2*sqrt(2).
  domain_of_validity: "Евклидов прямоугольный треугольник: (a, b) in R_{>0}^2"

C_connected_entities:
  f_anchors: [F01, F05, F06]
  upstream_r_dependencies: [R06]
  coupled_subsystems: [SixCircleRelations, Incircle, RightTriangle]
  symbol_mapping:
    rhoA: "calculateSixCircleRelationsExplicit(a_leg, b_leg).rhoA"
    rhoB: "calculateSixCircleRelationsExplicit(a_leg, b_leg).rhoB"
    centerA: "centerA (на биссектрисе A)"
    centerB: "centerB (на биссектрисе B)"

D_structural_coupling:
  coupling_nature: "Связность двух новых угловых окружностей K_A*, K_B* с вписанной окружностью K_i через условия касания и биссектрисы"
  residual_or_measure: "tangencyResidual = | ||I - C_A|| - (r + rho_A) |; sumRatio = (rho_A + rho_B)/r"
  sign_and_bounds: "0 < rho_A, rho_B < r; (rho_A + rho_B)/r НЕ является константой (варьирует от ~0.89293 при t=1 до 4 - 2*sqrt(2) ~= 1.17157)"

E_parameter_space_behavior:
  shape_dependence_t: "Безразмерные отношения rho_A/r, rho_B/r, (rho_A+rho_B)/r и (Area(K_A*)+Area(K_B*))/Area(K_c) зависят только от t"
  scale_dependence_lambda: "rho_A, rho_B однородны степени 1; Area(K_A*), Area(K_B*) — степени 2; отношения к r или K_c — степени 0"
  critical_points_and_limits: "При t=1: (rho_A+rho_B)/r ~= 0.89293; при t -> 0+ или t -> +inf: (rho_A+rho_B)/r -> 4 - 2*sqrt(2) ~= 1.17157"

F_verification_contract:
  source_implementations:
    - "src/math/SixCircleRelations.ts"
    - "src/math/SixCircleRelationsModel.ts"
  runtime_validators:
    - "src/math/SixCircleRelationsModel.ts (tangency checks to legs, hypotenuse, and incircle K_i)"
  test_evidence:
    - "src/tests/sixCircleRelations.test.ts"
    - "src/tests/frRelations.test.ts"
  numerical_stability_notes: >
    Модуль src/math/SixCircleRelations.ts использует legacy-конвенцию (a = vertical OA, b = horizontal OB);
    в frRelations.test.ts подтверждено изменение (rho_A+rho_B)/r и сходимость при (1e5, 1) до relErr < 1e-4.

G_traceability:
  legacy_registry_aliases: ["PCL-D12", "PCL-D13", "docs/research/SIX_CIRCLE_RELATIONS.md"]
  epistemic_notes: >
    Строгое эпистемическое разграничение: формулы радиусов rho_A, rho_B и тройного касания имеют статус PROVEN;
    предел 4-2*sqrt(2) — ANALYTICALLY_VERIFIED; гипотеза о константности (rho_A+rho_B)/r = 1 имеет статус REFUTED;
    поиск единого универсального инварианта шести окружностей остаётся в статусе HYPOTHESIS.
```

## Дедуктивное обоснование и контрольные проверки

$$\frac{r - \rho_A}{r + \rho_A} = \sin\frac{A}{2} \implies \rho_A = r\,\frac{1 - \sin(A/2)}{1 + \sin(A/2)}, \qquad \lim_{t\to 0^+}\frac{\rho_A+\rho_B}{r} = 1 + \frac{1 - 1/\sqrt{2}}{1 + 1/\sqrt{2}} = 4 - 2\sqrt{2}.$$

- **$(4, 4, 4\sqrt{2})$:** $r = 1.17157$, $(\rho_A+\rho_B)/r = 0.89293$.
- **$(4, 3, 5)$:** $r = 1$, $\rho_A = 0.51949$, $\rho_B = 0.38197$, $(\rho_A+\rho_B)/r = 0.90146$.
- **$(12, 5, 13)$:** $r = 2$, $\rho_A = 1.34416$, $\rho_B = 0.57284$, $(\rho_A+\rho_B)/r = 0.95850$.
- **$(24, 7, 25)$:** $r = 3$, $\rho_A = 2.25660$, $\rho_B = 0.75000$, $(\rho_A+\rho_B)/r = 1.00220$.
- **$(10^5, 1)$:** $(\rho_A+\rho_B)/r = 1.171565 \to 4 - 2\sqrt{2} \approx 1.171573$.

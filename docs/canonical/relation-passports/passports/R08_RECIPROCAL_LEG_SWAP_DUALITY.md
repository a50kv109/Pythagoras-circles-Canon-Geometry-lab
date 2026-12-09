# Relation Passport: R08 — Реципрокная дуальность перестановки катетов ($t \leftrightarrow 1/t$)

```yaml
A_identity_and_status:
  relation_id: R08
  relation_name: Reciprocal Leg-Swap Spectral Duality
  relation_subtype: FUNCTIONAL_RELATION
  mathematical_status: PROVEN
  verification_status: NUMERICALLY_VERIFIED
  canonical_frame: CANONICAL_OPPOSITE_SIDE_V1
  version: "1.0.0"

B_mathematical_core:
  canonical_statement: >
    f_a(1/rho) = f_b(rho),  f_b(1/rho) = f_a(rho),
    f_i(1/rho) = f_i(rho),  f_c(1/rho) = f_c(rho),  f_o(1/rho) = f_o(rho)
  equivalent_forms:
    - "В логарифмической координате u = log10(t): f_a(-u) = f_b(u), f_i(-u) = f_i(u)"
    - "Area(K_i(1/t))/Area(K_c(1/t)) = Area(K_i(t))/Area(K_c(t))"
  analytical_derivation: >
    Замена t -> 1/t (соответствующая перестановке катетов a <-> b и отражению u -> -u на логарифмической
    оси) переводит 1/(1 + (1/t)^2) в t^2/(1 + t^2), т.е. меняет местами кривые K_a/K_c и K_b/K_c.
    Для вписанной окружности умножение числителя и знаменателя (1 + 1/t - sqrt(1 + 1/t^2)) / sqrt(1 + 1/t^2)
    на t > 0 даёт (t + 1 - sqrt(t^2 + 1)) / sqrt(t^2 + 1) = R_i(t)/R_c(t), доказывая чётную
    зеркальную симметрию кривой K_i/K_c относительно точки t = 1 (u = 0).
  domain_of_validity: "rho = t in (0, +inf)"

C_connected_entities:
  f_anchors: []
  upstream_r_dependencies: [R06, R07]
  coupled_subsystems: [SpectralModel, SquareCircles, Incircle, ThalesCircumcircle]
  symbol_mapping:
    f_a: "evaluateParametricFourCircles(t).areas.Ka (runtime) / areaRatiosToKc.Kb (Canon)"
    f_b: "evaluateParametricFourCircles(t).areas.Kb (runtime) / areaRatiosToKc.Ka (Canon)"
    f_i: "evaluateParametricFourCircles(t).areas.Ki"

D_structural_coupling:
  coupling_nature: "Инволюционная симметрия спектральных кривых при замене формы t <-> 1/t"
  residual_or_measure: "max {|f_a(1/t) - f_b(t)|, |f_i(1/t) - f_i(t)|}"
  sign_and_bounds: "Точное равенство на всём луче t > 0; ось симметрии в точке t = 1 (u = 0)"

E_parameter_space_behavior:
  shape_dependence_t: "Инволюция t -> 1/t на пространстве форм"
  scale_dependence_lambda: "Не зависит от масштаба lambda > 0 (deg_lambda = 0)"
  critical_points_and_limits: "Неподвижная точка симметрии t = 1: f_a(1) = f_b(1) = 1/2"

F_verification_contract:
  source_implementations:
    - "src/math/FourCirclesSpectralAnalysis.ts"
    - "src/canonical/canonicalFourCircles.ts"
  runtime_validators:
    - "src/tests/geometry.test.ts (Section 2, 6, 7 symmetry checks)"
  test_evidence:
    - "src/tests/geometry.test.ts"
    - "src/tests/frRelations.test.ts"
  numerical_stability_notes: >
    В логарифмическом масштабе спектральной панели выбор симметричной сетки с инъекцией t = 1 гарантирует
    идеальную визуальную и числовую зеркальность; в frRelations.test.ts relErr < 1e-12 на всех парах (t, 1/t).

G_traceability:
  legacy_registry_aliases: ["PCL-F22"]
  epistemic_notes: >
    Объясняет двойственность пределов в R13: хвост t -> +inf получается из t -> 0+ заменой t на 1/t.
```

## Дедуктивное обоснование и контрольные проверки

$$\frac{K_a(1/t)}{K_c(1/t)} = \frac{1}{1 + t^{-2}} = \frac{t^2}{1+t^2} = \frac{K_b(t)}{K_c(t)}, \qquad \frac{R_i(1/t)}{R_c(1/t)} = \frac{1 + 1/t - \sqrt{1+1/t^2}}{\sqrt{1+1/t^2}}\cdot\frac{t}{t} = \frac{R_i(t)}{R_c(t)}.$$

- Проверено в `frRelations.test.ts` на всех 11 парах $t \leftrightarrow 1/t$ от `0.001` до `1000` (`relErr < 1e-12`).

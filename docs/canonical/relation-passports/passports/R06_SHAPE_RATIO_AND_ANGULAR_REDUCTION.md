# Relation Passport: R06 — Коэффициент формы и угловая редукция $(a, b) \mapsto \rho / t$

```yaml
A_identity_and_status:
  relation_id: R06
  relation_name: Dimensionless Shape Ratio & Angular Reduction
  relation_subtype: PARAMETRIC_COEFFICIENT
  mathematical_status: PROVEN
  verification_status: NUMERICALLY_VERIFIED
  canonical_frame: CANONICAL_OPPOSITE_SIDE_V1
  version: "1.0.0"

B_mathematical_core:
  canonical_statement: >
    rho = a_c / b_c = tan(alpha) === t = b_leg / a_leg,  alpha + beta = 90 deg = pi/2
  equivalent_forms:
    - "cos(alpha) = b_c / c = 1 / sqrt(1 + rho^2),  sin(alpha) = a_c / c = rho / sqrt(1 + rho^2)"
    - "alpha = atan2(a_c, b_c),  beta = atan2(b_c, a_c) = pi/2 - alpha"
  analytical_derivation: >
    В ортонормированном треугольнике с прямым углом при C=(0,0), катетом BC = a_c (напротив угла alpha при A)
    и катетом AC = b_c (напротив угла beta при B) определение тангенса даёт tan(alpha) = a_c / b_c = rho,
    tan(beta) = b_c / a_c = 1/rho, а сумма острых углов равна 90 градусам. При делении обеих компонент
    (a_c, b_c) на опорный катет b_c пространство конфигураций (a_c, b_c) in R_{>0}^2 редуцируется к
    одномерному классу подобия, полностью параметризованному числом rho > 0 (совпадающим с runtime t = b_leg/a_leg).
  domain_of_validity: "Евклидов прямоугольный треугольник: (a_c, b_c) in R_{>0}^2, rho in (0, +inf)"

C_connected_entities:
  f_anchors: [F01, F03, F19]
  upstream_r_dependencies: []
  coupled_subsystems: [RightTriangle, SpectralModel, CanonicalModel]
  symbol_mapping:
    rho: "triangle.shapeRatio (Canon)"
    t: "b / a (Runtime Legacy in FourCirclesSpectralAnalysis.ts)"
    alpha: "triangle.angleAlphaRad / angleAlphaDeg"
    beta: "triangle.angleBetaRad / angleBetaDeg"

D_structural_coupling:
  coupling_nature: "Редукция 2D-пространства катетов (a, b) в 1D-пространство формы и острых углов прямоугольного треугольника"
  residual_or_measure: "delta_R06 = |tan(alpha) - rho| / rho"
  sign_and_bounds: "rho > 0; alpha, beta in (0, 90 deg); alpha + beta = 90 deg"

E_parameter_space_behavior:
  shape_dependence_t: "Определяет саму координату формы rho === t"
  scale_dependence_lambda: "Инвариант гомотетии (deg_lambda = 0): (lambda * a_c) / (lambda * b_c) = a_c / b_c"
  critical_points_and_limits: "При rho = t = 1: alpha = beta = 45 deg; при t -> 0+: alpha -> 0; при t -> +inf: alpha -> 90 deg"

F_verification_contract:
  source_implementations:
    - "src/canonical/canonicalFourCircles.ts"
    - "src/canonical/semanticContract.ts"
    - "src/math/FourCirclesSpectralAnalysis.ts"
    - "src/math/RightTriangle.ts"
  runtime_validators:
    - "src/canonical/legacyMapping.ts (verifyLegacyToCanonicalMapping)"
  test_evidence:
    - "src/tests/canonical/semanticContract.canonical.test.ts"
    - "src/tests/geometry.test.ts"
    - "src/tests/frRelations.test.ts"
  numerical_stability_notes: >
    В функции Math.tan(Math.atan2(rho, 1)) при больших rho (например, 1e4) ошибка округления atan2 вблизи pi/2
    усиливается производной sec^2(alpha) = 1 + rho^2 (~1e8), давая relErr = 9.46e-13 (см. R13).

G_traceability:
  legacy_registry_aliases: ["F19", "PCL-F18", "F-007 (angular part)"]
  epistemic_notes: >
    Отделён от тривиальных констант и перенесён из смешанного паспорта F19 как системный параметр формы.
```

## Дедуктивное обоснование и контрольные проверки

$$\rho = \frac{a_{\text{c}}}{b_{\text{c}}} = \frac{b_{\text{leg}}}{a_{\text{leg}}} = t = \tan\alpha, \qquad \alpha + \beta = 90^\circ.$$

- **Треугольник $(3, 4, 5)$:** $\rho = 0.75 = \tan\alpha$, `relErr = 0`.
- **Асимметрия $(100, 1)$:** $\rho = 100$, `tan(alpha) = 100.00000000000101`, `relErr = 1.009e-14`.

# Relation Passport: R07 — Нормированные спектральные кривые 4+1 окружностей

```yaml
A_identity_and_status:
  relation_id: R07
  relation_name: Normalized Spectral Ratio Curves of Four+One Circles
  relation_subtype: FUNCTIONAL_RELATION
  mathematical_status: PROVEN
  verification_status: NUMERICALLY_VERIFIED
  canonical_frame: CANONICAL_OPPOSITE_SIDE_V1
  version: "1.0.0"

B_mathematical_core:
  canonical_statement: >
    Area(K_a)/Area(K_c) = rho^2 / (1 + rho^2),
    Area(K_b)/Area(K_c) = 1 / (1 + rho^2),
    Area(K_i)/Area(K_c) = (1 + rho - sqrt(1 + rho^2))^2 / (1 + rho^2),
    Area(K_o)/Area(K_c) = 1  AND  C_x/C_c === R_x/R_c === D_x/D_c = sqrt(Area(K_x)/Area(K_c))
  equivalent_forms:
    - "В runtime-параметре t = b_leg/a_leg === rho: Ka_leg/Kc = 1/(1+t^2), Kb_leg/Kc = t^2/(1+t^2), Ki/Kc = (1+t-sqrt(1+t^2))^2/(1+t^2)"
    - "R_o(t)/c(t) = 1/2, D_o(t)/c(t) = 1, L_o(t)/L_c(t) = 1"
  analytical_derivation: >
    По однородности степеней 1 и 2 нормировка всех мер к K_c (или R_c) сокращает масштабную переменную.
    В runtime-нормировке a_leg = 1, b_leg = t имеем c(t) = sqrt(1 + t^2) и r(t) = (1 + t - sqrt(1+t^2))/2.
    Подстановка в Area(K_x) = pi*s_x^2/4 и Area(K_i) = pi*r^2 даёт замкнутые рационально-иррациональные
    спектральные функции одного параметра t. В линейных нормированных мерах (радиус, диаметр, длина окружности)
    множители 2 и 2*pi сокращаются, поэтому все три семейства кривых совпадают тождественно.
  domain_of_validity: "rho = t in (0, +inf), евклидовы прямоугольные треугольники"

C_connected_entities:
  f_anchors: [F06, F14, F15, F16, F17]
  upstream_r_dependencies: [R06]
  coupled_subsystems: [SquareCircles, Incircle, ThalesCircumcircle, SpectralModel]
  symbol_mapping:
    Area_ratio: "evaluateParametricFourCircles(t).areas / evaluateCanonicalSpectralByShapeRatio(rho).areaRatiosToKc"
    Linear_ratio: "radii / diameters / perimeters"
    Thales_norm: "thalesNorm.{KoOverKc, RoOverC}"

D_structural_coupling:
  coupling_nature: "Функциональная спектральная зависимость всех 5 окружностей от единственного параметра формы и схлопывание линейных семейств"
  residual_or_measure: "max |actualRatio - closedFormRatio|; max |radii[x] - perimeters[x]|"
  sign_and_bounds: "Все отношения лежат в (0, 1]; Ka/Kc + Kb/Kc = 1; Ki/Kc <= 3 - 2*sqrt(2)"

E_parameter_space_behavior:
  shape_dependence_t: "Зависит исключительно от t (за исключением константного спектра Фалеса Ko/Kc = 1)"
  scale_dependence_lambda: "Полностью инвариантно к гомотетии lambda > 0 (deg_lambda = 0)"
  critical_points_and_limits: "При t=1: Ka/Kc = Kb/Kc = 1/2, Ki/Kc = 3 - 2*sqrt(2); при t -> 0+: Ka_leg/Kc -> 1, Kb_leg/Kc -> 0, Ki/Kc -> 0"

F_verification_contract:
  source_implementations:
    - "src/math/FourCirclesSpectralAnalysis.ts"
    - "src/canonical/canonicalFourCircles.ts"
    - "src/canonical/semanticContract.ts"
  runtime_validators:
    - "src/math/FourCirclesValidators.ts (pythagorean_circle_areas)"
  test_evidence:
    - "src/tests/geometry.test.ts"
    - "src/tests/canonical/semanticContract.canonical.test.ts"
    - "src/tests/frRelations.test.ts"
  numerical_stability_notes: >
    Использование calculateFourCircles(1, t) и calculateCanonicalFourCircles(rho, 1) обеспечивает бесвычитательное
    вычисление r; в frRelations.test.ts 11 значений t от 0.001 до 1000 сходятся с relErr < 1e-12.

G_traceability:
  legacy_registry_aliases: ["PCL-F19", "PCL-F20", "PCL-F21", "PCL-G29", "F-007"]
  epistemic_notes: >
    Не путать с абсолютным ростом K_o*(t) = pi*(1+t^2)/4 при фиксированном катете a=1, где зависит длина гипотенузы.
```

## Дедуктивное обоснование и контрольные проверки

$$\frac{K_a(t)}{K_c(t)} + \frac{K_b(t)}{K_c(t)} = \frac{1}{1+t^2} + \frac{t^2}{1+t^2} = 1, \qquad \frac{C_x(t)}{C_c(t)} \equiv \frac{R_x(t)}{R_c(t)} \equiv \frac{D_x(t)}{D_c(t)}.$$

- Проверено на сетке $t \in \{0.001, 0.01, 0.1, 0.25, 0.5, 1, 2, 4, 10, 100, 1000\}$ в `frRelations.test.ts` и `geometry.test.ts` (`relErr < 1e-12`).

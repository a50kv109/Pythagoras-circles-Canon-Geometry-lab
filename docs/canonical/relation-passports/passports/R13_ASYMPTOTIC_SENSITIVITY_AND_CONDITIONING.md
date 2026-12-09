# Relation Passport: R13 — Асимптотическая чувствительность и численная обусловленность

```yaml
A_identity_and_status:
  relation_id: R13
  relation_name: Asymptotic Degeneration Sensitivity & IEEE-754 Conditioning Law
  relation_subtype: SENSITIVITY_RELATION
  mathematical_status: ANALYTICALLY_VERIFIED
  verification_status: NUMERICALLY_VERIFIED
  canonical_frame: CANONICAL_OPPOSITE_SIDE_V1
  version: "1.0.0"

B_mathematical_core:
  canonical_statement: >
    При t -> 0+: r/c = t/2 - t^2/4 + O(t^3) ~ t/2,  R_i/R_c = 2r/c = t - t^2/2 + O(t^3) ~ t,
    Area(K_i)/Area(K_c) = (2r/c)^2 = t^2 - t^3 + O(t^4) ~ t^2 (ведущий коэффициент равен 1);
    При t -> +inf: Area(K_i)/Area(K_c) ~ t^{-2};
    При t = 1: d(Area(K_i)/Area(K_c))/dt = 0;
    Обусловленность: cond(tan(atan2(rho, 1))) ~ rho, потеря разрядов в (a+b-c)/2 при t -> 0+,
    и ULP-предел в прямой разности areaKa + areaKb - areaKc - areaKi при сильной асимметрии.
  equivalent_forms:
    - "r(t) = (1 + t - sqrt(1+t^2))/2 = t/2 - t^2/4 + t^4/16 + O(t^6)"
    - "(Area(K_i)/Area(K_c)) / t^2 = 1 - t + O(t^2) -> 1 (не 4!)"
  analytical_derivation: >
    При нормировке (1, t) гипотенуза c = sqrt(1+t^2) = 1 + t^2/2 - t^4/8 + O(t^6). Подстановка в r = (1+t-c)/2
    даёт r = t/2 - t^2/4 + t^4/16 + O(t^6). Деление на c = 1 + t^2/2 + O(t^4) даёт r/c = t/2 - t^2/4 + O(t^3).
    Так как R_c = c/2, имеем R_i/R_c = 2r/c = t - t^2/2 + O(t^3), а возведение в квадрат даёт
    Area(K_i)/Area(K_c) = t^2 - t^3 + O(t^4) ~ t^2 (в раннем аудите ошибочно фигурировало 4*t^2 — исправлено).
    Второй хвост t -> +inf следует по дуальности R08 (t <-> 1/t). В точке t=1 производная равна нулю по R09.
    В вычислениях float64 форма (a+b-c)/2 теряет >6 десятичных знаков при t=1e-8 (relErr = 1.077e-9), тогда как
    бесвычитательная (a/(a+b+c))*b совпадает с рядом до машинного нуля. При больших rho функция tan(atan2(rho,1))
    имеет число обусловленности ~sec^2(alpha)/rho ~= rho (relErr = 9.46e-13 при rho = 1e4).
  domain_of_validity: "t -> 0+, t = 1, t -> +inf; арифметика IEEE-754 float64"

C_connected_entities:
  f_anchors: [F01, F06]
  upstream_r_dependencies: [R02, R06, R07, R09]
  coupled_subsystems: [Incircle, SquareCircles, SpectralModel, RightTriangle]
  symbol_mapping:
    cancellationFreeR: "(sideA / perimeter) * sideB in canonicalFourCircles.ts"
    naiveR: "(a + b - c) / 2"
    kiOverKc: "incircleKi.area / circleKc.area"

D_structural_coupling:
  coupling_nature: "Асимптотическое поведение, локальная чувствительность и границы численной устойчивости вычислений"
  residual_or_measure: "(Ki/Kc)/t^2 - (1 - t); relErr(r_naive) vs relErr(r_free); |tan(alpha) - rho|/rho"
  sign_and_bounds: "(Ki/Kc)/t^2 монотонно приближается к 1 снизу при t -> 0+; f'(1) = 0"

E_parameter_space_behavior:
  shape_dependence_t: "Критическая чувствительность к малым и большим t в пространстве форм"
  scale_dependence_lambda: "Асимптотические отношения к K_c инвариантны к lambda; масштабы 1e-6..1e6 проверены отдельно"
  critical_points_and_limits: "t -> 0+: ~ t^2; t = 1: максимум 3 - 2*sqrt(2), f'(1) = 0; t -> +inf: ~ t^(-2)"

F_verification_contract:
  source_implementations:
    - "src/canonical/canonicalFourCircles.ts"
    - "src/math/FourCirclesModel.ts"
  runtime_validators:
    - "src/canonical/canonicalValidators.ts"
    - "src/math/FourCirclesValidators.ts"
  test_evidence:
    - "src/tests/canonical/test04_numericalStability.canonical.test.ts"
    - "src/tests/geometry.test.ts"
    - "src/tests/frRelations.test.ts"
  numerical_stability_notes: >
    Зафиксировано на реальных запусках frRelations.test.ts: при t=1e-8 наивная форма (a+b-c)/2 даёт relErr = 1.077e-9,
    бесвычитательная форма — 0; при (1, 100) прямая разность areaMinusAll имеет ULP-сдвиг 1.819e-12 из-за величины Area(K_c).

G_traceability:
  legacy_registry_aliases: ["PCL-D12 (stability)", "PCL-F23 (stationary point)"]
  epistemic_notes: >
    Асимптотика и обусловленность подтверждены аналитическими разложениями и численными прогонами
    (ANALYTICALLY_VERIFIED + NUMERICALLY_VERIFIED); отдельный тест frRelations.test.ts закрыл прежний пробел test04.
```

## Дедуктивное обоснование и контрольные проверки

$$\frac{\operatorname{Area}(K_i)}{\operatorname{Area}(K_c)} = \left(\frac{2r}{c}\right)^2 = t^2 - t^3 + O(t^4) \implies \lim_{t\to 0^+}\frac{\operatorname{Area}(K_i)/\operatorname{Area}(K_c)}{t^2} = 1.$$

| $t$ | $(r/c)/(t/2)$ | $(K_i/K_c)/t^2$ | Отнош. ошибка бесвычитат. $r$ | Отнош. ошибка наивного $(a+b-c)/2$ |
| :---: | :---: | :---: | :---: | :---: |
| `0.01` | `0.9949503787` | `0.9899262561` | `6.250e-12` | `6.239e-12` |
| `0.0001` | `0.9999499950` | `0.9998999925` | `1.355e-16` | `6.871e-14` |
| `1e-8` | `0.9999999950` | **`0.9999999900`** | **`0`** | **`1.077e-9`** |

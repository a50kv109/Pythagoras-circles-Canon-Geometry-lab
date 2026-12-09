# Relation Passport: R10 — Оператор гомотетии $\lambda$ и обратная синхронизация

```yaml
A_identity_and_status:
  relation_id: R10
  relation_name: Homothety Scaling Operator (lambda) & Inverse Shape-Hypotenuse Synchronization
  relation_subtype: SCALING_OPERATOR
  mathematical_status: PROVEN
  verification_status: NUMERICALLY_VERIFIED
  canonical_frame: CANONICAL_OPPOSITE_SIDE_V1
  version: "1.0.0"

B_mathematical_core:
  canonical_statement: >
    M(t, lambda) = lambda^k * M(t, 1):
    k = 0 (безразмерные отношения и углы),
    k = 1 (линейные метрики: a_c, b_c, c, r, R_x, D_x, C_x, P, p, |O_o-O_c|),
    k = 2 (площадные метрики: S, S_A, S_B, S_C, Area(Q_x), Area(K_x));
    обратное отображение (t, c_0) -> (a = c_0/sqrt(1+t^2), b = a*t)
  equivalent_forms:
    - "a(t, lambda) = lambda * a_0,  b(t, lambda) = lambda * b_0,  c(lambda) = lambda * c_0"
    - "В UI-нормировке c_0 = 5: lambda = c / 5"
  analytical_derivation: >
    Гомотетия с положительным коэффициентом lambda > 0 умножает все евклидовы длины и координаты на lambda
    (однородность степени 1), сохраняет все углы и отношения длин (однородность степени 0) и умножает все
    площади на lambda^2 (однородность степени 2). Поэтому все уравнения R01, R02, R03a, R03b, R04, R05 и
    все спектральные отношения R07 сохраняются тождественно вдоль луча lambda in (0, +inf).
  domain_of_validity: "lambda > 0, (a_0, b_0) in R_{>0}^2; для UI-функции legsFromRatioAndHypotenuse неискажённый домен формы t in [1/75, 75]"

C_connected_entities:
  f_anchors: [F01, F02, F03, F04, F05, F06, F07, F08, F09, F10, F11, F12, F13, F14, F15, F16, F17, F18]
  upstream_r_dependencies: [R01, R02, R03b, R04, R05, R07]
  coupled_subsystems: [RightTriangle, ExteriorSquares, SquareCircles, Incircle, ThalesCircumcircle, IncenterPartition, SpectralModel]
  symbol_mapping:
    scaleTriangleGeometry: "src/math/ThalesCircumcircle.ts#scaleTriangleGeometry"
    legsFromRatioAndHypotenuse: "src/math/FourCirclesSpectralAnalysis.ts#legsFromRatioAndHypotenuse"

D_structural_coupling:
  coupling_nature: "Ортогональная к параметру формы t операция гомотетического преобразования полного ансамбля объектов стенда"
  residual_or_measure: "max |scaled.L / (lambda * base.L) - 1|; max |scaled.A / (lambda^2 * base.A) - 1|; |scaledRatio - baseRatio|"
  sign_and_bounds: "lambda > 0; отказ RangeError при lambda <= 0 или !Number.isFinite(lambda)"

E_parameter_space_behavior:
  shape_dependence_t: "Оператор действует при фиксированном t: (t, 1) -> (t, lambda)"
  scale_dependence_lambda: "Порождает саму ось lambda с законами lambda^0, lambda^1, lambda^2"
  critical_points_and_limits: "lambda = 1 (тождественное преобразование); при выходе t за [1/75, 75] legsFromRatioAndHypotenuse насыщается на границах [0.2, 15]"

F_verification_contract:
  source_implementations:
    - "src/math/ThalesCircumcircle.ts"
    - "src/math/FourCirclesSpectralAnalysis.ts"
  runtime_validators:
    - "src/math/inputValidation.ts (strict positive finite guards)"
  test_evidence:
    - "src/tests/geometry.test.ts"
    - "src/tests/adaptiveCoordinates.test.ts"
    - "src/tests/frRelations.test.ts"
  numerical_stability_notes: >
    В frRelations.test.ts проверена однородность степеней 0, 1 и 2 для lambda in [0.001, 1000] (relErr < 1e-12),
    а также подтверждено сохранение t = 50 и отсечка t = 100 к 75 в legsFromRatioAndHypotenuse.

G_traceability:
  legacy_registry_aliases: ["PCL-G30", "PCL-F24", "F-007 (scale decoupling)"]
  epistemic_notes: >
    Строго отличать от R14 (FRAME_MAPPING): гомотетия R10 масштабирует геометрические величины в метрическом
    пространстве, тогда как R14 переиндексирует оси и форматы представлений.
```

## Дедуктивное обоснование и контрольные проверки

$$\mathbf{x}(t, \lambda) = \lambda\,\mathbf{x}(t, 1) \implies \operatorname{Len}(\lambda) = \lambda^1\operatorname{Len}(1),\quad \operatorname{Area}(\lambda) = \lambda^2\operatorname{Area}(1),\quad \frac{K_i(\lambda)}{K_c(\lambda)} = \lambda^0\frac{K_i(1)}{K_c(1)}.$$

- Проверено в `frRelations.test.ts` на $(4, 3)$ при $\lambda \in \{0.001, 0.1, 1, 10, 1000\}$ (`relErr < 1e-12`).

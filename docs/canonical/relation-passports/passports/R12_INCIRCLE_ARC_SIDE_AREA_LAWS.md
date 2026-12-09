# Relation Passport: R12 — Соответствие долей сторон, подтреугольников и дуг $K_i$

```yaml
A_identity_and_status:
  relation_id: R12
  relation_name: Incircle Arc, Subtriangle Area & Side Share Correspondence (Laws L-01 to L-08)
  relation_subtype: CONSTANT_COEFFICIENT
  mathematical_status: PROVEN
  verification_status: NUMERICALLY_VERIFIED
  canonical_frame: CANONICAL_OPPOSITE_SIDE_V1
  version: "1.0.0"
  epistemic_breakdown:
    constant_arc_share_C_and_laws_L01_to_L06_L08: "PROVEN / NUMERICALLY_VERIFIED"
    L07_exact_acute_crossing_roots_34_36_and_55_64: "ANALYTICALLY_VERIFIED / NUMERICALLY_VERIFIED"
    refuted_arc_capacity_limit_Lmax: "REFUTED"
    refuted_arc_equals_area_share: "REFUTED"

B_mathematical_core:
  canonical_statement: >
    w_C^arc = phi_C / 360 deg = 1/4 = const  (CONSTANT_COEFFICIENT);
    w_k^area = S_k / S = s_k / P = w_k^side  (L-01);
    (tan(phi_A/2) - 1)*(tan(phi_B/2) - 1) = 2  (L-04);
    S_a^2 + S_b^2 = S_c^2  (L-05);  S_a + S_b - S_c = r^2  (L-06);  psi_C = 135 deg  (L-08);
    w_k^arc != w_k^area (кроме точечных пересечений L-07)
  equivalent_forms:
    - "phi_A = 180 deg - A,  phi_B = 180 deg - B,  phi_C = 90 deg"
    - "w_A^area : w_B^area : w_C^area = sin(phi_A) : sin(phi_B) : sin(phi_C)  (L-03)"
    - "w_A^area + w_B^area - w_C^area = 2 * w_A^area * w_B^area = r^2 / S"
  analytical_derivation: >
    Радиусы касания к катетам перпендикулярны им и при вершине прямого угла C образуют угол phi_C = 90 deg,
    поэтому доля дуги при прямом угле всегда равна w_C^arc = 90/360 = 1/4. Три подтреугольника разбиения
    имеют общую высоту r, откуда отношение их площадей равно отношению сторон (L-01). Касательные отрезки
    t_A = r*tan(phi_A/2), t_B = r*tan(phi_B/2) при t_A + t_B = c и S_a^2 + S_b^2 = S_c^2 выводят законы L-04..L-06.
    Биссектрисы углов треугольника образуют между собой углы psi_X = 90 deg + X/2 (откуда psi_C = 135 deg, L-08).
    Существование корней L-07 на (0, pi/2) следует по теореме о промежуточном значении (IVT), но сама по себе IVT
    единственность не доказывает; строгая единственность всех 6 пересечений (и отсутствие корней в оставшихся 3 парах)
    доказывается отдельно в docs/audit/EXPERIMENT_06_STRICT_ROOT_AUDIT.md (§6): для одноимённых пар f_{A,A} и f_{B,B} —
    строгой монотонностью на всём (0, pi/2) (f'_{A,A} = -1/(2*pi) - (1+cos(alpha))/D^2 < 0 и f'_{B,B} > 0, откуда корни
    при alpha_1 ~= 55.64 deg и alpha_2 ~= 34.36 deg в каноническом alpha = angle(A), что соответствует beta = 34.36/55.64 в Exp06);
    для перекрёстных пар (B,C) и (A,C) — отсутствием корней на (0, pi/4] и строгой вогнутостью f''_{B,C} < 0 на [pi/4, pi/2];
    для (C,B) и (C,A) — строгой монотонностью и точными рациональными корнями u = tan(alpha/2) in {1/2, 1/3}.
  domain_of_validity: "Евклидов прямоугольный треугольник: (a_c, b_c) in R_{>0}^2, alpha in (0, 90 deg)"

C_connected_entities:
  f_anchors: [F03, F06, F07, F08, F09]
  upstream_r_dependencies: [R03b, R06]
  coupled_subsystems: [Incircle, IncenterPartition, Experiments01_06]
  symbol_mapping:
    arcShareC: "arcSideAreaCorrespondence.ts#arcShareC (= 0.25)"
    laws_L01_L08: "EXPERIMENT06_LAWS_CATALOG in src/math/experiments/arcSideAreaCorrespondence.ts"
    arcDistribution: "src/math/experiments/incircleArcDistribution.ts"

D_structural_coupling:
  coupling_nature: "Сочетание глобальной угловой константы четверти дуги (CONSTANT_COEFFICIENT) и функциональных законов соответствия дуг, сторон и площадей (FUNCTIONAL_RELATION)"
  residual_or_measure: "arcShareC - 0.25; sideAreaShareMaxDiff; sineBridgeMaxDiff; hyperbolicTangentResidual; pythagoreanAreaResidual; areaDefectVsRSquaredDiff"
  sign_and_bounds: "w_C^arc = 0.25 < sqrt(2) - 1 <= w_C^area < 0.5"

E_parameter_space_behavior:
  shape_dependence_t: "w_C^arc = 1/4 и psi_C = 135 deg константны; все доли w_k и углы phi_A, phi_B зависят только от t"
  scale_dependence_lambda: "Доли w_k и углы phi_X, psi_X имеют степень однородности 0; длины дуг L_X — степень 1"
  critical_points_and_limits: "В (3,4,5): w_C^arc = w_A^area = 0.25 (alpha = arctan(3/4)); в (4,3,5): w_C^arc = w_B^area = 0.25; одноимённые корни L-07 при alpha_1 ~= 55.64 deg и alpha_2 ~= 34.36 deg"

F_verification_contract:
  source_implementations:
    - "src/canonical/canonicalFourCircles.ts"
    - "src/math/experiments/arcSideAreaCorrespondence.ts"
    - "src/math/experiments/incircleArcDistribution.ts"
    - "src/math/experiments/arcBasedClassification.ts"
    - "src/math/experiments/arcGeometricValidation.ts"
    - "src/math/experiments/circleFirstClassification.ts"
  runtime_validators:
    - "src/math/experiments/arcSideAreaCorrespondence.ts (BOUNDARY_TOL = 1e-12 checks)"
  test_evidence:
    - "src/tests/experiment01.circleFirst.test.ts"
    - "src/tests/experiment02.arcBased.test.ts"
    - "src/tests/experiment03.geometricValidation.test.ts"
    - "src/tests/experiment04.arcAngle.test.ts"
    - "src/tests/experiment05.incircleArcDistribution.test.ts"
    - "src/tests/experiment06.arcSideArea.test.ts"
    - "src/tests/experiment06.audit.test.ts"
    - "src/tests/canonical/experiment06.strictRootAudit.test.ts"
    - "src/tests/frRelations.test.ts"
  numerical_stability_notes: >
    В src/math/experiments/arcSideAreaCorrespondence.ts:28–45 явно зафиксирован переход между legacy-обозначениями
    Эксп. 01–05 и стандартной противоположно-сторонней нотацией (в Эксп. 06 параметр alphaDeg равен углу B = beta_canon).
    Все невязки < 1e-13; интервальная IEEE-754 локализация корней #1–#4 имеет halfWidth <= 6.68e-13 deg.

G_traceability:
  legacy_registry_aliases: ["F-007 (arc lengths)", "EXPERIMENT06_LAWS_CATALOG (L-01..L-08)"]
  epistemic_notes: >
    Опровергнутые гипотезы «предела ёмкости» L_max = pi*r/2 и тотальной эквивалентности w_k^arc = w_k^area
    фиксируются со статусом REFUTED и не входят в перечень истинных законов.
    Для L-07 существование и единственность всех 6 пересечений доказаны аналитически через строгую монотонность и
    строгую вогнутость (EXPERIMENT_06_STRICT_ROOT_AUDIT.md §6), тогда как числовые десятичные координаты трансцендентных
    корней #1–#4 сохраняют статус NUMERICALLY_VERIFIED / NUMERICALLY_OBSERVED (IEEE-754 вилка без формальной CRlibm/MPFR сертификации).
```

## Дедуктивное обоснование и контрольные проверки

$$w_C^{\text{arc}} = \frac{90^\circ}{360^\circ} = \frac{1}{4}, \qquad \left(\tan\frac{\varphi_A}{2}-1\right)\left(\tan\frac{\varphi_B}{2}-1\right) = 2, \qquad S_a^2 + S_b^2 = S_c^2, \qquad S_a + S_b - S_c = r^2.$$

- Единственность острых корней `L-07` опирается не только на IVT, но и на строгую монотонность $f'_{A,A} < 0$, $f'_{B,B} > 0$, строгую вогнутость $f''_{B,C} < 0$ и алгебраическое решение для $(C,A)$, $(C,B)$ (подробно в [`EXPERIMENT_06_STRICT_ROOT_AUDIT.md`](../../../audit/EXPERIMENT_06_STRICT_ROOT_AUDIT.md), §6).
- Проверено в `experiment01..06`, `experiment06.strictRootAudit.test.ts` и `frRelations.test.ts` (`absErr <= 1e-13`).

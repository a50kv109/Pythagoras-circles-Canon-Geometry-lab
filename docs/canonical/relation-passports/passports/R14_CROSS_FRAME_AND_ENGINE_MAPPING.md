# Relation Passport: R14 — Кросс-фреймовое и кросс-движковое соответствие (`FRAME_MAPPING`)

> **Классификационная граница:** `R14` относится к выделенному адаптерному классу представлений **`FRAME_MAPPING`** (тип ребра `MAPS_FRAME`) и **НЕ** входит в 6 внутренних математических подтипов слоя `R-RELATION` (в частности, не является `SCALING_OPERATOR`).

```yaml
A_identity_and_status:
  relation_id: R14
  relation_name: Cross-Frame & Cross-Engine Isomorphic Representation Mapping (Legacy <-> Canon <-> TPE)
  passport_kind: FRAME_MAPPING
  edge_type: MAPS_FRAME
  mathematical_status: ANALYTICALLY_VERIFIED
  verification_status: NUMERICALLY_VERIFIED
  canonical_frame: CANONICAL_OPPOSITE_SIDE_V1
  source_frames: [LEGACY_LEG_INDEXED, CANONICAL_OPPOSITE_SIDE_V1, TPE_1_1_AND_TGP_1_0]
  version: "1.0.0"

B_mathematical_core:
  canonical_statement: >
    (a_leg, b_leg) <-> (b_c, a_c),  i.e. sideA = |BC| = b_leg,  sideB = |AC| = a_leg;
    O_legacy=(0,0) -> C_canon=(0,0),  A_legacy=(0, a_leg) -> A_canon=(0, sideB),  B_legacy=(b_leg, 0) -> B_canon=(sideA, 0);
    K_a^canon === K_b^legacy,  K_b^canon === K_a^legacy,  S_A^canon === S_B^legacy,  S_B^canon === S_A^legacy;
    TPE (A, B, C) -> Canon (sideA = A, sideB = B, sideC = C) -> Legacy (a_leg = B, b_leg = A)
  equivalent_forms:
    - "rho = sideA / sideB === t = b_leg / a_leg (инвариантность параметра формы и углов alpha, beta)"
    - "Все скалярные инварианты (c, S, P, p, r, Area(K_c), Area(K_i), Area(K_o), R01..R05) сохраняются тождественно"
  analytical_derivation: >
    Оба геометрических фрейма описывают один и тот же прямоугольный треугольник в первом квадранте с вершиной
    прямого угла в (0,0), вершиной A на +Oy и вершиной B на +Ox, различаясь лишь правилом именования катетов:
    Legacy индексирует катеты по положению (a_leg = |OA|, b_leg = |OB|), а Canon/TPE — по противолежащим вершинам
    (sideA = |BC| напротив A, sideB = |AC| напротив B). Поэтому отображение M: (a_leg, b_leg) |-> (b_leg, a_leg)
    является биективной инволюцией (M^2 = id), перестанавливающей индексные пары (K_a <-> K_b, Q_a <-> Q_b, S_A <-> S_B,
    T_a <-> T_b) и полностью сохраняющей геометрическое множество точек и все скалярные инварианты.
  domain_of_validity: "Позитивные конечные конфигурации (a, b) in R_{>0}^2 и валидированные паспорта TPE 1.1.0 / TGP 1.0"

C_connected_entities:
  f_anchors: [F01, F02, F03, F04, F05, F06, F07, F08, F09, F10, F11, F12, F13, F14, F15, F16, F17, F18, F19]
  upstream_r_dependencies: []
  coupled_subsystems: [CanonicalModel, LegacyModel, TPEIntegrationBridge]
  symbol_mapping:
    Legacy_to_Canon: "src/canonical/legacyMapping.ts#mapLegacyToCanonicalFourCircles"
    TPE_to_Canon: "src/integrations/tpe/canonicalMapper.ts#mapPassportToCanon"
    TPE_importer: "src/integrations/tpe/passportImporter.ts#importTrianglePassport"

D_structural_coupling:
  coupling_nature: "Изоморфный перевод координатных и нотационных соглашений между Legacy UI, каноническим ядром и внешним движком TPE/TGP"
  residual_or_measure: "maxDeviation across vertices, side lengths, circle areas/centers, and tangency points in verifyLegacyToCanonicalMapping"
  sign_and_bounds: "overallEquivalencePassed === true; maxDeviation <= tolerance (1e-11..1e-12)"

E_parameter_space_behavior:
  shape_dependence_t: "Значение параметра формы сохраняется (rho_canon === t_legacy), но индексы катетных семейств в спектральных слотах меняются: Ka_canon/Kc === Kb_leg/Kc"
  scale_dependence_lambda: "Коммутирует с гомотетией lambda > 0: M(lambda * x) = lambda * M(x) (не будучи самой гомотетией)"
  critical_points_and_limits: "Неподвижная точка переиндексации при t = rho = 1 (равнобедренный случай, где K_a^canon = K_b^canon)"

F_verification_contract:
  source_implementations:
    - "src/canonical/legacyMapping.ts"
    - "src/integrations/tpe/canonicalMapper.ts"
    - "src/integrations/tpe/passportImporter.ts"
    - "src/integrations/tpe/digestVerifier.ts"
  runtime_validators:
    - "src/canonical/legacyMapping.ts (verifyLegacyToCanonicalMapping)"
    - "src/integrations/tpe/digestVerifier.ts (TGP 1.0 & TPE 1.1 digest checks)"
  test_evidence:
    - "src/tests/canonical/semanticContract.canonical.test.ts"
    - "src/tests/tpeIntegration.test.ts"
    - "src/tests/frRelations.test.ts"
  numerical_stability_notes: >
    Внутри самого маппинга выполняются только точные перестановки полей без арифметических потерь точности;
    при импорте TPE отклоняются поддельные дайджесты и невалидные треугольники.

G_traceability:
  legacy_registry_aliases: ["docs/integration/TPE_CANON_PASSPORT_CONTRACT.md", "docs/integration/TPE_CANON_CONSISTENCY_REPORT.md"]
  epistemic_notes: >
    Изолирован в класс FRAME_MAPPING (ребро MAPS_FRAME). Намеренно не включается в 6 внутренних подтипов
    R-RELATION, чтобы переиндексация осей никогда не смешивалась с геометрическим масштабированием SCALING_OPERATOR.
```

## Схема соответствия представлений

$$\begin{array}{ccl}
\text{Legacy OAB } (a_{\text{leg}}=|OA|,\; b_{\text{leg}}=|OB|) & \xleftrightarrow{\;\mathbf{M}:\;(a,b)\mapsto(b,a)\;} & \text{Canon CAB } (a_{\text{c}}=|BC|=b_{\text{leg}},\; b_{\text{c}}=|AC|=a_{\text{leg}}) \\
& \xuparrow{\;\text{TPE } (A,B,C)\;} &
\end{array}$$

- Проверено по всем 10 формам в `frRelations.test.ts` (`verifyLegacyToCanonicalMapping`: `overallEquivalencePassed === true`), а также на фикстурах TPE 1.1 / TGP 1.0 в `tpeIntegration.test.ts` и `npm run example:tpe`.

# Relation Passport: R03b — Согласованность разбиения прямоугольного треугольника на подтреугольники

```yaml
A_identity_and_status:
  relation_id: R03b
  relation_family: R03
  relation_name: Right-Triangle Subtriangle Partition Sum Consistency (S_A + S_B + S_C = S)
  relation_subtype: JOINT_INVARIANT
  mathematical_status: PROVEN
  verification_status: NUMERICALLY_VERIFIED
  canonical_frame: CANONICAL_OPPOSITE_SIDE_V1
  version: "1.0.0"

B_mathematical_core:
  canonical_statement: >
    S_A + S_B + S_C = S = p * r
  equivalent_forms:
    - "Area(triangle IBC) + Area(triangle IAC) + Area(triangle IAB) = Area(triangle ABC)"
    - "(1/2)*a_c*r + (1/2)*b_c*r + (1/2)*c*r = (1/2)*a_c*b_c"
  analytical_derivation: >
    Используя замкнутую формулу инрадиуса F06 (r = a_c*b_c/(a_c+b_c+c), выведенную из F01, F02 и R03a),
    подтреугольники F07–F09 имеют площади S_A = (1/2)*a_c*r, S_B = (1/2)*b_c*r, S_C = (1/2)*c*r.
    Их сумма равна (1/2)*(a_c+b_c+c)*r = p*r = S (согласуется с R03a и F02). В вычислительном графе
    R03b выступает замыкающей проверкой согласованности после расчёта F06 и F07–F09.
  domain_of_validity: "Евклидов прямоугольный треугольник: (a_c, b_c) in R_{>0}^2, gamma = 90 deg"

C_connected_entities:
  f_anchors: [F02, F04, F06, F07, F08, F09, F10]
  upstream_r_dependencies: [R03a]
  coupled_subsystems: [RightTriangle, IncenterPartition, Incircle]
  symbol_mapping:
    S_A: "incenterPartition.subtriangleAreaSA (Canon IBC) / part.SA (Legacy OAB: vertical OA)"
    S_B: "incenterPartition.subtriangleAreaSB (Canon IAC) / part.SB (Legacy OAB: horizontal OB)"
    S_C: "incenterPartition.subtriangleAreaSC / part.SC"
    S: "incenterPartition.subtriangleAreaSum / part.areaSum"

D_structural_coupling:
  coupling_nature: "Вычислительная и геометрическая согласованность аддитивного разбиения треугольника инцентром (узел 2 семейства R03)"
  residual_or_measure: "deltaArea = |S_A + S_B + S_C - S|; deltaPR = |p * r - S|"
  sign_and_bounds: "S_A, S_B, S_C > 0; сумма строго равна S; при t -> 0+ одна из долей стремится к 0, две — к 1/2"

E_parameter_space_behavior:
  shape_dependence_t: "Тождество выполняется при любом t > 0; нормированные доли S_k/S зависят только от t"
  scale_dependence_lambda: "Однородность степени 2: S_k(t, lambda) = lambda^2 * S_k(t, 1)"
  critical_points_and_limits: "При t = 1 имеем S_A = S_B = S/(2+sqrt(2)), S_C = S/sqrt(2)"

F_verification_contract:
  source_implementations:
    - "src/canonical/canonicalFourCircles.ts"
    - "src/math/IncenterPartition.ts"
  runtime_validators:
    - "src/math/IncenterPartition.ts (deltaArea < 1e-11 && deltaPR < 1e-11)"
  test_evidence:
    - "src/tests/incenterPartition.test.ts"
    - "src/tests/canonical/semanticContract.canonical.test.ts"
    - "src/tests/frRelations.test.ts"
  numerical_stability_notes: >
    В коде остаточная невязка |sum - S| на всех 10 контрольных формах составляет от 0 до 6.8e-21.
    Ограничение UI: компонент IncenterPartitionSpectralPanel.tsx содержит статическую заглушку (Δ = 0.000).

G_traceability:
  legacy_registry_aliases: ["F10", "F-004 (right-triangle check)", "R03 (family node b)"]
  epistemic_notes: >
    Отделён от R03a, чтобы вычислительная проверка F10 не создавала логического цикла с выводом F06.
```

## Дедуктивное обоснование и контрольные проверки

$$S_A + S_B + S_C = \frac{1}{2}(a_{\text{c}} + b_{\text{c}} + c)\cdot\frac{a_{\text{c}} b_{\text{c}}}{a_{\text{c}} + b_{\text{c}} + c} = \frac{1}{2}a_{\text{c}} b_{\text{c}} = S.$$

- **Треугольник $(3, 4, 5)$:** $S_A = 1.5, S_B = 2.0, S_C = 2.5 \implies S_A + S_B + S_C = 6.0 = S$ (`absErr = 0`).
- **Треугольник $(5, 12, 13)$:** $S_A = 5, S_B = 12, S_C = 13 \implies S_A + S_B + S_C = 30 = S$ (`absErr = 0`).

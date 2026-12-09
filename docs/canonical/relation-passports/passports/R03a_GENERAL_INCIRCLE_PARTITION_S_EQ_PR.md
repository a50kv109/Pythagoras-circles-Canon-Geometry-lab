# Relation Passport: R03a — Общий инвариант площади треугольника через инрадиус ($S = p\,r$)

```yaml
A_identity_and_status:
  relation_id: R03a
  relation_family: R03
  relation_name: General Triangle Incenter Area Partition Identity (S = p * r)
  relation_subtype: JOINT_INVARIANT
  mathematical_status: PROVEN
  verification_status: NUMERICALLY_VERIFIED
  canonical_frame: CANONICAL_OPPOSITE_SIDE_V1
  version: "1.0.0"

B_mathematical_core:
  canonical_statement: >
    S = p * r = r * (a_c + b_c + c) / 2
  equivalent_forms:
    - "S = (1/2)*a_c*r + (1/2)*b_c*r + (1/2)*c*r"
    - "r = S / p = 2*S / (a_c + b_c + c)"
  analytical_derivation: >
    По аксиоме существования вписанной окружности F-BASE(r perp) для любого невырожденного треугольника
    инцентр I лежит строго внутри треугольника и равноудалён от всех трёх сторон на перпендикулярное
    расстояние r > 0. Соединение I с тремя вершинами разбивает треугольник на три непересекающихся
    подтреугольника с основаниями a_c, b_c, c и общей высотой r. По аддитивности площади и формуле
    треугольника S = (1/2)*(основание * высота) получаем S = (a_c*r + b_c*r + c*r)/2 = p*r (узел F04),
    что НЕ требует знания замкнутой формулы F06 и тем самым предшествует ей в DAG без циклов.
  domain_of_validity: "Любой невырожденный евклидов треугольник со сторонами a_c, b_c, c > 0 (включая прямоугольный)"

C_connected_entities:
  f_anchors: [F03, F04]
  upstream_r_dependencies: []
  coupled_subsystems: [RightTriangle, Incircle, IncenterPartition]
  symbol_mapping:
    S: "triangle.triangleArea / incenterPartition.triangleArea"
    p: "triangle.semiperimeter / incenterPartition.semiperimeter"
    r: "incircleKi.radius / incenterPartition.inradius"

D_structural_coupling:
  coupling_nature: "Логический мост семейства R03 (узел 1 из 2), связывающий полупериметр p и инрадиус r с полной площадью S до вывода F06"
  residual_or_measure: "delta_R03a = |S - p * r|"
  sign_and_bounds: "delta_R03a = 0, S > 0, p > 0, r > 0"

E_parameter_space_behavior:
  shape_dependence_t: "Тождество выполняется при любом t > 0"
  scale_dependence_lambda: "Однородность степени 2: S(lambda) = lambda^2 * S(1), p(lambda)*r(lambda) = lambda^2 * p(1)*r(1)"
  critical_points_and_limits: "При вырождении t -> 0+ и S, и p*r стремятся к 0 пропорционально a_c*b_c/2"

F_verification_contract:
  source_implementations:
    - "src/canonical/canonicalFourCircles.ts"
    - "src/math/IncenterPartition.ts"
  runtime_validators:
    - "src/math/IncenterPartition.ts (isExact: deltaPR < 1e-11)"
  test_evidence:
    - "src/tests/incenterPartition.test.ts"
    - "src/tests/frRelations.test.ts"
  numerical_stability_notes: >
    Узел R03a в паре с R03b разрывает логический цикл F06–F10. В коде вычисление абсолютно ациклично.

G_traceability:
  legacy_registry_aliases: ["F-004", "R03 (family node a)"]
  epistemic_notes: >
    R03 — идентификатор семейства; в графе зависимостей R03a и R03b являются двумя раздельными узлами:
    R03a предшествует F06, а R03b следует за F06 и F07–F09.
```

## Дедуктивное обоснование и контрольные проверки

$$S = \frac{1}{2}a_{\text{c}}r + \frac{1}{2}b_{\text{c}}r + \frac{1}{2}cr = r\frac{a_{\text{c}} + b_{\text{c}} + c}{2} = p\,r.$$

- **Треугольник $(3, 4, 5)$:** $p = 6$, $r = 1$, $p\cdot r = 6 = S$ (`relErr < 1e-12`).
- **Треугольник $(5, 12, 13)$:** $p = 15$, $r = 2$, $p\cdot r = 30 = S$ (`relErr < 1e-12`).

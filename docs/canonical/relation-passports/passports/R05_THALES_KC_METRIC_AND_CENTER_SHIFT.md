# Relation Passport: R05 — Фалесово метрическое равенство $K_o$ и $K_c$ при сдвиге центров

```yaml
A_identity_and_status:
  relation_id: R05
  relation_name: Thales Circumcircle Metric Equality & Center Shift (K_o vs K_c)
  relation_subtype: JOINT_INVARIANT
  mathematical_status: PROVEN
  verification_status: NUMERICALLY_VERIFIED
  canonical_frame: CANONICAL_OPPOSITE_SIDE_V1
  version: "1.0.0"

B_mathematical_core:
  canonical_statement: >
    Area(K_o) = Area(K_c) = pi*c^2/4, C_o = C_c = pi*c, D_o = D_c = c,
    ||O_o - O_c|| = c/2 > 0, ||O_o - A|| = ||O_o - B|| = ||O_o - C|| = R_o = c/2
  equivalent_forms:
    - "O_o = (a_c/2, b_c/2), O_c = ((a_c+b_c)/2, (a_c+b_c)/2) => O_c - O_o = (b_c/2, a_c/2)"
    - "||O_c - O_o|| = (1/2) * sqrt(b_c^2 + a_c^2) = c/2 > 0"
  analytical_derivation: >
    По теореме Фалеса описанная окружность K_o прямоугольного треугольника ABC имеет диаметром гипотенузу AB,
    откуда центр O_o = (A + B)/2 = (a_c/2, b_c/2) (F18), радиус R_o = c/2 (F17) и равноудалённость до всех
    трёх вершин ||O_o - V|| = c/2. В то же время внешний квадрат Q_c строится наружу от AB на вектор нормали
    (b_c, a_c), поэтому центр вписанной в Q_c окружности K_c равен O_c = ((a_c+b_c)/2, (a_c+b_c)/2), а радиус
    равен R_c = c/2 (F16). Следовательно, K_o и K_c метрически конгруэнтны (Area(K_o)=Area(K_c), C_o=C_c),
    но их центры всегда разнесены на строго положительное расстояние c/2.
  domain_of_validity: "Евклидов прямоугольный треугольник: (a_c, b_c) in R_{>0}^2, gamma = 90 deg"

C_connected_entities:
  f_anchors: [F01, F16, F17, F18]
  upstream_r_dependencies: []
  coupled_subsystems: [ThalesCircumcircle, SquareCircles, RightTriangle]
  symbol_mapping:
    Area_Ko: "circumcircleKo.area (Canon) / circumcircle.area (Legacy)"
    Area_Kc: "circleKc.area (Canon) / circleC.area (Legacy)"
    Oo: "circumcircleKo.center"
    Oc: "circleKc.center"
    shift: "circumcircleKo.centerDistanceToKc"

D_structural_coupling:
  coupling_nature: "Сопряжение двух геометрически разных окружностей стенда с идентичными скалярными мерами и сдвигом центров на c/2"
  residual_or_measure: "areaDiffWithKc = |Area(K_o) - Area(K_c)|; shiftDiff = | ||O_o - O_c|| - c/2 |"
  sign_and_bounds: "Area(K_o) = Area(K_c); ||O_o - O_c|| = c/2 = R_o = R_c > 0 (O_o != O_c всегда)"

E_parameter_space_behavior:
  shape_dependence_t: "Отношение Area(K_o)/Area(K_c) = 1 и ||O_o - O_c||/c = 1/2 не зависят от формы t"
  scale_dependence_lambda: "Метрики длин и сдвиг центров ||O_o-O_c|| однородны степени 1; площади — степени 2"
  critical_points_and_limits: "При фиксированном c = lambda * c_0 величина сдвига c/2 зависит только от масштаба lambda"

F_verification_contract:
  source_implementations:
    - "src/canonical/canonicalFourCircles.ts"
    - "src/math/ThalesCircumcircle.ts"
  runtime_validators:
    - "src/math/ThalesValidators.ts (thales_area_eq_Kc, thales_dist_A, thales_dist_B, thales_dist_C, thales_right_angle, tol = 1e-9)"
  test_evidence:
    - "src/tests/geometry.test.ts"
    - "src/tests/canonical/test01_controlTriangles.canonical.test.ts"
    - "src/tests/frRelations.test.ts"
  numerical_stability_notes: >
    Расстояние до вершин и сдвиг центров вычисляются через Math.hypot; поправка опровергает ошибочный тезис
    черновика CANONICAL_NOTATION_UI_MIGRATION_PLAN.md:150 о совпадении центров O_c = O_o.

G_traceability:
  legacy_registry_aliases: ["PCL-G27", "PCL-G28"]
  epistemic_notes: >
    K_o и K_c конгруэнтны метрически, но геометрически НЕ совпадают (O_o != O_c; окружность K_c не проходит
    через вершину C).
```

## Дедуктивное обоснование и контрольные проверки

$$O_c - O_o = \left(\frac{a_{\text{c}}+b_{\text{c}}}{2} - \frac{a_{\text{c}}}{2},\; \frac{a_{\text{c}}+b_{\text{c}}}{2} - \frac{b_{\text{c}}}{2}\right) = \left(\frac{b_{\text{c}}}{2},\; \frac{a_{\text{c}}}{2}\right) \implies \|O_o - O_c\| = \frac{\sqrt{a_{\text{c}}^2+b_{\text{c}}^2}}{2} = \frac{c}{2} > 0.$$

- **Треугольник $(3, 4, 5)$:** $\operatorname{Area}(K_o)=\operatorname{Area}(K_c)=\frac{25\pi}{4}$, $\|O_o-O_c\| = 2.5 = c/2$ (`absErr = 0`).
- **Треугольник $(5, 12, 13)$:** $\operatorname{Area}(K_o)=\operatorname{Area}(K_c)=\frac{169\pi}{4}$, $\|O_o-O_c\| = 6.5 = c/2$ (`absErr = 0`).

# Relation Passport: R09 — Глобальный экстремум вписанной окружности в симметрии $t = 1$

```yaml
A_identity_and_status:
  relation_id: R09
  relation_name: Global Maximum of Incircle-to-Hypotenuse Ratio at Isosceles Symmetry
  relation_subtype: CONSTANT_COEFFICIENT
  mathematical_status: PROVEN
  verification_status: NUMERICALLY_VERIFIED
  canonical_frame: CANONICAL_OPPOSITE_SIDE_V1
  version: "1.0.0"

B_mathematical_core:
  canonical_statement: >
    max_{t > 0} (R_i(t) / R_c(t)) = sqrt(2) - 1,
    max_{t > 0} (Area(K_i(t)) / Area(K_c(t))) = (sqrt(2) - 1)^2 = 3 - 2*sqrt(2)
    (достигается единственным образом при t = rho = 1)
  equivalent_forms:
    - "R_i(t)/R_c(t) = cos(alpha) + sin(alpha) - 1 = sqrt(2) * sin(alpha + pi/4) - 1"
    - "max Area(K_i)/Area(K_c) ~= 0.1715728752538099"
  analytical_derivation: >
    Положим t = tan(alpha) при alpha in (0, pi/2) (из R06). Тогда 1/sqrt(1+t^2) = cos(alpha) и
    t/sqrt(1+t^2) = sin(alpha). По R07 линейное отношение радиусов равно
    R_i(t)/R_c(t) = (1 + t - sqrt(1+t^2))/sqrt(1+t^2) = cos(alpha) + sin(alpha) - 1 = sqrt(2)*sin(alpha + pi/4) - 1.
    На интервале alpha in (0, pi/2) аргумент alpha + pi/4 принадлежит (pi/4, 3*pi/4), где функция sin
    достигает строгого единственного максимума 1 исключительно при alpha = pi/4 (то есть t = rho = 1).
    Так как функция u -> u^2 строго возрастает при u > 0, отношение площадей Area(K_i)/Area(K_c) = (R_i/R_c)^2
    также достигает своего единственного глобального максимума (sqrt(2) - 1)^2 = 3 - 2*sqrt(2) при t = 1.
    Полное доказательство приведено в docs/MATHEMATICAL_PROOFS.md (Derived Proposition 7).
  domain_of_validity: "rho = t in (0, +inf); максимум достигается на классе равнобедренных прямоугольных треугольников (a_c = b_c)"

C_connected_entities:
  f_anchors: [F06, F16]
  upstream_r_dependencies: [R06, R07]
  coupled_subsystems: [Incircle, SquareCircles, SpectralModel]
  symbol_mapping:
    max_Ri_Rc: "Math.SQRT2 - 1 (~= 0.41421356)"
    max_Ki_Kc: "3 - 2 * Math.SQRT2 (~= 0.17157288)"

D_structural_coupling:
  coupling_nature: "Глобальная безразмерная геометрическая константа предельной доли вписанного круга K_i относительно K_c"
  residual_or_measure: "|Ki(1)/Kc(1) - (3 - 2*sqrt(2))|; центральная производная d(Ki/Kc)/dt при t=1"
  sign_and_bounds: "0 < Area(K_i)/Area(K_c) <= 3 - 2*sqrt(2) < 1; строгое неравенство < при всех t != 1"

E_parameter_space_behavior:
  shape_dependence_t: "Глобальный максимум по t при t = 1; значение максимума является константой (d/dt = 0 в точке t = 1)"
  scale_dependence_lambda: "Абсолютно инвариантно к масштабу lambda > 0 (deg_lambda = 0)"
  critical_points_and_limits: "Единственная стационарная точка экстремума t = 1; на концах t -> 0+, +inf отношение стремится к 0"

F_verification_contract:
  source_implementations:
    - "src/math/FourCirclesSpectralAnalysis.ts"
    - "src/canonical/canonicalFourCircles.ts"
  runtime_validators:
    - "src/math/FourCirclesSpectralAnalysis.ts (sampleSpectralCurves: принудительная инъекция t = 1)"
  test_evidence:
    - "src/tests/geometry.test.ts"
    - "src/tests/frRelations.test.ts"
  numerical_stability_notes: >
    В frRelations.test.ts подтверждено равенство при t=1 (relErr < 1e-14), строгое неравенство для всех
    остальных точек сетки и нулевая центральная производная (f(1+h)-f(1-h))/(2h) с точностью < 1e-10 (h=1e-5).

G_traceability:
  legacy_registry_aliases: ["PCL-F23"]
  epistemic_notes: >
    Является одновременно точным потолком для нормированного контраста площадей в R02 (17.157% от Area(K_c)).
```

## Дедуктивное обоснование и контрольные проверки

$$\frac{R_i}{R_c} = \cos\alpha + \sin\alpha - 1 = \sqrt{2}\sin\!\left(\alpha + \frac{\pi}{4}\right) - 1 \le \sqrt{2} - 1 \implies \max_{t>0}\frac{\operatorname{Area}(K_i)}{\operatorname{Area}(K_c)} = (\sqrt{2}-1)^2 = 3 - 2\sqrt{2}.$$

- При $t = 1$: `Ki/Kc = 0.1715728752538099` (`relErr < 1e-14`), центральная разность производной в $t=1$ равна $0$ (`absErr < 1e-10`).

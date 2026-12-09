# R_PASSPORT_SPECIFICATION — Спецификация паспорта системных отношений (R-Passport)

**Проект:** `pythagoras-circles-canon-geometry-lab`  
**Версия спецификации:** `1.0.0-draft` (Design-Only)  
**Назначение:** Формальное определение структуры, обязательных полей, правил эпистемической верификации и границ применимости паспорта уровня `R` (`R-RELATION`), дополняющего паспорта оснований и производных формул уровня `F` (`F-BASE`, `F-DERIVED`).

---

## 1. Назначение паспорта уровня R и отличие от уровня F

- **Паспорт уровня `F`** описывает *что такое объект или метрика* (определение, фундаментальный закон, координата, локально вычисляемая величина).
- **Паспорт уровня `R`** описывает *как связаны между собой несколько `F`-сущностей, подсистем стенда или параметров $(t, \lambda)$* (инвариант совместного изменения, параметрическая редукция, закон масштабирования, коэффициент связи, чувствительность/вырождение).

Любое ложное утверждение (например, ошибочное равенство $K_a + K_b = K_c + K_i$) либо недоказанная гипотеза (например, универсальный инвариант шести окружностей) при попадании в слой `R` обязаны либо получать точный статус `REFUTED` / `HYPOTHESIS`, либо заменяться на доказанное конструктивное отношение с явной фиксацией опровержения в разделе `epistemic_notes`.

---

## 2. Финальная схема полей R-паспорта (блоки A–G)

Схема ограничивается минимально достаточными математико-архитектурными блоками **A–G**. Избыточные поля (см. раздел 3) запрещены.

### Блок A — Идентификация и эпистемический статус (`identity_and_status`)
- `relation_id`: строка формата `R01`, `R02`, ..., либо дочерний узел семейства (например, семейство `R03` реализуется независимыми узлами графа `R03a` и `R03b`, а не единственным узлом `R03`).
- `relation_name`: краткое каноническое название отношения.
- `relation_subtype`: для математических паспортов слоя `R` — строго одно из **6** значений:
  - `CONSTANT_COEFFICIENT`
  - `PARAMETRIC_COEFFICIENT`
  - `FUNCTIONAL_RELATION`
  - `JOINT_INVARIANT`
  - `SCALING_OPERATOR`
  - `SENSITIVITY_RELATION`
  *(Исключение уровня представлений: кросс-фреймовые/кросс-движковые мосты вроде `R14` относятся к отдельному адаптерному классу **`FRAME_MAPPING`** с типом ребра `MAPS_FRAME`, изолированному от 6 внутренних математических подтипов `R-RELATION`, чтобы переиндексация осей никогда не смешивалась с гомотетией `SCALING_OPERATOR`.)*
- `mathematical_status`: строго из контролируемого словаря доказательности (не зависит от запуска тестов):
  - `PROVEN` — имеется полный дедуктивный вывод из аксиом/базовых `F` в документации (`docs/MATHEMATICAL_PROOFS.md`, `F01–F19`, `F-001–F-007`, `FR_VALIDATION_REPORT.md`);
  - `ANALYTICALLY_VERIFIED` — проверено строгим аналитическим расчётом (ряды Тейлора, производные, обусловленность, биекция фреймов), но не оформлено как самостоятельная теорема;
  - `EXPERIMENTAL` — обнаружено/подтверждено в вычислительном эксперименте (например, численные корни углов), но не закрыто общим алгебраическим доказательством;
  - `HYPOTHESIS` — открытая недоказанная гипотеза (например, универсальный инвариант шести окружностей);
  - `UNVERIFIED` — не проверено ни аналитически, ни численно;
  - `REFUTED` — строго опровергнутое утверждение ($K_a+K_b=K_c+K_i$, $L_{\max}$, $w_k^{\text{arc}}=w_k^{\text{area}}$).
- `verification_status`: строго статус программно-численной проверки в `src/tests/`:
  - `NUMERICALLY_VERIFIED` — подтверждено воспроизводимыми автотестами по множеству конфигураций и контрольным точкам;
  - `EXPERIMENTAL` — подтверждено исследовательским скриптом / выборочным расчётом без полного покрытия границ;
  - `UNVERIFIED` — программная проверка отсутствует.
  *(Жёсткое правило: запрещено использовать смешивающий ярлык `PROVEN_AND_VERIFIED`. Прохождение юнит-теста даёт только `NUMERICALLY_VERIFIED` и никогда само по себе не переводит статус в `PROVEN`.)*
- `canonical_frame`: стандарт координат (`CANONICAL_OPPOSITE_SIDE_V1` и при необходимости явная оговорка соответствия `LEGACY_LEG_INDEXED`).
- `version`: семантическая версия паспорта (например, `1.0.0`).

### Блок B — Математическое ядро (`mathematical_core`)
- `canonical_statement`: точная математическая запись (KaTeX) с обязательным оператором $\operatorname{Area}(K_x)$ / $\operatorname{Area}(Q_x)$ при записи площадей (исключение смешения объекта $K_x$ с числом площади).
- `equivalent_forms`: алгебраически эквивалентные записи (например, форма через $(a, b, c)$, форма через $r$, нормированная форма через $t$ или $\rho$).
- `analytical_derivation`: пошаговый дедуктивный вывод из базовых и производных `F`-паспортов (либо явная формулировка опровержения, если статус `REFUTED`).
- `domain_of_validity`: область истинности (например, $(a, b) \in \mathbb{R}_{>0}^2$, плоская евклидова геометрия, $\angle C = 90^\circ$).

### Блок C — Связанные сущности и F-якоря (`connected_entities`)
- `f_anchors`: перечень ID паспортов уровня `F` (`F01`–`F19`, `F-001`–`F-007`, `PCL-*`), на которые опирается отношение.
- `upstream_r_dependencies`: перечень ID других R-паспортов (строго без циклов).
- `coupled_subsystems`: задействованные геометрические подсистемы стенда (например, `RightTriangle`, `ExteriorSquares`, `SquareCircles`, `Incircle`, `ThalesCircumcircle`, `IncenterPartition`, `SixCircleRelations`, `SpectralModel`).
- `symbol_mapping`: таблица символов отношения с указанием их ролей и привязки к полям кода (`sideA`/`sideB` vs `a`/`b`).

### Блок D — Структурная роль и тип связности (`structural_coupling`)
- `coupling_nature`: вербальное объяснение *что именно связывается* (баланс площадей, равенство линейных мер, редукция размерности $2 \to 1$, разделение центров, гомотетическое преобразование).
- `residual_or_measure`: явная функция невязки (для инвариантов, например $\Delta = L - R$) или нормированный отклик.
- `sign_and_bounds`: строгие неравенства и границы (например, $\Delta < 0$, $0 < K_i/K_c \le 3 - 2\sqrt{2}$).

### Блок E — Поведение в пространстве параметров $(t, \lambda)$ (`parameter_space_behavior`)
- `shape_dependence_t`: зависимость от параметра формы $t = b_{\text{leg}}/a_{\text{leg}} \equiv 1/\rho$ (или $\rho = a_{\text{c}}/b_{\text{c}}$): `INVARIANT` / явная функция $f(t)$ / наличие симметрии $t \leftrightarrow 1/t$.
- `scale_dependence_lambda`: поведение при гомотетии $\lambda > 0$ и **степень однородности** $k \in \mathbb{Z}$ ($f(\lambda\mathbf{x}) = \lambda^k f(\mathbf{x})$).
- `critical_points_and_limits`: поведение при $t = 1$ (равнобедренный случай), $t \to 0^+$, $t \to +\infty$.

### Блок F — Вычислительный и верификационный контракт (`verification_contract`)
- `source_implementations`: точные пути к файлам и именам функций в `src/`.
- `runtime_validators`: привязанные проверки в `FourCirclesValidators.ts`, `ThalesValidators.ts`, `canonicalValidators.ts` и допуски (`tol = 1e-9` или относительный допуск).
- `test_evidence`: точные файлы тестов в `src/tests/` и контрольные числовые примеры (включая $(3,4,5)$, $(5,12,13)$ и асимметричные конфигурации).
- `numerical_stability_notes`: анализ потери точности (например, отказ от вычитательной формы $(a+b-c)/2$ в пользу $ab/(a+b+c)$ или деление на $c$ при $a \ll b$).

### Блок G — Трассируемость и управление (`traceability`)
- `legacy_registry_aliases`: соответствие историческим ID в `PCL-*`, `F-00x` и `F01–F19` (без переименования существующих ID).
- `epistemic_notes`: предупреждения о частых неверных интерпретациях (например, о недопустимости переноса на непрямоугольные треугольники или о разнице между $\operatorname{Area}(K_x)$ и $\sqrt{\operatorname{Area}(K_x)}$).

---

## 3. Явно исключённые (избыточные) поля

В спецификацию `R-PASSPORT` **запрещено включать**:
1. Псевдонаучную «тензорную» метадату (`tensor_rank`, `covariant_indices` и т.п.) — в стенде фигурируют скалярные, 2D-векторные и функциональные зависимости.
2. Поля рендеринга и UI-оформления (цвета SVG, толщины линий, CSS-классы, координаты скролла, положения панелей).
3. Системную телеметрию или логирование (`render_time_ms`, `ui_click_count`).
4. Автоматически сгенерированные нерецензированные эвристики под видом доказанных законов.

---

## 4. Контрольный математический пример: проверка формулы $K_a + K_b = K_c + K_i$ (Раздел 6 ТЗ)

В задании на проектирование предложено разобрать отношение $K_a + K_b = K_c + K_i$ по 8 пунктам. **Независимая проверка по исходному коду и математическим доказательствам показывает, что это равенство ЛОЖНО.**

### 4.1. Разбор по 8 контрольным пунктам

1. **Проверяемая формулировка и корректная запись мер:**  
   В обозначениях канонической стандартизации `K_a, K_b, K_c, K_i` суть *объекты-окружности*, а их площади записываются как $\operatorname{Area}(K_x)$ (или в legacy-записи `docs/FORMULA_PASSPORTS.md` и `FourCirclesModel.ts` — как `areaKa, areaKb, areaKc, areaKi`).  
   Проверяемое утверждение в терминах площадей:
   $$\operatorname{Area}(K_a) + \operatorname{Area}(K_b) \stackrel{?}{=} \operatorname{Area}(K_c) + \operatorname{Area}(K_i).$$

2. **Вердикт истинности по исходному коду:**  
   **ЛОЖНО (`REFUTED`) для любого невырожденного прямоугольного треугольника ($a, b > 0$).**  
   В коде и паспортах доказаны и верифицированы два истинных сопряжённых закона:
   - **Пифагорова аддитивность трёх внешних кругов (`PCL-C11`, `canonicalFourCircles.ts:326–327`):**
     $$\operatorname{Area}(K_a) + \operatorname{Area}(K_b) = \operatorname{Area}(K_c).$$
   - **Точный отрицательный контраст площадей (`PCL-E17`, `canonicalFourCircles.ts:328`, `FourCirclesModel.ts:137–140`, `canonicalValidators.ts:186–188`):**
     $$\operatorname{Area}(K_a) + \operatorname{Area}(K_b) - \operatorname{Area}(K_c) - \operatorname{Area}(K_i) = -\operatorname{Area}(K_i) = -\pi r^2 < 0.$$
   - **Истинное четырёхкруговое тождество через квадратные корни (`PCL-E16`, `F-006`, `canonicalFourCircles.ts:323–325`):**
     $$\sqrt{\operatorname{Area}(K_a)} + \sqrt{\operatorname{Area}(K_b)} = \sqrt{\operatorname{Area}(K_c)} + \sqrt{\operatorname{Area}(K_i)}.$$

3. **Дедуктивный вывод из F-паспортов:**  
   - Из `F14`, `F15`, `F16` (диаметры $a, b, c$) имеем $\operatorname{Area}(K_a) = \frac{\pi a^2}{4}$, $\operatorname{Area}(K_b) = \frac{\pi b^2}{4}$, $\operatorname{Area}(K_c) = \frac{\pi c^2}{4}$.  
   - По теореме Пифагора (`F01`: $a^2 + b^2 = c^2$):
     $$\operatorname{Area}(K_a) + \operatorname{Area}(K_b) = \frac{\pi}{4}(a^2 + b^2) = \frac{\pi c^2}{4} = \operatorname{Area}(K_c).$$
   - По `F06` при $a, b > 0$ вписанный радиус $r = \frac{ab}{a+b+c} > 0$, откуда $\operatorname{Area}(K_i) = \pi r^2 > 0$.  
   - Следовательно, $\operatorname{Area}(K_a) + \operatorname{Area}(K_b) - (\operatorname{Area}(K_c) + \operatorname{Area}(K_i)) = -\pi r^2 < 0$, и прямое равенство площадей нарушается ровно на $-\operatorname{Area}(K_i)$.  
   - Напротив, извлекая корни: $\sqrt{\operatorname{Area}(K_c)} + \sqrt{\operatorname{Area}(K_i)} = \frac{\sqrt{\pi}}{2}c + \sqrt{\pi}r = \frac{\sqrt{\pi}}{2}(c + 2r)$. По `F06` ($2r = a + b - c$), получаем $\frac{\sqrt{\pi}}{2}(a + b) = \sqrt{\operatorname{Area}(K_a)} + \sqrt{\operatorname{Area}(K_b)}$.

4. **Анализ поведения в пространстве $(t, \lambda)$ для истинного контраста `PCL-E17` и истинного тождества `PCL-E16`:**  
   - **Однородность по $\lambda$:**  
     - Для контраста площадей $\Delta_{\text{area}} = \operatorname{Area}(K_a)+\operatorname{Area}(K_b)-\operatorname{Area}(K_c)-\operatorname{Area}(K_i) = -\operatorname{Area}(K_i)$ степень однородности по масштабу равна **$2$**: $\Delta_{\text{area}}(t, \lambda) = \lambda^2 \Delta_{\text{area}}(t, 1) = -\lambda^2 \pi r(t, 1)^2$.  
     - Для линейно-корневого тождества `PCL-E16` степень однородности равна **$1$**: $\sqrt{\operatorname{Area}(K_x(t, \lambda))} = \lambda \sqrt{\operatorname{Area}(K_x(t, 1))}$.
   - **Инвариантность самого уравнения:** оба истинных закона (`PCL-E17` и `PCL-E16`) выполняются тождественно для всех $(t, \lambda) \in \mathbb{R}_{>0}^2$.
   - **Нормированный дефект в пространстве $t$:**  
     $$\frac{\Delta_{\text{area}}(t, \lambda)}{\operatorname{Area}(K_c(t, \lambda))} = -\frac{\operatorname{Area}(K_i(t))}{\operatorname{Area}(K_c(t))} = -\frac{(1 + t - \sqrt{1+t^2})^2}{1 + t^2} \quad (\text{не зависит от } \lambda).$$

5. **Экстремум и границы нормированного контраста:**  
   По предложению `PCL-F23` ($\max_{t>0} \frac{K_i}{K_c} = 3 - 2\sqrt{2}$ при $t=1$), относительная невязка ложного равенства $K_a+K_b = K_c+K_i$ достигает максимальной по модулю величины при $t = 1$ (равнобедренный треугольник):
   $$\min_{t>0} \left(-\frac{\operatorname{Area}(K_i)}{\operatorname{Area}(K_c)}\right) = -(3 - 2\sqrt{2}) \approx -0.1715728753, \qquad \lim_{t \to 0^+} = \lim_{t \to +\infty} = 0.$$
   То есть ложное равенство площадей расходится сильнее всего именно в симметричной конфигурации $a = b$ (до $17.16\%$ от площади $K_c$).

6. **Контрольная числовая верификация:**  
   - **Треугольник $(3, 4, 5)$ ($a_{\text{c}}=3, b_{\text{c}}=4, c=5, r=1$):**  
     $\operatorname{Area}(K_a) = \frac{9\pi}{4}$, $\operatorname{Area}(K_b) = \frac{16\pi}{4} = 4\pi$, $\operatorname{Area}(K_c) = \frac{25\pi}{4}$, $\operatorname{Area}(K_i) = \pi$.  
     Сумма слева: $\frac{25\pi}{4} \approx 19.634954$. Сумма справа с $K_i$: $\frac{29\pi}{4} \approx 22.776547$. Невязка: $-\pi \approx -3.141593 = -\operatorname{Area}(K_i) \ne 0$.  
     Корневое тождество `PCL-E16`: $\frac{3}{2}\sqrt{\pi} + \frac{4}{2}\sqrt{\pi} = \frac{7}{2}\sqrt{\pi} = \frac{5}{2}\sqrt{\pi} + \sqrt{\pi}$ (точное равенство).  
   - **Треугольник $(5, 12, 13)$ ($r=2$):**  
     $\operatorname{Area}(K_a)+\operatorname{Area}(K_b) = \frac{169\pi}{4}$, но $\operatorname{Area}(K_c)+\operatorname{Area}(K_i) = \frac{169\pi}{4} + 4\pi$. Невязка: $-4\pi = -\operatorname{Area}(K_i) < 0$.  
     Корневое тождество `PCL-E16`: $\frac{5+12}{2}\sqrt{\pi} = \frac{17}{2}\sqrt{\pi} = \frac{13}{2}\sqrt{\pi} + 2\sqrt{\pi}$ (точное равенство).

7. **Привязка к реализации в репозитории:**  
   - `src/canonical/canonicalFourCircles.ts:323–328` (`sqrtSumLegs`, `sqrtSumHypAndIn`, `areaSumLegs`, `pythagoreanAreaDiff`, `areaMinusAll`).  
   - `src/math/FourCirclesModel.ts:137–140`.  
   - `src/canonical/canonicalValidators.ts:186–188`, `src/math/FourCirclesValidators.ts` (`central_sqrt_identity`, `pythagorean_circle_areas`, `area_non_equality_contrast`).  
   - `src/tests/geometry.test.ts` (Sections 1, 4, 5b, 7), `src/tests/canonical/test01_controlTriangles.canonical.test.ts`.

8. **Образец заполненного R-паспорта (на истинное сопряжённое отношение `R02` — контраст площадей, явно фиксирующий ложность $K_a+K_b=K_c+K_i$):**

```yaml
# Пример R-паспорта по спецификации A–G
A_identity_and_status:
  relation_id: R02
  relation_name: Pythagorean Circle Area Additivity & Incircle Contrast
  relation_subtype: JOINT_INVARIANT
  mathematical_status: PROVEN
  verification_status: NUMERICALLY_VERIFIED
  canonical_frame: CANONICAL_OPPOSITE_SIDE_V1
  version: "1.0.0"

B_mathematical_core:
  canonical_statement: >
    Area(K_a) + Area(K_b) = Area(K_c)  AND
    Area(K_a) + Area(K_b) - Area(K_c) - Area(K_i) = -Area(K_i) = -pi * r^2 < 0
  equivalent_forms:
    - "Area(K_a)/Area(K_c) + Area(K_b)/Area(K_c) = 1"
    - "(Area(K_a) + Area(K_b) - Area(K_c) - Area(K_i)) / Area(K_c) = -(1 + t - sqrt(1 + t^2))^2 / (1 + t^2)"
  analytical_derivation: >
    From F01 (c^2 = a_c^2 + b_c^2) and circle area definitions (diameter = side)
    multiplying by pi/4 gives Area(K_a) + Area(K_b) = Area(K_c).
    Since r > 0 for all a_c, b_c > 0 (F06), subtracting Area(K_i) = pi*r^2 > 0
    yields strict negative residual -Area(K_i) < 0, refuting Area(K_a)+Area(K_b)=Area(K_c)+Area(K_i).
  domain_of_validity: "Euclidean right triangle, (a_c, b_c) in (0, +inf)^2, gamma = 90 deg"

C_connected_entities:
  f_anchors: [F01, F06, F11, F12, F13, F14, F15, F16]
  upstream_r_dependencies: []
  coupled_subsystems: [ExteriorSquares, SquareCircles, Incircle]
  symbol_mapping:
    Area_Kx: "pi * d_x^2 / 4 (circleKa.area, circleKb.area, circleKc.area)"
    Area_Ki: "pi * r^2 (incircleKi.area)"

D_structural_coupling:
  coupling_nature: "Direct quadratic area conservation across exterior square circles vs strict deficit upon adding incircle K_i"
  residual_or_measure: "areaMinusAll = areaKa + areaKb - areaKc - areaKi"
  sign_and_bounds: "areaMinusAll = -Area(K_i) < 0; normalized ratio in [-(3 - 2*sqrt(2)), 0)"

E_parameter_space_behavior:
  shape_dependence_t: "Identity holds for all t > 0; normalized deficit -Area(K_i)/Area(K_c) reaches extremum -(3 - 2*sqrt(2)) at t = 1"
  scale_dependence_lambda: "Homogeneous of degree 2 in lambda: Area(K_x, lambda) = lambda^2 * Area(K_x, 1)"
  critical_points_and_limits: "Global min of normalized deficit at t = 1 (-17.157%); vanishes as t -> 0+ or t -> +inf"

F_verification_contract:
  source_implementations:
    - "src/canonical/canonicalFourCircles.ts#calculateCanonicalFourCircles"
    - "src/math/FourCirclesModel.ts#calculateFourCircles"
  runtime_validators:
    - "pythagorean_circle_areas (tol = 1e-9)"
    - "area_non_equality_contrast (tol = 1e-9)"
  test_evidence:
    - "src/tests/geometry.test.ts (Sections 1, 4, 5b, 7)"
    - "src/tests/canonical/test01_controlTriangles.canonical.test.ts"
  numerical_stability_notes: "r uses cancellation-free a*b/(a+b+c); for extreme aspect ratio (1, 1e4), areaKc ~ 7.85e7 vs areaKi ~ 0.785 causes float64 ULP subtraction residual (~1.49e-8) in raw areaKa+areaKb-areaKc-areaKi compared to exact -areaKi"

G_traceability:
  legacy_registry_aliases: ["PCL-C11", "PCL-E17", "F-006 (Sec. 7 & 15)"]
  epistemic_notes: "Explicitly guards against the false direct-area equality Area(K_a)+Area(K_b)=Area(K_c)+Area(K_i); balanced equality requires square roots (R01 / PCL-E16)."
```

# FR_ARCHITECTURE_AUDIT — Независимый аудит математической паспортизации и архитектуры связности (F / R)

**Проект:** `pythagoras-circles-canon-geometry-lab` (*Pythagoras Circles — Canonical Geometry Research Laboratory*)  
**Статус документа:** Независимый архитектурный аудит (Design-Only, этап проектирования системы F/R-паспортов)  
**База истины:** Актуальный исходный код (`src/canonical/`, `src/math/`, `src/integrations/tpe/`, `src/tests/`), канонические документы (`docs/canonical/`), реестр UMFP (`docs/FORMULA_PASSPORTS.md`) и семантические паспорта (`docs/semantic-formula-passports/`).

---

## 1. Область проверки и сводный вердикт

Аудит проведён без модификации исходного кода, тестов и существующих реестров паспортов. В репозитории одновременно сосуществуют три исторически сложившихся слоя математической документации:

1. **Канонический реестр (`F01`–`F19`):** `docs/canonical/formula-passports/FORMULA_INVENTORY.md`, `FORMULA_DEPENDENCY_GRAPH.md`, `passports/F01_HYPOTENUSE.md`–`F19_ASPECT_RATIO.md`.
2. **Расширенный UMFP-реестр ядра (`PCL-A01`–`PCL-G30`):** `docs/FORMULA_PASSPORTS.md` (фактически содержит 30 паспортов от `PCL-A01` до `PCL-G30`, несмотря на заголовок «29» в строке 3) и `docs/MATHEMATICAL_PROOFS.md`.
3. **Семантический учебно-доказательный слой (`F-001`–`F-007`):** `docs/semantic-formula-passports/F-001-pythagorean-theorem.md`–`F-007-parametric-triangle-model.md`, `DEPENDENCY_GRAPH.md`.

**Главный архитектурный вывод:**  
Текущая система `F01`–`F19` фиксирует лишь плоский срез первичных и части производных формул с единой 18-полевой схемой без разделения эпистемической роли. В результате:
- внутри `F01`–`F19` смешаны базовые определения/законы (`F-BASE`), выводимые метрики объектов (`F-DERIVED`) и системные отношения связности (`R-RELATION`, например `F10`, `F13`, `F19`);
- критические системные отношения, уже реализованные и тестируемые в `src/canonical/canonicalFourCircles.ts`, `src/math/FourCirclesModel.ts`, `src/math/FourCirclesSpectralAnalysis.ts`, `src/math/ThalesCircumcircle.ts`, `src/math/SixCircleRelationsModel.ts` и `src/math/experiments/`, полностью выпадают из графа `F01`–`F19`;
- между текстовым выводом `F06_INRADIUS.md` и графом `FORMULA_DEPENDENCY_GRAPH.md` существует **логический цикл вывода** вокруг пары `F06`–`F10` (при полном отсутствии вычислительного цикла в TypeScript-коде);
- в документации обнаружен ряд расхождений между legacy-нотацией, каноническим кодом и проектными черновиками UI-миграции.

---

## 2. Неоднородность реестра `F01`–`F19` и фактическая классификация

Все 19 паспортов `F01`–`F19` используют однородный 18-полевой шаблон (`formula_id` … `numerical_considerations`), не содержащий поля структурного класса (`BASE` / `DERIVED` / `RELATION`). Фактическая декомпозиция `F01`–`F19` по ролям показывает три разных класса сущностей:

| Диапазон / ID | Фактическая сущность в коде и доказательствах | Предлагаемый класс | Причина классификации |
| :--- | :--- | :--- | :--- |
| `F01` | $c = \sqrt{a_{\text{c}}^2 + b_{\text{c}}^2}$ (`canonicalFourCircles.ts:62`, `RightTriangle.ts`) | `F-BASE` | Фундаментальный закон евклидовой геометрии (теорема Пифагора). |
| `F02` | $S = \frac{1}{2}a_{\text{c}}b_{\text{c}}$ (`canonicalFourCircles.ts:72`) | `F-BASE` / `F-DERIVED` | Первичная формула площади прямоугольного треугольника (в `F-002` отмечена как `DERIVED` от площади прямоугольника, в ядре стенда играет роль базовой метрики). |
| `F03` | $P = a_{\text{c}} + b_{\text{c}} + c$ (`canonicalFourCircles.ts:70`) | `F-BASE` | Конвенциональное определение полного периметра треугольника. |
| `F04` | $p = P/2 = (a_{\text{c}}+b_{\text{c}}+c)/2$ (`canonicalFourCircles.ts:71`) | `F-DERIVED` (Определение) | Производное сокращённое обозначение (`F-003` прямо маркирует `DEFINITION`). |
| `F05` | $I = (r, r)$ (`canonicalFourCircles.ts:238`) | `F-DERIVED` | Координаты центра вписанной окружности в ортонормированном фрейме $C=(0,0)$. |
| `F06` | $r = \frac{a_{\text{c}}b_{\text{c}}}{a_{\text{c}}+b_{\text{c}}+c} = \frac{a_{\text{c}}+b_{\text{c}}-c}{2}$ (`canonicalFourCircles.ts:237`) | `F-DERIVED` (мостовая формула) | Метрика отдельного объекта $K_i$, но алгебраически возникает из связки `F02` + `F10` + `F01`. |
| `F07`, `F08`, `F09` | $S_A = \frac{1}{2}a_{\text{c}}r$, $S_B = \frac{1}{2}b_{\text{c}}r$, $S_C = \frac{1}{2}cr$ (`canonicalFourCircles.ts:278–280`) | `F-DERIVED` | Площади отдельных подтреугольников разбиения $\triangle IBC, \triangle IAC, \triangle IAB$. |
| `F10` | $S = S_A + S_B + S_C = pr$ (`canonicalFourCircles.ts:281`) | **`R-RELATION` (`JOINT_INVARIANT`)** | Не является метрикой нового объекта: связывает `F02, F04, F06, F07, F08, F09` законом аддитивного разбиения и сохранением полной площади. |
| `F11`, `F12` | $\operatorname{Area}(Q_a) = a_{\text{c}}^2$, $\operatorname{Area}(Q_b) = b_{\text{c}}^2$ (`canonicalFourCircles.ts:133,162,180`) | `F-BASE` | Определения площадей внешних квадратов на катетах. |
| `F13` | $\operatorname{Area}(Q_c) = c^2 = a_{\text{c}}^2 + b_{\text{c}}^2$ (`canonicalFourCircles.ts:133,198`) | Смешанный: `F-DERIVED` + `R-RELATION` | Смешивает метрику площади $Q_c$ (`c^2`) с пифагоровым законом связности площадей квадратов (`Area(Qc) = Area(Qa) + Area(Qb)`). |
| `F14`, `F15`, `F16` | $r_a = a_{\text{c}}/2$, $r_b = b_{\text{c}}/2$, $r_c = c/2$ (`canonicalFourCircles.ts:146`) | `F-DERIVED` | Линейные радиусы отдельных вписанных в квадраты окружностей $K_a, K_b, K_c$. |
| `F17` | $R_o = c/2$ (`canonicalFourCircles.ts:256`, `ThalesCircumcircle.ts:56`) | `F-DERIVED` | Радиус окружности Фалеса $K_o$ (опирается на теорему Фалеса о диаметре). |
| `F18` | $O_o = (a_{\text{c}}/2, b_{\text{c}}/2)$ (`canonicalFourCircles.ts:255`, `ThalesCircumcircle.ts:45–48`) | `F-DERIVED` | Координаты центра $K_o$ как середины гипотенузы. |
| `F19` | $\rho = a_{\text{c}}/b_{\text{c}} = \tan\alpha \equiv t = b_{\text{leg}}/a_{\text{leg}}$ (`canonicalFourCircles.ts:92`, `semanticContract.ts:82`) | **`R-RELATION` (`PARAMETRIC_COEFFICIENT`)** | Безразмерный коэффициент формы, задающий редукцию 2D-пространства $(a, b)$ к 1D-пространству подобия и связь с углами. |

---

## 3. Проверка логического цикла `F06`–`F10` и вычислительного графа

Аудит подтверждает критическое различие между **вычислительным потоком** (TypeScript) и **логическим обоснованием** (текст паспортов):

1. **Вычислительный граф строго ацикличен.**  
   В `src/canonical/canonicalFourCircles.ts` (строки 237 и 278–281) и `FORMULA_DEPENDENCY_GRAPH.md` (строки 15–20):
   - Сначала вычисляются `sideC` (`F01`), `triangleArea` (`F02`), `perimeter` (`F03`), `semiperimeter` (`F04`).
   - Затем вычисляется `inradius = (sideA / triangle.perimeter) * sideB` (`F06`) исключительно из `F01` и `F03` — без обращения к `S_A, S_B, S_C` или `F10`.
   - Далее вычисляются `subtriangleAreaA/B/C` (`F07`–`F09`) и проверяется сумма `subtriangleAreaSum` (`F10`).
2. **Логический вывод в `F06`–`F10` содержит скрытый круг в тексте.**  
   - В `docs/canonical/formula-passports/passports/F06_INRADIUS.md` (строка 19, поле `mathematical_derivation`) приведено обоснование: *«From $S = pr \implies r = \frac{2S}{P} = \frac{a_c b_c}{a_c + b_c + c}$»*. Тем самым логический вывод `F06` неявно опирается на тождество `F10` ($S = pr$) и `F04` ($p$), хотя в строке 18 (`dependencies`) указаны только `F01, F02, F03`.
   - При этом в `FORMULA_DEPENDENCY_GRAPH.md` (строка 20) и `F10_INCENTER_PARTITION_SUM.md` (строка 18) узел `F10` зависит от `F06` (и `F07, F08, F09`).
3. **Разрешение цикла без изменения математических формул (семейство `R03`: узлы `R03a` и `R03b`):**  
   Как уже корректно показано в `docs/semantic-formula-passports/F-004-area-incircle-radius.md`, `F-005-right-triangle-inradius.md` и `DEPENDENCY_GRAPH.md`, круг устраняется разделением общего инварианта и частного вычисления; при этом в архитектуре `R03` — это **идентификатор семейства**, а в граф зависимостей входят **два независимых узла** `R03a` и `R03b`:
   - **Шаг 1 (`F-BASE` / аксиома вписанной окружности):** существование точки $I$, равноудалённой от всех трёх сторон на расстояние $r > 0$ по перпендикуляру (`r ⊥ сторонам`).
   - **Шаг 2 (Узел `R03a` — общий инвариант разбиения, уровень `F-004`):** для *любого* невырожденного треугольника без знания замкнутой формулы $r$ справедливо $S = \frac{a r}{2} + \frac{b r}{2} + \frac{c r}{2} = p r$. Входы: только `F-BASE(r⊥)` и `F04` (`p`), без зависимости от `F06`.
   - **Шаг 3 (`F06` / уровень `F-005`):** приравнивание общего инварианта `R03a` ($S = pr$) к прямоугольной площади $S = \frac{1}{2}a_{\text{c}}b_{\text{c}}$ (`F02`) с использованием `F01` даёт замкнутую формулу `F06`: $r = \frac{a_{\text{c}}b_{\text{c}}}{a_{\text{c}}+b_{\text{c}}+c} = \frac{a_{\text{c}}+b_{\text{c}}-c}{2}$.
   - **Шаг 4 (Узел `R03b` — вычислительная согласованность подтреугольников, `F10`):** имея численное значение $r$ из `F06`, вычисляются `F07`–`F09` ($S_A, S_B, S_C$), а узел `R03b` проверяет $S_A + S_B + S_C = S = pr$ (входы: `F02, F04, F06, F07–F09, R03a`). Тем самым цикл `F06–F10` полностью исчезает.

---

## 4. Подтверждённые пробелы, несоответствия и дублирования в репозитории

### 4.1. Реализованные в коде, но отсутствующие в `F01`–`F19`

| Подсистема / формулы | Реализация в коде | Отражение в `PCL-*` / `F-00x` / `docs` | Статус в `F01`–`F19` |
| :--- | :--- | :--- | :--- |
| Площади и длины 5 окружностей ($K_a, K_b, K_c, K_i, K_o$) | `canonicalFourCircles.ts:141–156, 239–275`, `FourCirclesModel.ts` | `PCL-C10, D15, G26` | **Отсутствуют** (есть только радиусы `F14–F17`). |
| Центральное тождество корней $\sqrt{\operatorname{Area}(K_a)}+\sqrt{\operatorname{Area}(K_b)}=\sqrt{\operatorname{Area}(K_c)}+\sqrt{\operatorname{Area}(K_i)}$ | `canonicalFourCircles.ts:323–325`, `FourCirclesValidators.ts` (`central_sqrt_identity`) | `PCL-E16`, `F-006` | **Отсутствует.** |
| Пифагорово тождество площадей кругов и контраст $-K_i$ | `canonicalFourCircles.ts:326–328`, `canonicalValidators.ts:186–188` | `PCL-C11, E17`, `F-006` | **Отсутствует.** |
| Теорема Фалеса: равноудалённость, прямой угол, сдвиг центров $|O_o - O_c| = c/2$ | `ThalesCircumcircle.ts:61–78`, `canonicalFourCircles.ts:264–275` | `PCL-G27, G28` | **Отсутствует.** |
| Спектральная параметризация $\rho = a_c/b_c$, $t = b/a$, экстремум $3-2\sqrt{2}$ при $t=1$, дуальность $t \leftrightarrow 1/t$ | `semanticContract.ts:82`, `FourCirclesSpectralAnalysis.ts:296` | `PCL-F18–F24, G29` | **Отсутствуют** (зафиксирован лишь сам символ `F19`). |
| Оператор однородного масштабирования $\lambda$ (`scaleTriangleGeometry`) | `ThalesCircumcircle.ts:142–190`, `App.tsx:213`, `SpectralAnalysisPanel.tsx:123` | `PCL-G30`, `ADAPTIVE_COORDINATE_SYSTEM.md` | **Отсутствует.** |
| Высота и ортогональные проекции на гипотенузу ($h_c, c_a, c_b$) | `RightTriangle.ts:37–47` | `PCL-A04` | **Отсутствуют.** |
| Законы дуг и соответствия долей (Эксп. 01–06, `L-01`–`L-08`) | `src/math/experiments/*.ts` (включая `arcSideAreaCorrespondence.ts:47–112`) | `F-007`, `CANONICAL_NOTATION_UI_MIGRATION_PLAN.md` | **Отсутствуют.** |
| Модуль 10: Шесть окружностей ($K_A^*, K_B^*, \rho_A, \rho_B$) | `src/math/SixCircleRelations.ts`, `src/math/SixCircleRelationsModel.ts` | `docs/research/SIX_CIRCLE_RELATIONS.md` | **Отсутствуют.** |
| Кросс-движковый маппинг TPE/TGP ↔ Canon | `src/integrations/tpe/canonicalMapper.ts`, `digestVerifier.ts` | `docs/integration/TPE_CANON_PASSPORT_CONTRACT.md`, `TPE_CANON_CONSISTENCY_REPORT.md` | **Отсутствуют.** |

### 4.2. Критические расхождения и задокументированные ограничения

1. **Противоречие между фактическим кодом $K_c, K_o$ и черновиком UI-миграции:**  
   - В **реальном коде** (`src/canonical/canonicalFourCircles.ts:203–210, 255, 271–274` и `src/math/ThalesCircumcircle.ts:75–78`, паспорт `PCL-G28`) квадрат $Q_c$ строится **вовне** от гипотенузы $AB$, поэтому центр вписанной в него окружности $K_c$ равен $O_c = \left(\frac{a+b}{2}, \frac{a+b}{2}\right)$, а центр окружности Фалеса $K_o$ равен $O_o = \left(\frac{a}{2}, \frac{b}{2}\right)$. Окружности $K_c$ и $K_o$ **метрически конгруэнтны** ($R_c = R_o = c/2$, $\operatorname{Area}(K_c)=\operatorname{Area}(K_o)$, $C_c=C_o$), но их центры разнесены на $|O_o - O_c| = \frac{c}{2} > 0$.  
   - Напротив, в нереализованном проектном плане `docs/architecture/CANONICAL_NOTATION_UI_MIGRATION_PLAN.md` (строки 150, 155, 222–224) ошибочно утверждается $O_c = O_o = (a/2, b/2)$ и $K_c \equiv K_o$. При проектировании R-паспортов источником истины является **реальный код** (`PCL-G28`: метрическое равенство при геометрическом сдвиге центров на $c/2$).
2. **Дуализм координатных конвенций (Legacy Leg-Indexed vs Canonical Opposite-Side):**  
   - `src/canonical/canonicalFourCircles.ts` использует стандарт `CANONICAL_OPPOSITE_SIDE_V1`: $C=(0,0)$, $A=(0, b_{\text{c}})$, $B=(a_{\text{c}}, 0)$, $a_{\text{c}} = |BC|$ (против $A$), $b_{\text{c}} = |AC|$ (против $B$).  
   - Рабочий runtime UI (`src/math/FourCirclesModel.ts`, `RightTriangle.ts`, `IncenterPartition.ts`, `SixCircleRelationsModel.ts`) использует legacy-конвенцию $O=(0,0)$, $A=(0, a_{\text{leg}})$, $B=(b_{\text{leg}}, 0)$, где `a` — вертикальный катет $|OA|$, `b` — горизонтальный катет $|OB|$. Переходной мост задан в `src/canonical/legacyMapping.ts` и `src/integrations/tpe/canonicalMapper.ts`.  
   - В `src/math/SixCircleRelations.ts:18–34` также применена legacy-конвенция ($a=|OA|, b=|OB|$), где $A$ — вершина на $+Oy$, $B$ — на $+Ox$, а $\cos A = a/c$, $\cos B = b/c$.
3. **Заглушка в UI спектрального разбиения инцентра (`IncenterPartitionSpectralPanel.tsx`):**  
   Как честно зафиксировано в `docs/canonical/06_CANONICAL_SPECTRAL_ANALYSIS.md` (строки 36–47), панель `IncenterPartitionSpectralPanel.tsx` рендерит статические жёстко заданные кривые Безье и литерал `Δ = 0.000`, а не реальную выборку из `IncenterPartition.ts` (в отличие от `SpectralAnalysisPanel.tsx`, который строит реальные кривые через `FourCirclesSpectralAnalysis.ts`).
4. **Неподтверждённые гипотезы и нереализованные разделы:**  
   - `docs/MATHEMATICAL_PROOFS.md` (раздел 6) и `docs/VERIFICATION_MATRIX.md` (раздел 3) перечисляют расширения на вневписанные окружности, дискретный гармонический анализ (DFT) и неевклидовы треугольники со статусами `CONJECTURE` / `ANALOGY` — **в коде они не реализованы**.  
   - В `docs/research/SIX_CIRCLE_RELATIONS.md` (строка 78) маркирует универсальный инвариант шести окружностей как `HYPOTHESIS`; доказано, что $(\rho_A+\rho_B)/r$ не постоянно (от $0.89293$ для $(4,4,4\sqrt{2})$ до $1.00220$ для $(24,7,25)$ и стремится к $4 - 2\sqrt{2} \approx 1.17157$ при $t \to 0^+$ или $t \to +\infty$).
   - В `src/math/experiments/arcClassification.ts` и документах зафиксирована опровергнутая (`REFUTED`) гипотеза «предела ёмкости» $L_{\max} = \pi r / 2$.
5. **Выявленные границы численной обусловленности (IEEE-754 float64):**  
   - **Бесвычитательный `r` vs разностный `(a+b-c)/2`:** при $t = 10^{-8}$ (`a=1e-8, b=1`) форма `r = (a/(a+b+c))*b` совпадает с рядом Тейлора $t/2 - t^2/4$ до `~0` относительной ошибки, тогда как разностная форма `(a+b-c)/2` теряет значимые разряды (`relErr ≈ 1.08e-9`).  
   - **Потеря разрядности в прямой разности `areaMinusAll` при экстремальной асимметрии:** при $(1, 10^4)$ величина $\operatorname{Area}(K_c) \approx 7.854 \times 10^7$ на 8 порядков больше $\operatorname{Area}(K_i) \approx 0.7854$, поэтому прямая разность `areaKa + areaKb - areaKc - areaKi` имеет точность порядка float64 ULP от $K_c$ ($\approx 1.49 \times 10^{-8}$), хотя относительная невязка к $K_c$ остаётся порядка $10^{-16}$.  
   - **Обусловленность $\tan(\operatorname{atan2}(a, b))$ при больших $\rho$:** при $\rho = 10^4$ угол $\alpha = \operatorname{atan2}(10^4, 1)$ близок к $\pi/2$, где ошибка округления угла усиливается производной $\sec^2(\alpha) = 1 + \rho^2 \approx 10^8$ (число обусловленности $\kappa \approx \rho$, относительная ошибка $\approx 9.46 \times 10^{-13}$).

---

## 5. Строгий анализ параметрической декомпозиции в пространстве $(t, \lambda)$

В терминах ортогональных координат пространства конфигураций (в runtime-обозначениях $t = b_{\text{leg}}/a_{\text{leg}} \equiv \rho = a_{\text{c}}/b_{\text{c}}$ и масштабе $\lambda = c / c_0$, где в UI зафиксировано $c_0 = 5$, а в `scaleTriangleGeometry(baseA, baseB, lambda)` используется относительный множитель при фиксированной базовой паре $(a_0, b_0)$):

$$a(t, \lambda) = \frac{\lambda c_0}{\sqrt{1 + t^2}}, \qquad b(t, \lambda) = \frac{\lambda c_0\, t}{\sqrt{1 + t^2}}, \qquad c(\lambda) = \lambda c_0.$$

*(При канонической замене $a_{\text{c}} = \frac{\lambda c_0 \rho}{\sqrt{1+\rho^2}}, \; b_{\text{c}} = \frac{\lambda c_0}{\sqrt{1+\rho^2}}$ все нижеприведённые степени однородности сохраняются дословно.)*

| Категория зависимости | Математические объекты и величины | Обоснование / степень однородности по $\lambda$ |
| :--- | :--- | :--- |
| **1. Не зависят ни от $t$, ни от $\lambda$ (глобальные константы и нормированные константы Фалеса)** | $\gamma = 90^\circ$, $\varphi_C = 90^\circ$, $w_C^{\text{arc}} = \frac{1}{4}$, $K_o/K_c = 1$, $L_o/L_c = 1$, $D_o/c = 1$, $R_o/c = \frac{1}{2}$, глобальный экстремум $\max_{t>0} \frac{K_i}{K_c} = 3 - 2\sqrt{2}$ (достигается при $t=1$). | Безразмерные геометрические константы ($\deg_\lambda = 0$, $\partial/\partial t = 0$). |
| **2. Зависят только от $t$ (формовые / безразмерные величины)** | $\rho \equiv t$, углы $\alpha, \beta, \varphi_A, \varphi_B, \psi_A, \psi_B$, спектральные отношения $K_x/K_c$, $R_x/R_c$, $D_x/D_c$, $C_x/C_c$ ($x \in \{a,b,c,i,o\}$), доли площадей кругов, доли сторон и подтреугольников $w_k^{\text{area}} = w_k^{\text{side}}$, доли дуг $w_k^{\text{arc}}$, нормированный контраст $-K_i/K_c$, отношения шести окружностей $\rho_A/r, \rho_B/r, (\rho_A+\rho_B)/r, (K_A^*+K_B^*)/K_c$, `alphaRatio`, `betaRatio`. | Однородные функции степени $\deg_\lambda = 0$; сохраняются при любой гомотетии $\lambda > 0$. |
| **3. Зависят только от $\lambda$ (при фиксированном опорном $c_0$)** | Гипотенуза $c = \lambda c_0$, радиус и диаметр Фалеса $R_o = R_c = \frac{\lambda c_0}{2}$, $D_o = D_c = \lambda c_0$, длина окружности $C_o = C_c = \pi \lambda c_0$, площадь $\operatorname{Area}(K_o) = \operatorname{Area}(K_c) = \frac{\pi (\lambda c_0)^2}{4}$, площадь квадрата $\operatorname{Area}(Q_c) = (\lambda c_0)^2$, сдвиг центров $|O_o - O_c| = \frac{\lambda c_0}{2}$. | Поскольку $\lambda$ определено через гипотенузу ($\lambda = c/c_0$), любые чисто $c$-зависимые метрики отцепляются от $t$ ($\deg_\lambda = 1$ для длин, $\deg_\lambda = 2$ для площадей). *(Примечание: в модели нормировки на единичный катет $a=1, b=t$ из `evaluateParametricFourCircles` величины $c^*(t)=\sqrt{1+t^2}$ и $K_o^*(t)$ зависят от $t$, так как там фиксирован катет $a=1$, а не $c_0$.)* |
| **4. Зависят от обоих параметров $(t, \lambda)$** | Катеты $a, b$; площадь $S$; периметр $P$ и полупериметр $p$; инрадиус $r$; координаты центров $I=(r,r), O_a, O_b, O_c, O_o$; подтреугольники $S_A, S_B, S_C$; площади квадратов $Q_a, Q_b$; площади $K_a, K_b, K_i$ и их длины окружностей; высота $h_c$ и проекции $c_a, c_b$; радиусы шести окружностей $\rho_A, \rho_B$ и их площади $K_A^*, K_B^*$; длины дуг $L_A, L_B, L_C$. | $\mathbf{x}(t, \lambda) = \lambda\,\mathbf{x}(t, 1)$: линейные величины ($\deg_\lambda = 1$), квадратичные величины ($\deg_\lambda = 2$). |
| **5. Инвариантные уравнения (выполняются тождественно $\forall (t, \lambda) \in \mathbb{R}_{>0}^2$)** | $a^2+b^2=c^2$; $S=S_A+S_B+S_C=pr$; $\operatorname{Area}(Q_c)=\operatorname{Area}(Q_a)+\operatorname{Area}(Q_b)$; $\operatorname{Area}(K_a)+\operatorname{Area}(K_b)=\operatorname{Area}(K_c)$; $\operatorname{Area}(K_a)+\operatorname{Area}(K_b)-\operatorname{Area}(K_c)-\operatorname{Area}(K_i)=-\operatorname{Area}(K_i)$; $\sqrt{\operatorname{Area}(K_a)}+\sqrt{\operatorname{Area}(K_b)}=\sqrt{\operatorname{Area}(K_c)}+\sqrt{\operatorname{Area}(K_i)}$; $(\tan\frac{\varphi_A}{2}-1)(\tan\frac{\varphi_B}{2}-1)=2$ (Эксп. 05); $K_o=K_c$, $|O_o-O_c|=c/2$; $(r-\rho_A)/\sin(A/2) = r+\rho_A$. | Законы связности (`R-RELATION`), алгебраически сохраняющиеся на всём двухпараметрическом многообразии $(t, \lambda)$. |

---

## 6. Таксономия сущностей F/R, отдельный класс `FRAME_MAPPING` и критерии допуска в слой R

Вся математическая база стенда разделяется на два непересекающихся математических уровня (`F` и `R`), дополняемых отдельным адаптерным классом преобразования представлений **`FRAME_MAPPING`** (для междевижкового/межкоординатного моста `R14`, который не смешивается с внутренними математическими подтипами слоя `R`). Термин «тензор» не используется ни для скалярных, ни для векторных связей.

### 6.1. Уровень `F` — Паспорта формул

1. **`F-BASE` (Основания и фундаментальные определения/законы):**  
   Первичные определения геометрических объектов/мер и базовые аксиоматически-доказанные законы, не выражающие межуровневой связности подсистем стенда (`F01`, `F03`, `F11`, `F12`, определения площадей кругов и длин окружностей, аксиома $r \perp \text{сторонам}$).
2. **`F-DERIVED` (Производные формулы отдельных объектов и локальных метрик):**  
   Однообъектные или локально-замкнутые вычислительные выражения (координаты центров, точек касания, радиусы отдельных окружностей, площади отдельных подтреугольников, высота/проекции треугольника: `F02`, `F04`, `F05`, `F06`, `F07–F09`, `F14–F18`, формула $\rho_A, \rho_B$).

### 6.2. Уровень `R` — Паспорта математических отношений (`R-RELATION`, строго 6 подтипов)

| Подтип `R-RELATION` | Назначение | Пример из стенда |
| :--- | :--- | :--- |
| `CONSTANT_COEFFICIENT` | Фиксированный нетривиальный безразмерный геометрический коэффициент, возникающий при редукции между двумя разными классами объектов/мер. | $w_C^{\text{arc}} = \varphi_C/360^\circ = 1/4$ (доля дуги при прямом угле); $\max(K_i/K_c) = 3 - 2\sqrt{2}$ (`R09`). *(Тривиальные константы из определения фигуры, например $\pi/4$ в $\pi d^2/4$, сюда **не** входят.)* |
| `PARAMETRIC_COEFFICIENT` | Безразмерный параметр, задающий отображение координат треугольника в пространство формы/углов. | $\rho = a_c/b_c \equiv t = b_{\text{leg}}/a_{\text{leg}}$ (`R06`, `F19`, `PCL-F18`); $\sin(A/2) = \sqrt{(c-a)/(2c)}$ (`SixCircleRelations.ts`). |
| `FUNCTIONAL_RELATION` | Явная одно- или многопараметрическая функциональная кривая между семейством объектов в пространстве $t$ (или $\alpha/\beta$). | Спектральные кривые $K_x(t)/K_c(t)$, $R_x(t)/R_c(t)$ (`R07`, `PCL-F20, F21`), дуальные законы $t \leftrightarrow 1/t$ (`R08`, `PCL-F22`), кривые $\rho_A(t)/r(t)$, $\rho_B(t)/r(t)$ (`R11`). |
| `JOINT_INVARIANT` | Замкнутое тождество, баланс или константное соотношение, связывающее $\ge 2$ формул `F` / подсистем и сохраняющееся $\forall (t, \lambda)$. | $\sqrt{\operatorname{Area}(K_a)}+\sqrt{\operatorname{Area}(K_b)}=\sqrt{\operatorname{Area}(K_c)}+\sqrt{\operatorname{Area}(K_i)}$ (`R01`); контраст $-K_i$ (`R02`); семейство `R03` (`R03a`: $S=pr$, `R03b`: $S_A+S_B+S_C=S$); `R04`: $\operatorname{Area}(Q_c)=\operatorname{Area}(Q_a)+\operatorname{Area}(Q_b)$; Фалесово сопряжение $K_o=K_c, |O_o-O_c|=c/2$ (`R05`). |
| `SCALING_OPERATOR` | Закон геометрического преобразования целого ансамбля величин при гомотетии $\lambda > 0$ или ренормировке $(a, b) \mapsto (1, t)$. | Оператор гомотетии $\lambda$ (`R10`, `PCL-G30`, `scaleTriangleGeometry`) со степенями однородности $1$ и $2$; обратное отображение `legsFromRatioAndHypotenuse` (`PCL-F24`). |
| `SENSITIVITY_RELATION` | Производная чувствительность, предельное поведение или устойчивость/обусловленность при $t \to 0^+, t \to +\infty, t \to 1$. | Вырождение $r/c = \frac{t}{2} - \frac{t^2}{4} + O(t^3) \sim \frac{t}{2}$ и $\frac{\operatorname{Area}(K_i)}{\operatorname{Area}(K_c)} = \left(\frac{2r}{c}\right)^2 = t^2 - t^3 + O(t^4) \sim t^2$ при $t \to 0^+$ (и $\sim t^{-2}$ при $t \to +\infty$); экстремальная стационарность $\partial(K_i/K_c)/\partial t = 0$ при $t=1$; анализ обусловленности `r` (`ab/(a+b+c)` vs `(a+b-c)/2`), `areaMinusAll` и `tan(atan2)` (`R13`). *(Ранее ошибочно указанный в черновике коэффициент `4t^2` исправлен на точный `t^2` и подтверждён рядом Тейлора и прямым тестом `frRelations.test.ts`.)* |

### 6.3. Отдельный адаптерный класс представлений (`FRAME_MAPPING`)

Операции переиндексации координатных осей и согласования форматов разных вычислительных движков (`LEGACY_LEG_INDEXED` $\leftrightarrow$ `CANONICAL_OPPOSITE_SIDE_V1` $\leftrightarrow$ `TPE/TGP`, узел **`R14`**) **не являются** гомотетическим оператором `SCALING_OPERATOR` и не относятся к 6 внутренним математическим подтипам `R-RELATION`. Для них выделен отдельный класс **`FRAME_MAPPING`** с типом ребра `MAPS_FRAME`, фиксирующий обратимую инволюцию $(a_{\text{leg}}, b_{\text{leg}}) \leftrightarrow (b_{\text{c}}, a_{\text{c}})$ при сохранении скалярных инвариантов.

### 6.4. Критерии отбора и строгая эпистемическая таксономия

Отношение или коэффициент **получает паспорт R** тогда и только тогда, когда выполняются **все четыре условия**:
1. **Межобъектная связность:** связывает не менее двух различных `F`-сущностей, геометрических подсистем или переводит конфигурацию в параметрическое пространство $(t, \lambda)$.
2. **Неэквивалентность тривиальному переобозначению:** не является простым пересчётом одного объекта через собственную геометрическую константу (например, $D = 2R$, $P = 2\pi R$, $\pi/4$ в площади круга или $1/2$ в определении полупериметра остаются внутри `F`-паспортов).
3. **Эвристическая или верификационная значимость для стенда:** либо служит контрольным инвариантом в валидаторах/тестах, либо задаёт спектральную/масштабную кривую или аналитический экстремум/закон преобразования.
4. **Раздельная эпистемическая верификация:** прохождение юнит-теста **не** является математическим доказательством. Математический статус (`mathematical_status`: `PROVEN` | `ANALYTICALLY_VERIFIED` | `EXPERIMENTAL` | `HYPOTHESIS` | `UNVERIFIED` | `REFUTED`) и статус программной проверки (`verification_status`: `NUMERICALLY_VERIFIED` | `EXPERIMENTAL` | `UNVERIFIED`) фиксируются **раздельно** (без смешивающего ярлыка `PROVEN_AND_VERIFIED`).

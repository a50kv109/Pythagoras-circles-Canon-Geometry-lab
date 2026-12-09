# FR_VALIDATION_REPORT — Отчёт о корректирующей инженерной проверке и валидации системы паспортов F/R

**Проект:** `pythagoras-circles-canon-geometry-lab` (*Pythagoras Circles — Canonical Geometry Research Laboratory*)  
**Этап:** Фаза 2 — корректирующая инженерная проверка (Corrective Engineering Review) пакета документации `F/R`  
**База проверки:** Актуальный код `src/canonical/`, `src/math/`, `src/integrations/tpe/`, существующие 19 наборов тестов `src/tests/`, новый изолированный набор `src/tests/frRelations.test.ts`, документы `docs/MATHEMATICAL_PROOFS.md`, `docs/FORMULA_PASSPORTS.md`, `docs/canonical/`, `docs/semantic-formula-passports/`.

---

## 1. Исправление 4 выявленных проблем ревью (Issues #1–#4)

### Проблема #1 (`R13`): Ошибочная асимптотика $K_i/K_c \sim 4t^2$ исправлена на точную $K_i/K_c \sim t^2$
В исходной версии `FR_ARCHITECTURE_AUDIT.md` (строка 143) фигурировало ошибочное выражение $K_i/K_c \sim 4t^2$ при $t \to 0^+$.

**Точный аналитический вывод:**  
Пусть $t = b_{\text{leg}}/a_{\text{leg}} = a_{\text{c}}/b_{\text{c}} > 0$ (в силу однородности можно положить единичный опорный катет $1$ и второй катет $t$). Тогда:
$$c = \sqrt{1 + t^2} = 1 + \frac{t^2}{2} - \frac{t^4}{8} + O(t^6),$$
$$r = \frac{1 + t - \sqrt{1+t^2}}{2} = \frac{t}{2} - \frac{t^2}{4} + \frac{t^4}{16} + O(t^6) \qquad (t \to 0^+),$$
$$\frac{r}{c} = \frac{r}{\sqrt{1+t^2}} = \frac{t}{2} - \frac{t^2}{4} + O(t^3) \sim \frac{t}{2}.$$
Так как диаметр вписанного круга равен $2r$, а диаметр $K_c$ равен $c$ ($R_c = c/2$):
$$\frac{R_i}{R_c} = \frac{2r}{c} = t - \frac{t^2}{2} + O(t^3) \sim t,$$
$$\frac{\operatorname{Area}(K_i)}{\operatorname{Area}(K_c)} = \left(\frac{2r}{c}\right)^2 = \left(t - \frac{t^2}{2} + O(t^3)\right)^2 = \mathbf{t^2 - t^3 + O(t^4) \sim t^2} \quad (t \to 0^+).$$
По дуальности $t \leftrightarrow 1/t$ (`R08`) при $t \to +\infty$ справедливо $\frac{\operatorname{Area}(K_i)}{\operatorname{Area}(K_c)} \sim t^{-2}$. Коэффициент при $t^2$ строго равен **$1$**, а не $4$ (что также согласуется с `MATHEMATICAL_PROOFS.md`, разд. 5, п. 2 и подтверждено численно в `frRelations.test.ts`). Ошибка в `FR_ARCHITECTURE_AUDIT.md` (строка 143) полностью исправлена с приведением разложения до $O(t^4)$.

### Проблема #2 (`R03` / `R03a` / `R03b`): Унификация семейства и узлов разрыва цикла `F06–F10`
Устранена двусмысленность между единым идентификатором `R03` и двумя узлами `R03a` / `R03b` во всех пяти документах (`FR_ARCHITECTURE_AUDIT.md`, `R_PASSPORT_SPECIFICATION.md`, `FR_DEPENDENCY_MODEL.md`, `R_PASSPORT_CANDIDATES.md`, `FR_MIGRATION_PLAN.md`):
- **`R03`** зафиксирован как **идентификатор семейства** (*Incenter Partition Coupling*), а не одиночная вершина графа;
- **`R03a`** — самостоятельный узел графа $G$ для общего тождества произвольного треугольника $S = pr = \frac{r(a+b+c)}{2}$ с входами `F-BASE(r⊥), F04` (не зависит от `F06`);
- **`F06`** — формула инрадиуса прямоугольного треугольника $r = \frac{ab}{a+b+c} = \frac{a+b-c}{2}$, выводимая из `F01, F02, R03a`;
- **`R03b`** — самостоятельный узел графа $G$ для вычислительной согласованности подтреугольников $S_A + S_B + S_C = S = pr$ с входами `F02, F04, F06, F07–F09, R03a`.

### Проблема #3 (`R14`): Выделение в отдельный адаптерный класс `FRAME_MAPPING`
Маппинг координатных систем `LEGACY_LEG_INDEXED` $\leftrightarrow$ `CANONICAL_OPPOSITE_SIDE_V1` $\leftrightarrow$ `TPE/TGP` (**`R14`**) больше не смешивается с подтипом `SCALING_OPERATOR`:
- Внутренние математические подтипы `R-RELATION` сохранены строго в составе **6** геометрико-аналитических категорий (`CONSTANT_COEFFICIENT`, `PARAMETRIC_COEFFICIENT`, `FUNCTIONAL_RELATION`, `JOINT_INVARIANT`, `SCALING_OPERATOR`, `SENSITIVITY_RELATION`);
- Для преобразований систем отсчёта и форматов движков введён отдельный изолированный класс **`FRAME_MAPPING`** с типом ребра `MAPS_FRAME`.

### Проблема #4: Раздельная эпистемическая таксономия вместо `PROVEN_AND_VERIFIED`
Ярлык `PROVEN_AND_VERIFIED` полностью удалён из спецификации (`R_PASSPORT_SPECIFICATION.md`), таблицы кандидатов (`R_PASSPORT_CANDIDATES.md`), модели зависимостей (`FR_DEPENDENCY_MODEL.md`), аудита (`FR_ARCHITECTURE_AUDIT.md`) и плана миграции (`FR_MIGRATION_PLAN.md`). Введены два ортогональных поля:
- **`mathematical_status`:** `PROVEN` | `ANALYTICALLY_VERIFIED` | `EXPERIMENTAL` | `HYPOTHESIS` | `UNVERIFIED` | `REFUTED`;
- **`verification_status`:** `NUMERICALLY_VERIFIED` | `EXPERIMENTAL` | `UNVERIFIED`.
Прохождение автотестов устанавливает только `NUMERICALLY_VERIFIED` и никогда не подменяет математическое доказательство. Особо перепроверены `R09` (`PROVEN` через $\sqrt{2}\sin(\alpha+\pi/4)-1$ в `MATHEMATICAL_PROOFS.md` Prop. 7 + `NUMERICALLY_VERIFIED` по сетке и $f'(1)=0$), `R11` (разделены доказанные формулы радиусов/касаний, аналитически проверенный предел $4-2\sqrt{2}$, открытая `HYPOTHESIS` и `REFUTED` константа), `R12` (разделены доказанные `L-01..06, L-08, w_C^arc=1/4`, аналитико-численные корни `L-07` и `REFUTED` $L_{\max}$) и `R13` (`ANALYTICALLY_VERIFIED` + `NUMERICALLY_VERIFIED`).

---

## 2. Математический аудит отношений `R01`–`R14`

Все отношения проверены на размерностную однородность, область допустимости $(a, b) \in \mathbb{R}_{>0}^2$, поведение при гомотетии $\lambda > 0$ ($\mathbf{x}(\lambda) = \lambda^k \mathbf{x}(1)$) и пределы вырождения $t \to 0^+, t \to +\infty, t = 1$:

| ID | Формула / суть | Домен | Размерность / $\deg_\lambda$ | Входные `F`/`R` | Аналитика | Численный тест | Итог (`math` / `verif`) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `R01` | $\sqrt{\operatorname{Area}(K_a)}+\sqrt{\operatorname{Area}(K_b)}=\sqrt{\operatorname{Area}(K_c)}+\sqrt{\operatorname{Area}(K_i)}$ | $a,b>0, \gamma=90^\circ$ | $[L]$, $\deg_\lambda=1$ | `F01, F06, F14–F16` | Вывод через $a+b=c+2r$ (`MATHEMATICAL_PROOFS.md`) | `geometry.test.ts`, `test01`, `frRelations.test.ts` | `PROVEN` / `NUMERICALLY_VERIFIED` |
| `R02` | $\operatorname{Area}(K_a)+\operatorname{Area}(K_b)=\operatorname{Area}(K_c)$; дефект с $K_i$ равен $-\operatorname{Area}(K_i)<0$ | $a,b>0, \gamma=90^\circ$ | $[L^2]$, $\deg_\lambda=2$ | `F01, F06, F11–F16` | Вывод Пифагора $+\pi r^2>0$ | `geometry.test.ts`, `test01`, `frRelations.test.ts` | `PROVEN` / `NUMERICALLY_VERIFIED` |
| `R03a` | $S = p r = \frac{r(a+b+c)}{2}$ | Любой невыр. $\triangle$ | $[L^2]$, $\deg_\lambda=2$ | `F-BASE(r⊥), F04` | Разложение на 3 $\triangle$ высоты $r$ (`F-004`) | `incenterPartition.test.ts`, `frRelations.test.ts` | `PROVEN` / `NUMERICALLY_VERIFIED` |
| `R03b` | $S_A + S_B + S_C = S = p r$ | $a,b>0, \gamma=90^\circ$ | $[L^2]$, $\deg_\lambda=2$ | `F02, F04, F06, F07–F09, R03a` | Сложение $\frac{ar}{2}+\frac{br}{2}+\frac{cr}{2}$ | `incenterPartition.test.ts`, `frRelations.test.ts` | `PROVEN` / `NUMERICALLY_VERIFIED` |
| `R04` | $\operatorname{Area}(Q_c) = \operatorname{Area}(Q_a) + \operatorname{Area}(Q_b)$ | $a,b>0, \gamma=90^\circ$ | $[L^2]$, $\deg_\lambda=2$ | `F01, F11, F12, F13` | Следствие $c^2 = a^2+b^2$ | `geometry.test.ts`, `frRelations.test.ts` | `PROVEN` / `NUMERICALLY_VERIFIED` |
| `R05` | $K_o \cong K_c$ ($R_o=R_c=\frac{c}{2}$), $\|O_o-O_c\|=\frac{c}{2}$, $\|O_o-V_k\|=\frac{c}{2}$ | $a,b>0, \gamma=90^\circ$ | Метрики: $1,2$; сдвиг: $\deg_\lambda=1$ | `F01, F16, F17, F18` | Теорема Фалеса + координаты (`ThalesCircumcircle.ts`) | `geometry.test.ts`, `test01`, `frRelations.test.ts` | `PROVEN` / `NUMERICALLY_VERIFIED` |
| `R06` | $\rho = \frac{a_c}{b_c} = \tan\alpha \equiv t = \frac{b_{\text{leg}}}{a_{\text{leg}}}, \alpha+\beta=90^\circ$ | $t \in (0,+\infty)$ | Безразмерн., $\deg_\lambda=0$ | `F01, F03, F19` | Определение острого угла | `semanticContract.canonical.test.ts`, `frRelations.test.ts` | `PROVEN` / `NUMERICALLY_VERIFIED` |
| `R07` | $K_a/K_c = \frac{1}{1+t^2}$, $K_b/K_c = \frac{t^2}{1+t^2}$, $K_i/K_c = \frac{(1+t-\sqrt{1+t^2})^2}{1+t^2}$, $K_o/K_c=1$ | $t \in (0,+\infty)$ | Безразмерн., $\deg_\lambda=0$ | `F06, F14–F17, R06` | Нормировка `a=1, b=t` (`MATHEMATICAL_PROOFS.md` ID 5) | `geometry.test.ts` (Sec. 6,7), `frRelations.test.ts` | `PROVEN` / `NUMERICALLY_VERIFIED` |
| `R08` | $f_a(1/t)=f_b(t)$, $f_i(1/t)=f_i(t)$, $f_c(1/t)=f_c(t)$ | $t \in (0,+\infty)$ | Безразмерн., $\deg_\lambda=0$ | `R06, R07` | Подстановка $t \mapsto 1/t$ | `geometry.test.ts`, `frRelations.test.ts` | `PROVEN` / `NUMERICALLY_VERIFIED` |
| `R09` | $\max_{t>0} R_i/R_c = \sqrt{2}-1$, $\max_{t>0} K_i/K_c = 3-2\sqrt{2}$ при $t=1$ | $t \in (0,+\infty)$ | Константа, $\deg_\lambda=0$ | `F06, F16, R06, R07` | $\sqrt{2}\sin(\alpha+\pi/4)-1$ (`MATHEMATICAL_PROOFS.md` Prop. 7) | `geometry.test.ts` (Sec. 7), `frRelations.test.ts` | `PROVEN` / `NUMERICALLY_VERIFIED` |
| `R10` | $\mathbf{x}(t,\lambda)=\lambda^k\mathbf{x}(t,1)$; `legsFromRatioAndHypotenuse` | $\lambda>0$; clamp $[1/75,75]$ | Оператор однородности | `F01–F18, R01–R05, R07` | Однородность $k\in\{0,1,2\}$ | `geometry.test.ts` (Sec. 10), `frRelations.test.ts` | `PROVEN` / `NUMERICALLY_VERIFIED` |
| `R11` | $\rho_A=r\frac{1-\sin(A/2)}{1+\sin(A/2)}$, $\rho_B=r\frac{1-\sin(B/2)}{1+\sin(B/2)}$, $\|I-C_A\|=r+\rho_A$; предел $4-2\sqrt{2}$ | $a,b>0$ | $\rho_{A,B}$: $\deg_\lambda=1$; отн.: $0$ | `F01, F05, F06, R06` | Вывод касания (`SIX_CIRCLE_RELATIONS.md`); предел $t\to 0^+$ | `sixCircleRelations.test.ts`, `frRelations.test.ts` | Формулы `PROVEN`, предел `ANALYTICALLY_VERIFIED`, инв. `HYPOTHESIS` / `NUMERICALLY_VERIFIED` |
| `R12` | $w_C^{\text{arc}}=1/4$; `L-01..06, L-08` ($\psi_C=135^\circ$); `L-07` ($w^{\text{arc}}\ne w^{\text{area}}$) | $t \in (0,+\infty)$ | Безразмерн., $\deg_\lambda=0$ | `F03, F06, F07–F09, R03b, R06` | Алгебраические законы `L-01..06,08`; IVT для корней `L-07` | `experiment01..06`, `frRelations.test.ts` | `L-01..06,08`: `PROVEN`; корни `L-07`: `ANALYTICALLY_VERIFIED`; $L_{\max}$: `REFUTED` / `NUMERICALLY_VERIFIED` |
| `R13` | $\frac{r}{c}\sim\frac{t}{2}$, $\frac{K_i}{K_c}=t^2-t^3+O(t^4)\sim t^2$ ($t\to 0^+$), $\sim t^{-2}$ ($t\to\infty$); $f'(1)=0$; обусловленность | $t\to 0^+, 1, \infty$ | Безразмерн. асимптотики и $\kappa$ | `F01, F06, R02, R06, R07, R09` | Ряды Тейлора, производная, числа обусловленности | `test04`, `frRelations.test.ts` | `ANALYTICALLY_VERIFIED` / `NUMERICALLY_VERIFIED` |
| `R14` | `(a_leg, b_leg) <-> (b_c, a_c)` $\leftrightarrow$ TPE 1.1.0 (`FRAME_MAPPING`) | $a,b>0$ | Сохраняет все скаляры; $t\leftrightarrow 1/\rho$ | `F01–F19, PCL-A01..G30` | Биекция фреймов (`legacyMapping.ts`, `canonicalMapper.ts`) | `semanticContract.canonical.test.ts`, `tpeIntegration.test.ts`, `frRelations.test.ts` | `ANALYTICALLY_VERIFIED` / `NUMERICALLY_VERIFIED` |

---

## 3. Результаты многоконфигурационных численных экспериментов (наблюдаемые данные)

Все приведённые ниже значения получены непосредственным запуском вычислительного ядра (`calculateCanonicalFourCircles`, `calculateSixCircleRelationsExplicit`, `evaluateParametricFourCircles`, `scaleTriangleGeometry`, `src/tests/frRelations.test.ts`).

### 3.1. Матрица треугольников для `R01`, `R02`, `R03b`, `R05`, `R06`

| Конфигурация `(sideA, sideB)` | `R01` `relErr` ($\sqrt{K_a}+\sqrt{K_b}$ vs $\sqrt{K_c}+\sqrt{K_i}$) | `R02` фактич. `areaMinusAll` | `R02` ожид. `-Area(K_i)` | `R02` `absErr` | `R03b` `absErr` (`sum - S`) | `R05` `absErr` ($\|O_o-O_c\| - c/2$) | `R06` `relErr` ($\tan\alpha$ vs $\rho$) | Статус |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| Равнобедр. `(1, 1)` | `1.253e-16` | `-0.26950604222632385` | `-0.2695060422263236` | `2.220e-16` | `0` | `0` | `1.110e-16` | `PASS` |
| Пифаг. `(3, 4, 5)` | `1.432e-16` | `-3.141592653589793` | `-3.141592653589793` | `0` | `0` | `0` | `0` | `PASS` |
| Пифаг. `(5, 12, 13)` | `0` | `-12.566370614359172` | `-12.566370614359172` | `0` | `0` | `0` | `0` | `PASS` |
| Пифаг. `(7, 24, 25)` | `0` | `-28.274333882308138` | `-28.274333882308138` | `0` | `0` | `0` | `0` | `PASS` |
| Остр. дисб. `(1, 100)` | `1.588e-16` | `-0.7775640120737775` | `-0.7775640120755964` | `1.819e-12` | `0` | `0` | `0` | `PASS` |
| Обр. дисб. `(100, 1)` | `1.588e-16` | `-0.7775640120737775` | `-0.7775640120755964` | `1.819e-12` | `0` | `0` | `1.009e-14` | `PASS` |
| Малый $t$ `(1, 1e4)` | `0` | `-0.7853196255448001` | `-0.7853196255448001` | `0` | `0` | `0` | `0` | `PASS` |
| Малый масштаб `(1e-4, 1)` | `1.253e-16` | `-7.853196255448002e-9` | `-7.853196255448002e-9` | `0` | `6.776e-21` | `0` | `0` | `PASS` |
| Большой $\rho$ `(1e4, 1)` | `< 1e-11` | `strict < 0` | `-0.7853196255...` | `< 1e-10` | `< 1e-12` | `< 1e-12` | `9.461e-13` *(см. разд. 7)* | `PASS` |

### 3.2. Верификация асимптотики `R13` и устойчивости формулы `r` (`sideA = t, sideB = 1`)

| $t$ | Фактич. $(r/c)/(t/2)$ | Фактич. $(K_i/K_c)/t^2$ | Теория $1 - t$ | $\|(K_i/K_c)/t^2 - (1-t)\|$ | `relErr` `r = ab/(a+b+c)` к ряду | `relErr` наивной `(a+b-c)/2` | Вывод |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| `0.1` | `0.9454090923` | `0.8937983518` | `0.9` | `6.202e-3` ($\sim O(t^2)$) | `6.211e-7` *(от $O(t^4)$)* | `6.211e-7` | `PASS` |
| `0.01` | `0.9949503787` | `0.9899262561` | `0.99` | `7.374e-5` | `6.250e-12` | `6.239e-12` | `PASS` |
| `0.001` | `0.9994995004` | `0.9989992513` | `0.999` | `7.487e-7` | `0` | `1.689e-13` | `PASS` |
| `0.0001` | `0.9999499950` | `0.9998999925` | `0.9999` | `7.499e-9` | `1.355e-16` | `6.871e-14` | `PASS` |
| `1e-6` | `0.9999995000` | `0.9999990000` | `0.999999` | `7.502e-13` | `2.118e-16` | `1.267e-10` | `PASS` |
| `1e-8` | `0.9999999950` | **`0.9999999900`** | `0.99999999` | **`< 1e-15`** | **`0`** | **`1.077e-9`** *(потеря 6+ знаков)* | `PASS` *(коэф. строго 1, не 4)* |

### 3.3. Проверка шести окружностей (`R11`) и масштабирования (`R10`)

- `R11` (`calculateSixCircleRelationsExplicit`):
  - `(4, 4)`: $r = 1.17157$, $\rho_A = \rho_B = 0.52306$, $(\rho_A+\rho_B)/r = \mathbf{0.89293}$.
  - `(4, 3, 5)`: $r = 1.00000$, $\rho_A = 0.51949$, $\rho_B = 0.38197$, $(\rho_A+\rho_B)/r = \mathbf{0.90146}$.
  - `(12, 5, 13)`: $r = 2.00000$, $\rho_A = 1.34416$, $\rho_B = 0.57284$, $(\rho_A+\rho_B)/r = \mathbf{0.95850}$.
  - `(24, 7, 25)`: $r = 3.00000$, $\rho_A = 2.25660$, $\rho_B = 0.75000$, $(\rho_A+\rho_B)/r = \mathbf{1.00220}$.
  - `(1e5, 1)`: $r = 0.50000$, $(\rho_A+\rho_B)/r = \mathbf{1.171565}$ $\to 4 - 2\sqrt{2} \approx 1.171573$ (`relErr = 6.5e-6`).
- `R10` (`scaleTriangleGeometry` для $(4, 3)$ при $\lambda \in \{0.001, 0.1, 1, 10, 1000\}$): линейные метрики ($a, b, c, R_o, L_o$) масштабируются с точностью `relErr < 1e-12` как $\lambda^1$, площади ($K_a, K_b, K_c, K_i, K_o, S_c$) — как $\lambda^2$, отношения $K_i/K_c$ и $b/a$ инвариантны (`relErr < 1e-12`). Функция `legsFromRatioAndHypotenuse` сохраняет точное отношение для $t = 50$ и насыщается на $75$ при $t = 100$ (домен `[1/75, 75]`).

---

## 4. Формальный граф зависимостей $G = (V, E)$, топологический порядок и сохранность реестров

Граф $G = (V, E)$ с множеством вершин $V = F \cup R \cup M_{\text{frame}}$ и типизированными рёбрами `DERIVES`, `PARAMETRIC_OF`, `FUNCTION_OF`, `INVARIANT_UNDER`, `CONSTRAINS`, `MAPS_FRAME` проверен на ацикличность (см. `FR_DEPENDENCY_MODEL.md`, разд. 1):
1. Логический мост `F06–F10` разбит на два раздельных узла семейства `R03`:
   `F-BASE(r⊥), F04 --[DERIVES]--> R03a(S=pr)` $\implies$ `F01, F02, R03a --[DERIVES]--> F06(r)` $\implies$ `F06 --[DERIVES]--> F07..F09(S_A,S_B,S_C)` $\implies$ `F02,F04,F06,F07..F09,R03a --[CONSTRAINS]--> R03b(S_A+S_B+S_C=S)`.
2. Обратных рёбер `R → F-BASE` или циклов `F → R → F` нет. Существует полная корректная топологическая сортировка всех вершин от `Inputs(a, b)` до `R13` и адаптерного узла `R14` (`FRAME_MAPPING`).
3. **Аудит сохранности старых реестров:** проверено наличие всех 19 ID `F01`–`F19` в `docs/canonical/formula-passports/FORMULA_INVENTORY.md`, 30 паспортов `PCL-A01`–`PCL-G30` в `docs/FORMULA_PASSPORTS.md` и 7 паспортов `F-001`–`F-007` в `docs/semantic-formula-passports/`. Пересекающиеся понятия сопоставлены в `FR_DEPENDENCY_MODEL.md` (разд. 3) без переименования, удаления или слияния существующих ID.

---

## 5. Реальные результаты выполнения скриптов проекта

Все команды выполнены в среде репозитория `/app/applet` с кодом возврата `0`:

| Проверка / команда | Назначение | Результат | Зафиксированные детали |
| :--- | :--- | :---: | :--- |
| `npm run lint` (`tsc --noEmit`) | Проверка типов TypeScript по всему проекту | **PASS** | Выполнено до и после всех изменений; ошибок типизации нет |
| `npm test` | Штатный набор (5 тест-сьютов) | **PASS** | Прошли `geometry`, `incenterPartition`, `sixCircleRelations`, `tpeIntegration`, `adaptiveCoordinates` |
| Прогон всех 19 исходных `*.test.ts` | 13 файлов `src/tests/*.test.ts` + 6 файлов `src/tests/canonical/*.test.ts` | **PASS** | Все 19 из 19 сьютов (включая `experiment01..06`, `semanticFormulaPassports`, `test01..04`, `strictRootAudit`) завершились успешно |
| `npx tsx src/tests/frRelations.test.ts` | Новый изолированный набор проверки `R01`–`R14` | **PASS** | Проверены 10 конфигураций треугольников, 11 точек $t$ спектра, $\lambda \in [10^{-3}, 10^3]$, `R11`, `R12`, `R13` ($t=10^{-1}..10^{-8}$), `R14` TPE, отказ невалидных входов |
| `npm run example:tpe` | Сквозной пример импорта/верификации TPE паспортов | **PASS** | Завершён без ошибок и без изменения файлов |
| `npm run build` / `compile_applet` | Сборка приложения Vite (`vite build`) | **PASS** | 1720 модулей собрано за `1.03s` (только штатное предупреждение Vite о размере чанка > 500 kB и `__dirname` в `vite.config.ts`) |

---

## 6. Контроль регрессии

Подтверждено **нулевое вмешательство** в рабочий код и историческую базу паспортов:
- Не модифицировались файлы в `src/math/*`, `src/canonical/*`, `src/integrations/*`, `src/components/*`, `src/i18n/*`, `package.json`.
- Не модифицировались существующие файлы тестов в `src/tests/` и `src/tests/canonical/`.
- Не модифицировались паспорта `F01`–`F19`, `PCL-A01`–`PCL-G30`, `F-001`–`F-007` и отчёты в `docs/integration/`.
- Все изменения локализованы исключительно в пяти архитектурных документах `/docs/architecture/` (`FR_ARCHITECTURE_AUDIT.md`, `R_PASSPORT_SPECIFICATION.md`, `FR_DEPENDENCY_MODEL.md`, `R_PASSPORT_CANDIDATES.md`, `FR_MIGRATION_PLAN.md`), новом отчёте `docs/architecture/FR_VALIDATION_REPORT.md` и новом изолированном тест-файле `src/tests/frRelations.test.ts`.

---

## 7. Выявленные проблемы, тонкости обусловленности и документальные дефекты

1. **Исправленная ошибка документации `4t^2` в `R13`:** коэффициент разложения $K_i/K_c$ при $t \to 0^+$ равен $1$ ($t^2 - t^3 + O(t^4)$), а не $4$; исправлено в `FR_ARCHITECTURE_AUDIT.md`.
2. **Обусловленность $\tan(\operatorname{atan2}(a, b))$ при больших $\rho$ (`R06`):** при `(sideA=1e4, sideB=1)` ($\rho = 10^4$) вычисление `Math.tan(Math.atan2(1e4, 1))` даёт `9999.99999999054` (`relErr = 9.46e-13 > 1e-13`), так как округление угла вблизи $\pi/2$ усиливается производной $\sec^2\alpha = 1 + \rho^2 \approx 10^8$ ($\kappa \approx \rho$). Это свойство IEEE-754 арифметики учтено в допусках `frRelations.test.ts` (`Math.max(1e-13, rho * 1e-15)`).
3. **Потеря знаков при прямом вычитании `areaMinusAll` на острых пропорциях (`R02`):** при `(1, 100)` и `(100, 1)` прямая разность `areaKa + areaKb - areaKc - areaKi` отличается от `-areaKi` на `1.819e-12` (`relErr ≈ 2.34e-12`), поскольку $\operatorname{Area}(K_c) \approx 7854.76$ имеет шаг float64 ULP $\approx 1.82 \times 10^{-12}$. При более экстремальном дисбалансе (`1, 1e4`) относительная ошибка к `areaKc` остаётся малой ($\le 10^{-14}$), но прямая разность по сравнению с эталоном `-areaKi` принципиально ограничена масштабом $K_c$.
4. **Ограничение диапазона `legsFromRatioAndHypotenuse` (`R10`):** функция (`FourCirclesSpectralAnalysis.ts:507–540`) ограничивает катеты отрезком `[0.2, 15]`, поэтому неискажённое отношение $b/a = t$ сохраняется строго при $t \in [1/75, 75]$ (проверено в `frRelations.test.ts`).
5. **Ошибочное утверждение $O_c = O_o$ в проектном черновике UI:** `docs/architecture/CANONICAL_NOTATION_UI_MIGRATION_PLAN.md:150, 155` до сих пор утверждает $O_c = O_o = (a/2, b/2)$ вопреки реальному коду (`canonicalFourCircles.ts:271–274`, `ThalesCircumcircle.ts:75–78`, `PCL-G28`), где $|O_o - O_c| = c/2 > 0$. Правка этого черновика запланирована в Фазе 1 (`FR_MIGRATION_PLAN.md`).
6. **Статическая UI-заглушка `IncenterPartitionSpectralPanel.tsx`:** панель рендерит фиксированные кривые Безье и литерал `Δ = 0.000` (зафиксировано в `docs/canonical/06_CANONICAL_SPECTRAL_ANALYSIS.md`).

---

## 8. Непроверенные и незавершённые компоненты

- **Интерактивный UI и браузерный рендеринг:** визуальная отрисовка SVG/Canvas, drag-управление вершинами/ползунками, zoom/pan, hover-подсветка и переключение локалей i18n не проверялись (в данной среде отсутствует headless/интерактивный браузер).
- **Скрипт `npm run compare:tpe` (`generateTpeCanonComparison.ts`):** не запускался намеренно, поскольку перезаписывает файлы `docs/integration/TPE_CANON_CONSISTENCY_REPORT.md` и `.json` (эквивалентная проверка TPE-логики выполнена через `tpeIntegration.test.ts` и `npm run example:tpe`).
- **Целевые файлы паспортов `docs/canonical/relation-passports/R01..R14` и структурный валидатор `frRegistryIntegrity.test.ts`:** относятся к следующим фазам (Фазы 1–4 дорожной карты `FR_MIGRATION_PLAN.md`) и на текущем этапе проектирования ещё не создавались.
- **Направления `CONJECTURE` / `ANALOGY` (`MATHEMATICAL_PROOFS.md`, разд. 6):** вневписанные окружности, DFT-спектральное разложение и неевклидова геометрия не реализованы и не проверялись.

---

## 9. Ограничения верификации

1. Среда выполнения обеспечивает CLI-проверки TypeScript (`tsc`, `tsx`, `vite build`), но не предоставляет запущенного браузера для E2E DOM/SVG-тестирования.
2. Численная проверка в IEEE-754 float64 подтверждает тождества и асимптотики на конечной сетке конфигураций и в пределах точности двойной плавающей точки, но не заменяет символьного доказательства (поэтому статусы `mathematical_status` и `verification_status` строго разделены).
3. Каталог `docs/architecture/` на текущем этапе находится в статусе завершённой **Фазы 0** (утверждённая спецификация до генерации отдельных YAML/Markdown-файлов `R01–R14`).

---

## 10. Итоговая классификация готовности подсистем

| Подсистема / артефакт | Статус | Обоснование |
| :--- | :---: | :--- |
| Вычислительное ядро (`src/canonical/`, `src/math/`) и 19 штатных тестов | **`READY`** | 100% прохождение `tsc --noEmit`, `npm test`, всех 19 `*.test.ts`, `example:tpe` и `vite build` без изменений ядра |
| Изолированная численная верификация `R01`–`R14` (`src/tests/frRelations.test.ts`) | **`READY`** | Все многоконфигурационные, спектральные, масштабные и асимптотические проверки пройдены |
| Пакет архитектурных спецификаций `F/R` (`/docs/architecture/` + `FR_VALIDATION_REPORT.md`) | **`READY`** | Все 4 проблемы ревью устранены, граф $G=(V,E)$ формализован и ацикличен, старые ID сохранены |
| Черновик UI-миграции и панель спектрального разбиения (`CANONICAL_NOTATION_UI_MIGRATION_PLAN.md`, `IncenterPartitionSpectralPanel.tsx`) | **`READY_WITH_LIMITATIONS`** | Содержат известное расхождение $O_c=O_o$ в черновике и статическую Безье-заглушку в одной панели |
| Файлы целевых R-паспортов `R01..R14` и автоматический линтер графа (`Phase 1–4`) | **`READY_WITH_LIMITATIONS`** | Запроектированы и специфицированы в `FR_MIGRATION_PLAN.md`, подлежат генерации на Фазах 1–4 |
| Интерактивный браузерный UI стенда (SVG/Canvas, drag, zoom, i18n) | **`NOT_TESTED`** | Не запускался в браузере в рамках данной CLI-сессии проверки |

**Общий итоговый статус релиза документации и архитектуры F/R:** **`READY_WITH_LIMITATIONS`** — математическое ядро, все 20 тестовых наборов (19 исходных + `frRelations.test.ts`), сборка Vite и откорректированная спецификация `F/R` полностью согласованы и проверены; ограничения касаются отсутствия браузерной проверки UI, наличия задокументированных дефектов UI-черновика/заглушки и предстоящей генерации файлов паспортов Волн 1–3 по утверждённому плану миграции.

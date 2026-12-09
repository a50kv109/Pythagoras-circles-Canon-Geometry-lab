# R_PASSPORT_CANDIDATES — Приоритетный реестр кандидатов в R-паспорта и правила исключения

**Проект:** `pythagoras-circles-canon-geometry-lab`  
**Статус документа:** Каталог кандидатов на паспортизацию (Design-Only)  
**Нормативная база:** `R_PASSPORT_SPECIFICATION.md`, `FR_ARCHITECTURE_AUDIT.md`, `FR_DEPENDENCY_MODEL.md`.

---

## 1. Критерии приоритизации и отбора

Кандидаты разделены на **три волны внедрения** (Tier 1 — ядро 4–5 окружностей, Tier 2 — спектральная и масштабная модель, Tier 3 — экспериментальные модули, шесть окружностей и чувствительность) плюс **отдельный адаптерный класс представлений `FRAME_MAPPING`** (для `R14`). В перечень включены **только сущности, подтверждённые кодом в `src/`**, а все недоказанные гипотезы отделены явной маркировкой `HYPOTHESIS`.

Покрыты все 6 внутренних математических подтипов слоя `R` (`CONSTANT_COEFFICIENT`, `PARAMETRIC_COEFFICIENT`, `FUNCTIONAL_RELATION`, `JOINT_INVARIANT`, `SCALING_OPERATOR`, `SENSITIVITY_RELATION`) и изолированный интеграционный класс `FRAME_MAPPING`. Смешанный статус `PROVEN_AND_VERIFIED` полностью исключён в пользу раздельных полей `mathematical_status` и `verification_status`.

---

## 2. Приоритетные кандидаты `R01`–`R14`

### Сводная таблица аудита `R01`–`R14`

| ID | Формула | Входные `F`/`R` | Аналитическая проверка | Численный тест | Итоговый статус (`math` / `verif`) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **`R01`** | $\sqrt{\operatorname{Area}(K_a)}+\sqrt{\operatorname{Area}(K_b)}=\sqrt{\operatorname{Area}(K_c)}+\sqrt{\operatorname{Area}(K_i)}$ | `F01, F06, F14–F16` | Полный вывод в `MATHEMATICAL_PROOFS.md` (ID 3) через $a+b=c+2r$ | `geometry.test.ts`, `test01`, `frRelations.test.ts` (10 конф., `relErr < 1e-11`) | `PROVEN` / `NUMERICALLY_VERIFIED` |
| **`R02`** | $\operatorname{Area}(K_a)+\operatorname{Area}(K_b)=\operatorname{Area}(K_c)$; разность с $K_i$ равна $-\operatorname{Area}(K_i)<0$ | `F01, F06, F11–F16` | Полный вывод в `MATHEMATICAL_PROOFS.md` (ID 4); строго $-\pi r^2 < 0$ | `geometry.test.ts`, `test01`, `frRelations.test.ts` (учёт ULP при `1e4`) | `PROVEN` / `NUMERICALLY_VERIFIED` |
| **`R03a`** | *(Семейство `R03`, узел 1)* $S = p r = \frac{r(a+b+c)}{2}$ | `F-BASE(r⊥), F04` *(не зависит от `F06`)* | Декомпозиция произвольного $\triangle$ (`F-004`, без цикла с `F06`) | `incenterPartition.test.ts`, `frRelations.test.ts` (`relErr < 1e-12`) | `PROVEN` / `NUMERICALLY_VERIFIED` |
| **`R03b`** | *(Семейство `R03`, узел 2)* $S_A + S_B + S_C = S = p r$ | `F02, F04, F06, F07–F09, R03a` | Вычислительное тождество разбиения в прямом $\triangle$ | `incenterPartition.test.ts`, `frRelations.test.ts` (Canon & Runtime) | `PROVEN` / `NUMERICALLY_VERIFIED` |
| **`R04`** | $\operatorname{Area}(Q_c) = \operatorname{Area}(Q_a) + \operatorname{Area}(Q_b)$ | `F01, F11, F12, F13` | Следствие `F01` и определений площадей квадратов | `geometry.test.ts`, `frRelations.test.ts` (`relErr < 1e-12`) | `PROVEN` / `NUMERICALLY_VERIFIED` |
| **`R05`** | $\operatorname{Area}(K_o)=\operatorname{Area}(K_c)$, $C_o=C_c$, $\|O_o-O_c\|=\frac{c}{2}$, $\|O_o-V_k\|=\frac{c}{2}$ | `F01, F16, F17, F18` | Теорема Фалеса + координаты центров в `ThalesCircumcircle.ts` | `geometry.test.ts`, `test01`, `frRelations.test.ts` (`relErr < 1e-12`) | `PROVEN` / `NUMERICALLY_VERIFIED` |
| **`R06`** | $\rho = \frac{a_c}{b_c} = \tan\alpha \equiv t = \frac{b_{\text{leg}}}{a_{\text{leg}}}$, $\alpha+\beta=90^\circ$ | `F01, F03, F19` | Тригонометрическая редукция 2D $\to$ 1D (`semanticContract.ts`) | `semanticContract.canonical.test.ts`, `frRelations.test.ts` ($\kappa_{\tan}\approx\rho$) | `PROVEN` / `NUMERICALLY_VERIFIED` |
| **`R07`** | $\frac{K_a}{K_c}=\frac{1}{1+t^2}, \frac{K_b}{K_c}=\frac{t^2}{1+t^2}, \frac{K_i}{K_c}=\frac{(1+t-\sqrt{1+t^2})^2}{1+t^2}$, $\frac{K_o}{K_c}=1$ | `F06, F14–F17, R06` | Полный вывод в `MATHEMATICAL_PROOFS.md` (ID 5) | `geometry.test.ts` (Sec. 6, 7), `frRelations.test.ts` (`1e-3..1e3`) | `PROVEN` / `NUMERICALLY_VERIFIED` |
| **`R08`** | $f_a(1/t)=f_b(t)$, $f_i(1/t)=f_i(t)$, $f_c(1/t)=f_c(t)$ | `R06, R07` | Алгебраическая подстановка $t \mapsto 1/t$ (`MATHEMATICAL_PROOFS.md` ID 6) | `geometry.test.ts` (Sec. 2, 6, 7), `frRelations.test.ts` (`relErr < 1e-12`) | `PROVEN` / `NUMERICALLY_VERIFIED` |
| **`R09`** | $\max_{t>0}\frac{R_i}{R_c}=\sqrt{2}-1$, $\max_{t>0}\frac{K_i}{K_c}=3-2\sqrt{2}$ при $t=1$ | `F06, F16, R06, R07` | Триг. доказательство $\sqrt{2}\sin(\alpha+\pi/4)-1$ (`MATHEMATICAL_PROOFS.md` Prop. 7) | `geometry.test.ts` (Sec. 7), `frRelations.test.ts` (сетка + $f'(1)=0$) | `PROVEN` / `NUMERICALLY_VERIFIED` |
| **`R10`** | $\mathbf{x}(t,\lambda)=\lambda^k\mathbf{x}(t,1)$ ($k\in\{0,1,2\}$), `legsFromRatioAndHypotenuse` | `F01–F18, R01–R05, R07` | Эйлерова однородность по $\lambda$ ($\lambda=c/5$) | `geometry.test.ts` (Sec. 10), `frRelations.test.ts` ($\lambda \in [10^{-3}, 10^3]$, clamp `[1/75,75]`) | `PROVEN` / `NUMERICALLY_VERIFIED` |
| **`R11`** | $\rho_A=r\frac{1-\sin(A/2)}{1+\sin(A/2)}$, $\rho_B=r\frac{1-\sin(B/2)}{1+\sin(B/2)}$, $\|I-C_A\|=r+\rho_A$; предел $4-2\sqrt{2}$ | `F01, F05, F06, R06` | Вывод радиусов и касаний в `SIX_CIRCLE_RELATIONS.md`; предел $\to 4-2\sqrt{2}$; *унив. инвариант — гипотеза* | `sixCircleRelations.test.ts`, `frRelations.test.ts` | Формулы: `PROVEN`/`NUMERICALLY_VERIFIED`; предел: `ANALYTICALLY_VERIFIED`/`NUMERICALLY_VERIFIED`; инвариант: `HYPOTHESIS`/`UNVERIFIED`; константа: `REFUTED` |
| **`R12`** | $w_C^{\text{arc}}=\frac{1}{4}$; `L-01`..`L-06`, `L-08` ($\psi_C=135^\circ$); `L-07` ($w^{\text{arc}}\ne w^{\text{area}}$) | `F03, F06, F07–F09, R03b, R06` | Алгебраические доказательства `L-01..L-06, L-08`; IVT для корней `L-07` ($34.36^\circ, 55.64^\circ$) | `experiment01..06`, `frRelations.test.ts` | `L-01..06, L-08, w_C=1/4`: `PROVEN`/`NUMERICALLY_VERIFIED`; `L-07` корни: `ANALYTICALLY_VERIFIED`/`NUMERICALLY_VERIFIED`; $L_{\max}$: `REFUTED` |
| **`R13`** | $\frac{r}{c}=\frac{t}{2}-\frac{t^2}{4}+O(t^3)$, $\frac{K_i}{K_c}=t^2-t^3+O(t^4)\sim t^2$ ($t\to 0^+$), $\sim t^{-2}$ ($t\to\infty$); $f'(1)=0$; обусловленность `r`, `areaMinusAll`, $\tan\alpha$ | `F01, F06, R02, R06, R07, R09` | Ряды Тейлора, производная в $t=1$, числа обусловленности float64 ($\kappa_{\tan}\approx\rho$, потеря знаков) | `test04_numericalStability`, `frRelations.test.ts` ($t=10^{-1}..10^{-8}$) | `ANALYTICALLY_VERIFIED` / `NUMERICALLY_VERIFIED` |
| **`R14`** | *(Класс `FRAME_MAPPING`)* $(a_{\text{leg}}, b_{\text{leg}})\leftrightarrow(b_c, a_c)$ $\leftrightarrow$ TPE/TGP | `F01–F19, PCL-A01..G30` | Биективная инволюция осей с сохранением скаляров (`legacyMapping.ts`, `canonicalMapper.ts`) | `semanticContract.canonical.test.ts`, `tpeIntegration.test.ts`, `frRelations.test.ts` | `ANALYTICALLY_VERIFIED` / `NUMERICALLY_VERIFIED` |

---

### Волна 1 (Tier 1) — Фундаментальные системные инварианты ядра стенда

| ID | Название отношения | Подтип `R-RELATION` | Математическая суть (сокращённо) | Якоря `F` / `PCL` / `F-00x` | Зависимость $(t, \lambda)$ | Статус (`math` / `verif`) и привязка к `src/` |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **`R01`** | Центральное корневое тождество четырёх окружностей | `JOINT_INVARIANT` | $\sqrt{\operatorname{Area}(K_a)}+\sqrt{\operatorname{Area}(K_b)}=\sqrt{\operatorname{Area}(K_c)}+\sqrt{\operatorname{Area}(K_i)}$ ($\equiv a+b=c+2r$) | `F01, F06, F14–F16`; `PCL-E16`; `F-006` | Тождественно $\forall(t,\lambda)$; $\deg_\lambda = 1$ | `PROVEN` / `NUMERICALLY_VERIFIED` — `canonicalFourCircles.ts:323–325`, `FourCirclesValidators.ts`, `frRelations.test.ts` |
| **`R02`** | Пифагорова сумма площадей кругов и отрицательный контраст $K_i$ | `JOINT_INVARIANT` | $\operatorname{Area}(K_a)+\operatorname{Area}(K_b)=\operatorname{Area}(K_c)$ и $\operatorname{Area}(K_a)+\operatorname{Area}(K_b)-\operatorname{Area}(K_c)-\operatorname{Area}(K_i)=-\operatorname{Area}(K_i)<0$ | `F01, F06, F11–F16`; `PCL-C11, E17`; `F-006` | Тождественно $\forall(t,\lambda)$; $\deg_\lambda = 2$; контраст/Kc зависит только от $t$ | `PROVEN` / `NUMERICALLY_VERIFIED` — `canonicalFourCircles.ts:326–328`, `canonicalValidators.ts:186–188`, `frRelations.test.ts` |
| **`R03a`** | *(Семейство `R03`, узел 1)* Общий инвариант площади через инрадиус произвольного треугольника | `JOINT_INVARIANT` | $S = p r = \frac{r(a+b+c)}{2}$ (справедливо для любого $\triangle$ **до** вычисления замкнутого $r$ в `F06`, разрывает цикл `F06–F10`) | `F-BASE(r⊥), F04`; `F-004` | Тождественно $\forall(t,\lambda)$; $\deg_\lambda = 2$ | `PROVEN` / `NUMERICALLY_VERIFIED` — `IncenterPartition.ts`, `incenterPartition.test.ts`, `frRelations.test.ts` |
| **`R03b`** | *(Семейство `R03`, узел 2)* Вычислительная согласованность разбиения инцентром на подтреугольники | `JOINT_INVARIANT` | $S_A + S_B + S_C = S = p r$ ($\triangle IBC, \triangle IAC, \triangle IAB$, проверяется после `F06, F07–F09`) | `F02, F04, F06, F07–F09, R03a, F10`; `F-004` | Тождественно $\forall(t,\lambda)$; $\deg_\lambda = 2$ | `PROVEN` / `NUMERICALLY_VERIFIED` — `canonicalFourCircles.ts:278–281`, `IncenterPartition.ts`, `incenterPartition.test.ts`, `frRelations.test.ts` |
| **`R04`** | Пифагорово сопряжение площадей внешних квадратов | `JOINT_INVARIANT` | $\operatorname{Area}(Q_c) = \operatorname{Area}(Q_a) + \operatorname{Area}(Q_b)$ (вынесено из смешанного паспорта `F13`) | `F01, F11, F12, F13`; `PCL-B07`; `F-001` | Тождественно $\forall(t,\lambda)$; $\deg_\lambda = 2$ | `PROVEN` / `NUMERICALLY_VERIFIED` — `canonicalFourCircles.ts:133–212`, `SquareConstruction.ts`, `frRelations.test.ts` |
| **`R05`** | Фалесово метрическое равенство $K_o$ и $K_c$ при сдвиге центров | `JOINT_INVARIANT` | $\operatorname{Area}(K_o)=\operatorname{Area}(K_c)$, $C_o=C_c$, но $\|O_o - O_c\| = c/2 > 0$; $\|O_o-A\|=\|O_o-B\|=\|O_o-C\|=R_o$ | `F01, F16, F17, F18`; `PCL-G27, G28` | Метрические отношения $\forall(t,\lambda)$; $\|O_o-O_c\|$ $\deg_\lambda = 1$ (только от $\lambda$) | `PROVEN` / `NUMERICALLY_VERIFIED` — `canonicalFourCircles.ts:264–275`, `ThalesCircumcircle.ts:61–78`, `frRelations.test.ts` |

---

### Волна 2 (Tier 2) — Параметризация, спектральные функции, экстремумы и масштабирование

| ID | Название отношения | Подтип `R-RELATION` | Математическая суть (сокращённо) | Якоря `F` / `PCL` / `F-00x` | Зависимость $(t, \lambda)$ | Статус (`math` / `verif`) и привязка к `src/` |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **`R06`** | Коэффициент формы и угловая редукция $(a, b) \mapsto \rho / t$ | `PARAMETRIC_COEFFICIENT` | $\rho = a_{\text{c}}/b_{\text{c}} = \tan\alpha \equiv t = b_{\text{leg}}/a_{\text{leg}}$, $\alpha + \beta = 90^\circ$ (вынесено из `F19`) | `F01, F03, F19`; `PCL-F18`; `F-007` | Зависит только от $t$; $\deg_\lambda = 0$ | `PROVEN` / `NUMERICALLY_VERIFIED` — `canonicalFourCircles.ts:92–95`, `semanticContract.ts:82`, `frRelations.test.ts` |
| **`R07`** | Нормированные спектральные кривые 4+1 окружностей | `FUNCTIONAL_RELATION` | $\frac{K_x(t)}{K_c(t)}$ ($\deg=2$), $\frac{C_x(t)}{C_c(t)} \equiv \frac{R_x(t)}{R_c(t)} \equiv \frac{D_x(t)}{D_c(t)}$ ($\deg=1$); константный спектр Фалеса ($K_o/K_c=1, R_o/c=1/2$) | `F06, F14–F17, R06`; `PCL-F19..F21, G29` | Зависят только от $t$ (или константы для $K_o/K_c$); $\deg_\lambda = 0$ | `PROVEN` / `NUMERICALLY_VERIFIED` — `FourCirclesSpectralAnalysis.ts`, `semanticContract.ts`, `frRelations.test.ts` |
| **`R08`** | Реципрокная дуальность перестановки катетов | `FUNCTIONAL_RELATION` | $f_a(1/t) = f_b(t)$, $f_i(1/t) = f_i(t)$, $f_c(1/t) = f_c(t)$ (зеркальная симметрия в $u = \log_{10} t$) | `R06, R07`; `PCL-F22` | Зависит от $t \leftrightarrow 1/t$; не зависит от $\lambda$ | `PROVEN` / `NUMERICALLY_VERIFIED` — `FourCirclesSpectralAnalysis.ts`, `geometry.test.ts`, `frRelations.test.ts` |
| **`R09`** | Глобальный экстремум вписанной окружности в симметрии $t=1$ | `CONSTANT_COEFFICIENT` | $\max_{t>0}\frac{R_i}{R_c} = \sqrt{2}-1$, $\max_{t>0}\frac{\operatorname{Area}(K_i)}{\operatorname{Area}(K_c)} = 3 - 2\sqrt{2}$ при $t=1$ | `F06, F16, R06, R07`; `PCL-F23` | Глобальная безразмерная константа ($\partial/\partial t = 0, \deg_\lambda = 0$) | `PROVEN` / `NUMERICALLY_VERIFIED` — доказательство $\sqrt{2}\sin(\alpha+\pi/4)-1$ в `MATHEMATICAL_PROOFS.md` (Prop. 7); `geometry.test.ts` (Sec. 7), `frRelations.test.ts` |
| **`R10`** | Оператор гомотетии $\lambda$ и обратная синхронизация $(t, c_0) \mapsto (a, b)$ | `SCALING_OPERATOR` | Закон однородности $\mathbf{x}(\lambda) = \lambda^k \mathbf{x}(1)$ ($k=1$ для длин, $k=2$ для площадей); $\lambda = c/5$; обратное отображение `legsFromRatioAndHypotenuse` (домен без насыщения $t \in [1/75, 75]$) | `F01–F18, R01–R05, R07`; `PCL-F24, G30` | Определяет действие $\lambda > 0$ при фиксированном $t$ | `PROVEN` / `NUMERICALLY_VERIFIED` — `ThalesCircumcircle.ts:142–190`, `FourCirclesSpectralAnalysis.ts:507–540`, `frRelations.test.ts` |

---

### Волна 3 (Tier 3) — Экспериментальные модули, шесть окружностей и чувствительность

| ID | Название отношения | Подтип `R-RELATION` | Математическая суть (сокращённо) | Якоря `F` / `PCL` / `F-00x` | Зависимость $(t, \lambda)$ | Статус (`math` / `verif`) и привязка к `src/` |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **`R11`** | Связность шести окружностей: $K_A^*, K_B^*$ и вписанная окружность $K_i$ | `FUNCTIONAL_RELATION` | $\rho_A = r\frac{1-\sin(A/2)}{1+\sin(A/2)}$, $\rho_B = r\frac{1-\sin(B/2)}{1+\sin(B/2)}$, условия тройного касания $\|I - C_A\| = r + \rho_A$; безразмерные отношения $\rho_A/r, \rho_B/r, (\rho_A+\rho_B)/r \to 4-2\sqrt{2}$ при $t\to 0^+, \infty$ | `F01, F05, F06, R06`; `PCL-D12, D13` | $\rho_A, \rho_B$: оба $(t,\lambda)$, $\deg_\lambda = 1$; отношения к $r$: только от $t$ | Формулы/касание: `PROVEN` / `NUMERICALLY_VERIFIED`; предел: `ANALYTICALLY_VERIFIED` / `NUMERICALLY_VERIFIED`; унив. инвариант: `HYPOTHESIS` / `UNVERIFIED` (`SixCircleRelations.ts`, `sixCircleRelations.test.ts`, `frRelations.test.ts`) |
| **`R12`** | Соответствие долей сторон, подтреугольников и дуг $K_i$ (Эксп. 01–06) | `CONSTANT_COEFFICIENT` + `FUNCTIONAL_RELATION` | Константная доля четверти дуги $w_C^{\text{arc}} = \frac{\varphi_C}{360^\circ} = \frac{1}{4}$; равенство $w_k^{\text{area}} = w_k^{\text{side}}$ (`L-01`); синусный мост `L-03`; гиперб. закон $(\tan\frac{\varphi_A}{2}-1)(\tan\frac{\varphi_B}{2}-1)=2$ (`L-04`); `L-05, L-06, L-08`; неравенство $w_k^{\text{arc}} \ne w_k^{\text{area}}$ (`L-07`) | `F03, F06, F07–F09, R03b, R06`; `F-007` | $w_C^{\text{arc}}=1/4, \psi_C=135^\circ$ — константы; $w_k^{\text{area}}, w_k^{\text{arc}}, \varphi_A, \varphi_B$ — только от $t$ | `w_C=1/4, L-01..06, L-08`: `PROVEN` / `NUMERICALLY_VERIFIED`; корни `L-07` ($34.36^\circ, 55.64^\circ$): `ANALYTICALLY_VERIFIED` / `NUMERICALLY_VERIFIED` *(IVT + численный поиск)*; $L_{\max}$: `REFUTED` (`arcSideAreaCorrespondence.ts`, `frRelations.test.ts`) |
| **`R13`** | Асимптотическая чувствительность и численная обусловленность вырождения | `SENSITIVITY_RELATION` | Асимптотики $r/c = \frac{t}{2}-\frac{t^2}{4}+O(t^3) \sim \frac{t}{2}$ и $\frac{\operatorname{Area}(K_i)}{\operatorname{Area}(K_c)} = t^2 - t^3 + O(t^4) \sim t^2$ при $t \to 0^+$ (и $\sim t^{-2}$ при $t\to\infty$); $f'(1)=0$; обусловленность `r`, `areaMinusAll`, $\tan(\operatorname{atan2}(a,b))$ | `F01, F06, R02, R06, R07, R09`; `PCL-D12, F23` | Зависит от $t \to 0^+, 1, +\infty$ и крайних отношений `1e-8`..`1e6` | `ANALYTICALLY_VERIFIED` / `NUMERICALLY_VERIFIED` — `test04_numericalStability.canonical.test.ts`, `geometry.test.ts` (Sec. 4), `frRelations.test.ts` |

---

### Отдельный адаптерный класс представлений (`FRAME_MAPPING`) — интеграционный мост без смешения с гомотетией

| ID | Название адаптера | Класс сущности / ребро | Математическая суть (сокращённо) | Покрываемые узлы `F` / `R` | Поведение по $(t, \lambda)$ | Статус (`math` / `verif`) и привязка к `src/` |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **`R14`** | Кросс-фреймовое и кросс-движковое изоморфное соответствие (Legacy ↔ Canon ↔ TPE) | **`FRAME_MAPPING`** *(ребро `MAPS_FRAME`, вне 6 подтипов `R-RELATION`)* | Обратимая инволюция осей $(a_{\text{leg}}, b_{\text{leg}}) \leftrightarrow (b_{\text{c}}, a_{\text{c}})$ при сохранении всех скалярных инвариантов (`c, S, P, r, K_x`), согласованная с импортом TPE 1.1.0 / TGP 1.0 | `F01–F19`; `PCL-A01..G30` | Инвариантно к $\lambda$, переставляет $t \leftrightarrow \rho = 1/t$ | `ANALYTICALLY_VERIFIED` / `NUMERICALLY_VERIFIED` — `src/canonical/legacyMapping.ts`, `src/integrations/tpe/canonicalMapper.ts`, `tpeIntegration.test.ts`, `frRelations.test.ts` |

---

## 3. Список явных исключений (что НЕ должно получать R-паспорт)

1. **Тривиальные геометрические константы внутри одной фигуры:**
   - множитель $\pi/4$ в $\operatorname{Area}(K_x) = \frac{\pi d_x^2}{4}$, $2\pi$ в $C_x = 2\pi R_x$, делитель $2$ в $p = P/2$ (`F04`), $r_x = s_x/2$ (`F14–F17`), $1/2$ в площади треугольника (`F02`). Это внутренние коэффициенты определений уровня `F`, а не межуровневые связи `R`.
2. **Опровергнутые утверждения (`REFUTED`) в качестве рабочих законов:**
   - прямое равенство площадей $K_a + K_b = K_c + K_i$ (опровергнуто в `R02` / `PCL-E17`);
   - «предел ёмкости четверти дуги» $L_{\max} = \pi r / 2$ (опровергнуто в Эксп. 02–03);
   - равенство долей дуг и долей площадей $w_k^{\text{arc}} = w_k^{\text{area}}$ (опровергнуто в `arcSideAreaCorrespondence.ts`, Эксп. 06).
3. **Неподтверждённые и нереализованные в коде конструкции:**
   - обобщения на вневписанные окружности, дискретный гармонический анализ (DFT) и неевклидовы треугольники из `MATHEMATICAL_PROOFS.md` (раздел 6) и `VERIFICATION_MATRIX.md` (раздел 3) — статус `CONJECTURE`/`ANALOGY`, в `src/` не реализованы;
   - утверждение об универсальной константе $(\rho_A+\rho_B)/r$ в шести окружностях — опровергнуто численной матрицей в `docs/research/SIX_CIRCLE_RELATIONS.md`, а поиск иного универсального инварианта имеет статус `HYPOTHESIS`.
4. **Ошибочный тезис о совпадении центров $O_c = O_o$:**
   - утверждение $O_c = O_o$ из черновика `CANONICAL_NOTATION_UI_MIGRATION_PLAN.md:150` противоречит реальному коду (`canonicalFourCircles.ts:271–274`, `ThalesCircumcircle.ts:75–78`), где $\|O_o - O_c\| = c/2 > 0$, и в слой `R` не допускается.
5. **Фиктивные зависимости панели `IncenterPartitionSpectralPanel.tsx`:**
   - статические кривые Безье и `Δ = 0.000` в `IncenterPartitionSpectralPanel.tsx` являются UI-заглушкой и не могут служить верификационным основанием для `R`-паспорта.

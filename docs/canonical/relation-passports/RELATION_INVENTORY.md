# Relation Inventory (`R01`–`R14`)

Полный индекс системных отношений (`R-RELATION`: 14 математических узлов `R01`–`R13`, включая семейство `R03 = {R03a, R03b}`) и адаптера представлений (`FRAME_MAPPING`: `R14`). Все паспорта оформлены по блокам **A–G** спецификации [`R_PASSPORT_SPECIFICATION.md`](../../architecture/R_PASSPORT_SPECIFICATION.md) с жёстким разделением `mathematical_status` и `verification_status`.

---

## 1. Сводный реестр математических отношений (`R-RELATION`, 6 подтипов)

| ID | Название | Подтип `R-RELATION` | Каноническая формула | Входные `F` / `R` | `mathematical_status` | `verification_status` | Паспорт |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **`R01`** | Центральное корневое тождество четырёх окружностей | `JOINT_INVARIANT` | $\sqrt{\operatorname{Area}(K_a)}+\sqrt{\operatorname{Area}(K_b)}=\sqrt{\operatorname{Area}(K_c)}+\sqrt{\operatorname{Area}(K_i)}$ | `F01, F06, F14–F16` | `PROVEN` | `NUMERICALLY_VERIFIED` | [`R01`](passports/R01_CENTRAL_SQRT_IDENTITY.md) |
| **`R02`** | Пифагорова сумма площадей кругов и контраст $K_i$ | `JOINT_INVARIANT` | $\operatorname{Area}(K_a)+\operatorname{Area}(K_b)=\operatorname{Area}(K_c)$; дефект равен $-\operatorname{Area}(K_i)<0$ | `F01, F06, F11–F16` | `PROVEN` | `NUMERICALLY_VERIFIED` | [`R02`](passports/R02_CIRCLE_AREA_PYTHAGOREAN_AND_INCIRCLE_CONTRAST.md) |
| **`R03a`** | *(Семейство `R03`, узел 1)* Общий инвариант $S=pr$ | `JOINT_INVARIANT` | $S = p\,r = \frac{r(a_{\text{c}}+b_{\text{c}}+c)}{2}$ *(для любого $\triangle$, до `F06`)* | `F-BASE(r⊥), F04` | `PROVEN` | `NUMERICALLY_VERIFIED` | [`R03a`](passports/R03a_GENERAL_INCIRCLE_PARTITION_S_EQ_PR.md) |
| **`R03b`** | *(Семейство `R03`, узел 2)* Согласованность подтреугольников | `JOINT_INVARIANT` | $S_A + S_B + S_C = S = p\,r$ *(после `F06–F09`)* | `F02, F04, F06, F07–F09, R03a` | `PROVEN` | `NUMERICALLY_VERIFIED` | [`R03b`](passports/R03b_SUBTRIANGLE_PARTITION_CONSISTENCY.md) |
| **`R04`** | Пифагорово сопряжение площадей внешних квадратов | `JOINT_INVARIANT` | $\operatorname{Area}(Q_c) = \operatorname{Area}(Q_a) + \operatorname{Area}(Q_b)$ | `F01, F11, F12, F13` | `PROVEN` | `NUMERICALLY_VERIFIED` | [`R04`](passports/R04_EXTERIOR_SQUARES_PYTHAGOREAN_COUPLING.md) |
| **`R05`** | Фалесово метрическое равенство $K_o$ и $K_c$ при сдвиге центров | `JOINT_INVARIANT` | $\operatorname{Area}(K_o)=\operatorname{Area}(K_c)$, $C_o=C_c$, $\|O_o-O_c\|=\frac{c}{2}$, $\|O_o-V_k\|=\frac{c}{2}$ | `F01, F16, F17, F18` | `PROVEN` | `NUMERICALLY_VERIFIED` | [`R05`](passports/R05_THALES_KC_METRIC_AND_CENTER_SHIFT.md) |
| **`R06`** | Коэффициент формы и угловая редукция | `PARAMETRIC_COEFFICIENT` | $\rho = \frac{a_{\text{c}}}{b_{\text{c}}} = \tan\alpha \equiv t = \frac{b_{\text{leg}}}{a_{\text{leg}}}$, $\alpha+\beta=90^\circ$ | `F01, F03, F19` | `PROVEN` | `NUMERICALLY_VERIFIED` | [`R06`](passports/R06_SHAPE_RATIO_AND_ANGULAR_REDUCTION.md) |
| **`R07`** | Нормированные спектральные кривые 4+1 окружностей | `FUNCTIONAL_RELATION` | $\frac{K_a}{K_c}=\frac{1}{1+t^2}, \frac{K_b}{K_c}=\frac{t^2}{1+t^2}, \frac{K_i}{K_c}=\frac{(1+t-\sqrt{1+t^2})^2}{1+t^2}, \frac{K_o}{K_c}=1$ | `F06, F14–F17, R06` | `PROVEN` | `NUMERICALLY_VERIFIED` | [`R07`](passports/R07_SPECTRAL_RATIO_CURVES.md) |
| **`R08`** | Реципрокная дуальность перестановки катетов | `FUNCTIONAL_RELATION` | $f_a(1/t)=f_b(t)$, $f_i(1/t)=f_i(t)$, $f_c(1/t)=f_c(t)$ | `R06, R07` | `PROVEN` | `NUMERICALLY_VERIFIED` | [`R08`](passports/R08_RECIPROCAL_LEG_SWAP_DUALITY.md) |
| **`R09`** | Глобальный экстремум вписанной окружности при $t=1$ | `CONSTANT_COEFFICIENT` | $\max_{t>0}\frac{R_i}{R_c}=\sqrt{2}-1$, $\max_{t>0}\frac{\operatorname{Area}(K_i)}{\operatorname{Area}(K_c)}=3-2\sqrt{2}$ | `F06, F16, R06, R07` | `PROVEN` | `NUMERICALLY_VERIFIED` | [`R09`](passports/R09_INCIRCLE_RATIO_GLOBAL_EXTREMUM.md) |
| **`R10`** | Оператор гомотетии $\lambda$ и обратная синхронизация | `SCALING_OPERATOR` | $\mathbf{x}(t,\lambda)=\lambda^k\mathbf{x}(t,1)$ ($k\in\{0,1,2\}$); `legsFromRatioAndHypotenuse` | `F01–F18, R01–R05, R07` | `PROVEN` | `NUMERICALLY_VERIFIED` | [`R10`](passports/R10_HOMOTHETY_SCALING_OPERATOR.md) |
| **`R11`** | Связность шести окружностей: $K_A^*, K_B^*$ и $K_i$ | `FUNCTIONAL_RELATION` | $\rho_A=r\frac{1-\sin(A/2)}{1+\sin(A/2)}$, $\rho_B=r\frac{1-\sin(B/2)}{1+\sin(B/2)}$, $\|I-C_A\|=r+\rho_A$; предел $4-2\sqrt{2}$ | `F01, F05, F06, R06` | `PROVEN` *(формулы)*; `ANALYTICALLY_VERIFIED` *(предел)*; `HYPOTHESIS` *(инв.)*; `REFUTED` *(конст.)* | `NUMERICALLY_VERIFIED` *(формулы/предел)*; `UNVERIFIED` *(инв.)* | [`R11`](passports/R11_SIX_CIRCLE_TANGENCY_AND_LIMIT_RELATIONS.md) |
| **`R12`** | Соответствие долей сторон, подтреугольников и дуг $K_i$ | `CONSTANT_COEFFICIENT` *(ядро: $w_C^{\text{arc}}=\frac{1}{4}$)* + `FUNCTIONAL_RELATION` | $w_C^{\text{arc}}=\frac{1}{4}$; `L-01..L-06`, `L-08` ($\psi_C=135^\circ$); `L-07` ($w^{\text{arc}}\ne w^{\text{area}}$) | `F03, F06, F07–F09, R03b, R06` | `PROVEN` *(L-01..06,08)*; `ANALYTICALLY_VERIFIED` *(корни L-07)*; `REFUTED` *($L_{\max}$)* | `NUMERICALLY_VERIFIED` | [`R12`](passports/R12_INCIRCLE_ARC_SIDE_AREA_LAWS.md) |
| **`R13`** | Асимптотическая чувствительность и обусловленность | `SENSITIVITY_RELATION` | $\frac{r}{c}=\frac{t}{2}-\frac{t^2}{4}+O(t^3)$, $\frac{\operatorname{Area}(K_i)}{\operatorname{Area}(K_c)}=t^2-t^3+O(t^4)\sim t^2$ ($t\to 0^+$), $\sim t^{-2}$ ($t\to\infty$); $f'(1)=0$ | `F01, F06, R02, R06, R07, R09` | `ANALYTICALLY_VERIFIED` | `NUMERICALLY_VERIFIED` | [`R13`](passports/R13_ASYMPTOTIC_SENSITIVITY_AND_CONDITIONING.md) |

---

## 2. Отдельный адаптерный класс представлений (`FRAME_MAPPING`)

| ID | Название адаптера | Класс сущности / ребро | Математическая суть | Покрываемые `F` | `mathematical_status` | `verification_status` | Паспорт |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **`R14`** | Кросс-фреймовое и кросс-движковое изоморфное соответствие | **`FRAME_MAPPING`** *(ребро `MAPS_FRAME`, вне 6 подтипов `R-RELATION`)* | Обратимая инволюция осей $(a_{\text{leg}}, b_{\text{leg}}) \leftrightarrow (b_{\text{c}}, a_{\text{c}})$ при сохранении всех скаляров и совместимости с TPE 1.1.0 / TGP 1.0 | `F01–F19`, `PCL-A01..G30` | `ANALYTICALLY_VERIFIED` | `NUMERICALLY_VERIFIED` | [`R14`](passports/R14_CROSS_FRAME_AND_ENGINE_MAPPING.md) |

---

## 3. Сводная статистика и границы достоверности

- **Всего оформленных паспортов:** 15 (`R01`, `R02`, `R03a`, `R03b`, `R04`–`R13` в слое `R-RELATION` + `R14` в классе `FRAME_MAPPING`).
- **Волна 1 (ядро 4–5 окружностей):** `R01`, `R02`, `R03a`, `R03b`, `R04`, `R05` — все 6 узлов `PROVEN` + `NUMERICALLY_VERIFIED`.
- **Волна 2 (параметризация, спектр, масштабирование):** `R06`–`R10` — все 5 узлов `PROVEN` + `NUMERICALLY_VERIFIED`.
- **Волна 3 (шесть окружностей, дуги, чувствительность) и адаптер:** `R11`, `R12`, `R13`, `R14` — доказанные ядра отмечены как `PROVEN`, предельные разложения/корни/обусловленность/биекция как `ANALYTICALLY_VERIFIED`, открытый инвариант шести окружностей изолирован как `HYPOTHESIS`, а опровергнутые утверждения (`Area(Ka)+Area(Kb)=Area(Kc)+Area(Ki)`, константность $(\rho_A+\rho_B)/r$, $L_{\max}=\pi r/2$, $w_k^{\text{arc}}=w_k^{\text{area}}$) явно помечены `REFUTED`.
- **Покрытие 6 подтипов `R-RELATION`:**
  - `JOINT_INVARIANT`: `R01, R02, R03a, R03b, R04, R05` (6 узлов)
  - `PARAMETRIC_COEFFICIENT`: `R06` (1 узел)
  - `FUNCTIONAL_RELATION`: `R07, R08, R11` (+ функциональная часть `R12`)
  - `CONSTANT_COEFFICIENT`: `R09` (+ константа $w_C^{\text{arc}}=1/4$ в `R12`)
  - `SCALING_OPERATOR`: `R10` (1 узел)
  - `SENSITIVITY_RELATION`: `R13` (1 узел)
  - **Внешний адаптер `FRAME_MAPPING`:** `R14` (1 узел)

# Объединённый граф зависимостей `F ∪ R` (`FR_COMBINED_DEPENDENCY_GRAPH`)

Документ задаёт актуальный направленный ациклический граф (DAG) $G = (V, E)$ проекта `pythagoras-circles-canon-geometry-lab`, объединяющий формульные паспорта [`F01`–`F19`](../formula-passports/FORMULA_INVENTORY.md) и системные паспорта связности [`R01`–`R14`](RELATION_INVENTORY.md) без нарушения или переименования существующих ID (`F01–F19`, `PCL-A01–PCL-G30`, `F-001–F-007`).

---

## 1. Визуальный DAG (Mermaid)

```mermaid
graph TD
    IN["[Слой 0] Входные катеты (a_c, b_c) > 0, ∠C = 90°, аксиома r ⊥ сторонам"]

    %% Слой 1: F-BASE
    IN --> F01["[F01 · F-BASE] c = √(a_c² + b_c²)"]
    IN --> F03["[F03 · F-BASE] P = a_c + b_c + c"]
    IN --> F11["[F11 · F-BASE] Area(Qa) = a_c²"]
    IN --> F12["[F12 · F-BASE] Area(Qb) = b_c²"]

    %% Слой 2: F-DERIVED + Мост R03a
    IN --> F02["[F02 · F-DERIVED] S = ½ a_c b_c"]
    F01 --> F03
    F03 --> F04["[F04 · F-DERIVED] p = P/2"]
    IN -->|DERIVES| R03a["[R03a · R-RELATION] S = p·r (любой △, без F06)"]
    F04 -->|DERIVES| R03a

    F01 --> F06["[F06 · F-DERIVED] r = a_c b_c / (a_c + b_c + c)"]
    F02 --> F06
    R03a -->|DERIVES| F06

    F06 --> F05["[F05 · F-DERIVED] I = (r, r)"]
    F06 --> F07_09["[F07–F09 · F-DERIVED] S_A, S_B, S_C"]
    F01 --> F07_09
    F01 --> F13["[F13 · F-DERIVED] Area(Qc) = c²"]
    IN --> F14_15["[F14–F15 · F-DERIVED] r_a, r_b"]
    F01 --> F16["[F16 · F-DERIVED] r_c = c/2"]
    F01 --> F17["[F17 · F-DERIVED] R_o = c/2"]
    IN --> F18["[F18 · F-DERIVED] O_o = (a_c/2, b_c/2)"]
    IN --> F19["[F19 · Переходный] ρ = a_c/b_c"]

    %% Слой 3: Первичные R-RELATION
    F01 -->|DERIVES| R01["[R01] √Area(Ka)+√Area(Kb)=√Area(Kc)+√Area(Ki)"]
    F06 -->|DERIVES| R01
    F14_15 -->|DERIVES| R01
    F16 -->|DERIVES| R01

    F01 -->|DERIVES| R02["[R02] Area(Ka)+Area(Kb)=Area(Kc); контраст -Area(Ki)"]
    F06 -->|DERIVES| R02
    F11 -->|DERIVES| R02
    F12 -->|DERIVES| R02
    F14_15 -->|DERIVES| R02
    F16 -->|DERIVES| R02

    F02 -->|CONSTRAINS| R03b["[R03b · R-RELATION] S_A+S_B+S_C = S = p·r"]
    F04 -->|CONSTRAINS| R03b
    F06 -->|CONSTRAINS| R03b
    F07_09 -->|CONSTRAINS| R03b
    R03a -->|CONSTRAINS| R03b

    F01 -->|DERIVES| R04["[R04] Area(Qc) = Area(Qa) + Area(Qb)"]
    F11 -->|DERIVES| R04
    F12 -->|DERIVES| R04
    F13 -->|DERIVES| R04

    F01 -->|DERIVES| R05["[R05] Area(Ko)=Area(Kc), |Oo-Oc|=c/2"]
    F16 -->|DERIVES| R05
    F17 -->|DERIVES| R05
    F18 -->|DERIVES| R05

    F01 -->|PARAMETRIC_OF| R06["[R06] ρ = a_c/b_c = tan(α) ≡ t"]
    F03 -->|PARAMETRIC_OF| R06
    F19 -->|PARAMETRIC_OF| R06

    %% Слой 4: Составные R-RELATION
    F06 -->|FUNCTION_OF| R07["[R07] Спектральные кривые K_x(t)/K_c(t), K_o/K_c=1"]
    F14_15 -->|FUNCTION_OF| R07
    F16 -->|FUNCTION_OF| R07
    F17 -->|FUNCTION_OF| R07
    R06 -->|FUNCTION_OF| R07

    R06 -->|FUNCTION_OF| R08["[R08] Реципрокная дуальность t ↔ 1/t"]
    R07 -->|FUNCTION_OF| R08

    F06 -->|CONSTRAINS| R09["[R09] Макс. K_i/K_c = 3 - 2√2 при t=1"]
    F16 -->|CONSTRAINS| R09
    R06 -->|CONSTRAINS| R09
    R07 -->|CONSTRAINS| R09

    F01 -->|INVARIANT_UNDER| R10["[R10] Оператор гомотетии λ > 0 (deg 0,1,2)"]
    R01 -->|INVARIANT_UNDER| R10
    R02 -->|INVARIANT_UNDER| R10
    R03b -->|INVARIANT_UNDER| R10
    R04 -->|INVARIANT_UNDER| R10
    R05 -->|INVARIANT_UNDER| R10
    R07 -->|INVARIANT_UNDER| R10

    F01 -->|FUNCTION_OF| R11["[R11] Шесть окружностей K_A*, K_B* (ρ_A, ρ_B)"]
    F05 -->|FUNCTION_OF| R11
    F06 -->|FUNCTION_OF| R11
    R06 -->|FUNCTION_OF| R11

    F03 -->|FUNCTION_OF| R12["[R12] Дуги, стороны и подтреугольники (w_C^arc=1/4, L-01..08)"]
    F06 -->|FUNCTION_OF| R12
    F07_09 -->|FUNCTION_OF| R12
    R03b -->|CONSTRAINS| R12
    R06 -->|FUNCTION_OF| R12

    F01 -->|CONSTRAINS| R13["[R13] Асимптотики K_i/K_c ~ t², f'(1)=0, обусловленность"]
    F06 -->|CONSTRAINS| R13
    R02 -->|CONSTRAINS| R13
    R06 -->|CONSTRAINS| R13
    R07 -->|CONSTRAINS| R13
    R09 -->|CONSTRAINS| R13

    %% Адаптерный подслой FRAME_MAPPING
    F01 -->|MAPS_FRAME| R14["[R14 · FRAME_MAPPING] Legacy ↔ Canon ↔ TPE/TGP"]
    F19 -->|MAPS_FRAME| R14
```

---

## 2. Таблица типизированных рёбер $E$ для узлов `R01`–`R14`

| Целевой узел | Тип узла / подтип | Входящие узлы `F` | Входящие узлы `R` | Типы входящих рёбер |
| :--- | :--- | :--- | :--- | :--- |
| **`R01`** | `R-RELATION` / `JOINT_INVARIANT` | `F01, F06, F14, F15, F16` | — | `DERIVES` |
| **`R02`** | `R-RELATION` / `JOINT_INVARIANT` | `F01, F06, F11, F12, F13, F14, F15, F16` | — | `DERIVES` |
| **`R03a`** | `R-RELATION` / `JOINT_INVARIANT` | `F-BASE(r⊥), F04` | — | `DERIVES` |
| **`F06`** | `F-DERIVED` *(мостовая формула)* | `F01, F02` | `R03a` | `DERIVES` |
| **`R03b`** | `R-RELATION` / `JOINT_INVARIANT` | `F02, F04, F06, F07, F08, F09, F10` | `R03a` | `CONSTRAINS`, `DERIVES` |
| **`R04`** | `R-RELATION` / `JOINT_INVARIANT` | `F01, F11, F12, F13` | — | `DERIVES` |
| **`R05`** | `R-RELATION` / `JOINT_INVARIANT` | `F01, F16, F17, F18` | — | `DERIVES` |
| **`R06`** | `R-RELATION` / `PARAMETRIC_COEFFICIENT` | `F01, F03, F19` | — | `PARAMETRIC_OF` |
| **`R07`** | `R-RELATION` / `FUNCTIONAL_RELATION` | `F06, F14, F15, F16, F17` | `R06` | `FUNCTION_OF` |
| **`R08`** | `R-RELATION` / `FUNCTIONAL_RELATION` | — | `R06, R07` | `FUNCTION_OF` |
| **`R09`** | `R-RELATION` / `CONSTANT_COEFFICIENT` | `F06, F16` | `R06, R07` | `CONSTRAINS`, `DERIVES` |
| **`R10`** | `R-RELATION` / `SCALING_OPERATOR` | `F01–F18` | `R01, R02, R03b, R04, R05, R07` | `INVARIANT_UNDER` |
| **`R11`** | `R-RELATION` / `FUNCTIONAL_RELATION` | `F01, F05, F06` | `R06` | `FUNCTION_OF`, `DERIVES` |
| **`R12`** | `R-RELATION` / `CONSTANT_COEFFICIENT` + `FUNCTIONAL_RELATION` | `F03, F06, F07, F08, F09` | `R03b, R06` | `FUNCTION_OF`, `CONSTRAINS` |
| **`R13`** | `R-RELATION` / `SENSITIVITY_RELATION` | `F01, F06` | `R02, R06, R07, R09` | `CONSTRAINS`, `DERIVES` |
| **`R14`** | **`FRAME_MAPPING`** *(адаптерный класс)* | `F01–F19` | — | `MAPS_FRAME` |

---

## 3. Проверка ацикличности и топологический порядок

Разбиение исторического узла `F10` / семейства `R03` на два независимых узла `R03a` (общий треугольник, до `F06`) и `R03b` (проверка подтреугольников, после `F06, F07–F09`) гарантирует существование строгой топологической сортировки всего множества вершин $V = F \cup R \cup M_{\text{frame}}$:

1. **Уровень 0 (Входы и аксиоматика):** `(sideA, sideB) > 0`, `F-BASE(r⊥)`.
2. **Уровень 1 (`F-BASE`):** `F01, F03, F11, F12`.
3. **Уровень 2 (`F-DERIVED` до `F06` + узел `R03a`):** `F02, F04, F14, F15, F16, F17, F18, F19` $\to$ **`R03a`**.
4. **Уровень 3 (`F06` и производные от $r$):** **`F06`** $\to$ `F05, F07, F08, F09, F13`.
5. **Уровень 4 (Первичные `R`):** `R01, R02, R03b (↔ F10), R04, R05, R06`.
6. **Уровень 5 (Функциональные и операторные `R`):** `R07, R10, R11, R12`.
7. **Уровень 6 (Производные от спектра и экстремальные `R`):** `R08, R09`.
8. **Уровень 7 (Асимптотика/обусловленность и адаптер представлений):** `R13`, `R14` (`FRAME_MAPPING`).

Автоматическая проверка ацикличности по алгоритму Кана выполняется тестом [`src/tests/frRegistryIntegrity.test.ts`](../../../src/tests/frRegistryIntegrity.test.ts).

---

## 4. Трассируемость к существующим реестрам (`F01–F19`, `PCL-*`, `F-001–F-007`)

| Старый реестр | Отражение в `R01`–`R14` | Сохранение старых ID |
| :--- | :--- | :--- |
| `F01`–`F19` (`docs/canonical/formula-passports/`) | Опорные узлы для всех `R`; переходные роли: `F10` (семейство `R03` $\to$ `R03b`), `F13` (`R04`), `F19` (`R06`) | Все 19 файлов и ID неизменны |
| `PCL-A01`–`PCL-G30` (`docs/FORMULA_PASSPORTS.md`) | `PCL-E16` $\to$ `R01`; `PCL-C11, E17` $\to$ `R02`; `PCL-B07` $\to$ `R04`; `PCL-G27, G28` $\to$ `R05`; `PCL-F18` $\to$ `R06`; `PCL-F19..F21, G29` $\to$ `R07`; `PCL-F22` $\to$ `R08`; `PCL-F23` $\to$ `R09`; `PCL-F24, G30` $\to$ `R10` | Все 30 записей неизменны |
| `F-001`–`F-007` (`docs/semantic-formula-passports/`) | `F-001` $\to$ `R04`; `F-004` $\to$ `R03a, R03b`; `F-005` $\to$ `F06`; `F-006` $\to$ `R01, R02`; `F-007` $\to$ `R06, R07, R10, R12` | Все 7 паспортов неизменны |

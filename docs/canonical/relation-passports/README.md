# Canonical Relation Passports (`R01`–`R14`)

Реестр системных математических отношений (`R-RELATION`) и адаптеров представлений (`FRAME_MAPPING`) проекта **`pythagoras-circles-canon-geometry-lab`**, дополняющий базовые и производные формулы уровня `F` ([`../formula-passports/README.md`](../formula-passports/README.md)).

---

## 1. Архитектурный принцип разделения `F` и `R`

| Уровень / класс | Назначение | Где хранится | Примеры |
| :--- | :--- | :--- | :--- |
| **`F-BASE`** | Фундаментальные законы, аксиомы и первичные определения | `docs/canonical/formula-passports/` | `F01` ($c=\sqrt{a^2+b^2}$), `F03` ($P$), `F11–F12` |
| **`F-DERIVED`** | Локально выводимые метрики и координаты отдельных объектов | `docs/canonical/formula-passports/` | `F02` ($S$), `F04` ($p$), `F05` ($I$), `F06` ($r$), `F07–F09`, `F14–F18` |
| **`R-RELATION`** | Межобъектные инварианты, спектральные законы, экстремумы, масштабирование, чувствительность (**строго 6 подтипов**) | `docs/canonical/relation-passports/` | `R01`–`R13` (включая семейство `R03`: узлы `R03a`, `R03b`) |
| **`FRAME_MAPPING`** | Отдельный адаптерный класс переиндексации координатных осей и форматов движков (**вне 6 подтипов `R-RELATION`**) | `docs/canonical/relation-passports/` | `R14` (`LEGACY_LEG_INDEXED` $\leftrightarrow$ `CANONICAL_OPPOSITE_SIDE_V1` $\leftrightarrow$ `TPE/TGP`) |

Нормативная спецификация: [`docs/architecture/R_PASSPORT_SPECIFICATION.md`](../../architecture/R_PASSPORT_SPECIFICATION.md), [`docs/architecture/FR_DEPENDENCY_MODEL.md`](../../architecture/FR_DEPENDENCY_MODEL.md).

---

## 2. Ключевые инварианты реестра

1. **Неизменность старых реестров (Zero-Breakage Naming):** существующие ID и файлы `F01`–`F19`, `PCL-A01`–`PCL-G30` (`docs/FORMULA_PASSPORTS.md`) и `F-001`–`F-007` (`docs/semantic-formula-passports/`) **не изменяются, не сливаются и не переименовываются**.
2. **Семейство `R03` $\to$ два ациклических узла `R03a` и `R03b`:**  
   - `R03a` задаёт общее геометрическое тождество произвольного треугольника $S = pr$ от `F-BASE(r⊥)` и `F04` (до `F06`);  
   - `R03b` проверяет вычислительную согласованность прямоугольного разбиения $S_A + S_B + S_C = S = pr$ после `F06, F07–F09`.  
   Тем самым логический цикл `F06–F10` полностью устранён.
3. **Изоляция `R14` в классе `FRAME_MAPPING`:** перестановка катетов при смене системы отсчёта не является гомотетическим оператором `SCALING_OPERATOR` и выделена в отдельный паспорт с типом ребра `MAPS_FRAME`.
4. **Раздельные эпистемические статусы:** во всех паспортах `mathematical_status` (`PROVEN`, `ANALYTICALLY_VERIFIED`, `EXPERIMENTAL`, `HYPOTHESIS`, `UNVERIFIED`, `REFUTED`) и `verification_status` (`NUMERICALLY_VERIFIED`, `EXPERIMENTAL`, `UNVERIFIED`) фиксируются **отдельно**; смешивающий ярлык `PROVEN_AND_VERIFIED` запрещён.
5. **Строгая нотация мер:** площади кругов и квадратов записываются исключительно через $\operatorname{Area}(K_x)$ и $\operatorname{Area}(Q_x)$, а не голыми символами геометрических объектов.

---

## 3. Структура каталога

```text
docs/canonical/relation-passports/
├── README.md                            # Архитектурный обзор реестра R
├── RELATION_INVENTORY.md                # Сводный индекс всех 15 узлов R01–R14
├── FR_COMBINED_DEPENDENCY_GRAPH.md      # Объединённый DAG F ∪ R и таблица трассируемости
└── passports/
    ├── R01_CENTRAL_SQRT_IDENTITY.md
    ├── R02_CIRCLE_AREA_PYTHAGOREAN_AND_INCIRCLE_CONTRAST.md
    ├── R03a_GENERAL_INCIRCLE_PARTITION_S_EQ_PR.md
    ├── R03b_SUBTRIANGLE_PARTITION_CONSISTENCY.md
    ├── R04_EXTERIOR_SQUARES_PYTHAGOREAN_COUPLING.md
    ├── R05_THALES_KC_METRIC_AND_CENTER_SHIFT.md
    ├── R06_SHAPE_RATIO_AND_ANGULAR_REDUCTION.md
    ├── R07_SPECTRAL_RATIO_CURVES.md
    ├── R08_RECIPROCAL_LEG_SWAP_DUALITY.md
    ├── R09_INCIRCLE_RATIO_GLOBAL_EXTREMUM.md
    ├── R10_HOMOTHETY_SCALING_OPERATOR.md
    ├── R11_SIX_CIRCLE_TANGENCY_AND_LIMIT_RELATIONS.md
    ├── R12_INCIRCLE_ARC_SIDE_AREA_LAWS.md
    ├── R13_ASYMPTOTIC_SENSITIVITY_AND_CONDITIONING.md
    └── R14_CROSS_FRAME_AND_ENGINE_MAPPING.md
```

---

## 4. Автоматическая верификация

- **Численная верификация отношений `R01`–`R14`:** `npx tsx src/tests/frRelations.test.ts`
- **Структурная проверка целостности графа и реестра `F ∪ R`:** `npx tsx src/tests/frRegistryIntegrity.test.ts`
- **Штатный набор тестов ядра:** `npm test` и `npm run lint` (`tsc --noEmit`)

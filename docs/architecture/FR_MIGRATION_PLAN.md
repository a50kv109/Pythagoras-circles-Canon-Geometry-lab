# FR_MIGRATION_PLAN — Поэтапный план безопасного внедрения архитектуры паспортов F/R

**Проект:** `pythagoras-circles-canon-geometry-lab`  
**Статус документа:** Дорожная карта внедрения (Design-Only)  
**Главный принцип:** Внедрение слоя `R`-паспортов и согласование графа `F ∪ R` выполняются **без изменения вычислительного ядра**, **без ломки существующих тестов** и **без переименования действующих ID** (`F01`–`F19`, `PCL-A01`–`PCL-G30`, `F-001`–`F-007`).

---

## 1. Инварианты безопасности миграции (Do-Not-Break Constraints)

На всех этапах миграции действуют следующие жёсткие ограничения:
1. Математические функции в `src/canonical/` (`canonicalFourCircles.ts`, `semanticContract.ts`, `legacyMapping.ts`) и `src/math/` (`FourCirclesModel.ts`, `IncenterPartition.ts`, `ThalesCircumcircle.ts`, `FourCirclesSpectralAnalysis.ts`, `SixCircleRelations*.ts`, `experiments/*`) **не меняют числовых формул**.
2. Все существующие наборы тестов в `src/tests/*.ts` и `src/tests/canonical/*.ts` должны продолжать проходить без ослабления допусков (`tol = 1e-9`).
3. Ни один существующий паспорт в `docs/canonical/formula-passports/passports/F01..F19`, `docs/FORMULA_PASSPORTS.md` и `docs/semantic-formula-passports/` не удаляется и не переименовывается.
4. UI-компоненты и локализация (`src/components/`, `src/i18n/translations.ts`) не модифицируются в рамках паспортизации (их отдельная нотационная миграция регулируется `CANONICAL_NOTATION_UI_MIGRATION_PLAN.md` с учётом поправки $O_c \neq O_o$ из аудита).

---

## 2. Фазы внедрения

### Фаза 0 — Фиксация базового аудита, независимая валидация и снятие противоречий (текущий этап)
- **Содержание:** Утверждение пакета архитектурных спецификаций (`FR_ARCHITECTURE_AUDIT.md`, `R_PASSPORT_SPECIFICATION.md`, `FR_DEPENDENCY_MODEL.md`, `R_PASSPORT_CANDIDATES.md`, `FR_MIGRATION_PLAN.md`), создание отчёта верификации `FR_VALIDATION_REPORT.md` и изолированного набора численных тестов связности `src/tests/frRelations.test.ts`.
- **Результат:** Зафиксированы таксономия `F-BASE` / `F-DERIVED` / `R-RELATION` (6 подтипов), отдельный класс `FRAME_MAPPING` для `R14`, декомпозиция семейства `R03` на два независимых узла `R03a` и `R03b`, разделение `mathematical_status` и `verification_status`, точная асимптотика `R13` ($K_i/K_c \sim t^2$), опровержение $K_a+K_b=K_c+K_i$ и перечень реальных расхождений кода/документации.
- **Критерий приёмки:** Полное отсутствие правок в вычислительном ядре (`src/math/`, `src/canonical/`), существующих тестах и старых паспортах.

### Фаза 1 — Создание каркаса реестра R и мета-аннотирование F01–F19
- **Содержание:**
  1. Создать каталог `docs/canonical/relation-passports/` со структурой:
     - `README.md` (принцип разделения `F` и `R`, ссылки на `FR_DEPENDENCY_MODEL.md`),
     - `RELATION_INVENTORY.md`,
     - `FR_COMBINED_DEPENDENCY_GRAPH.md`,
     - `passports/` (для `R01_*.md` … `R14_*.md`).
  2. Не меняя ID и формулы в `docs/canonical/formula-passports/passports/F01..F19`, добавить в индексную таблицу `FORMULA_INVENTORY.md` (или сопутствующую таблицу соответствий) классификацию роли (`F-BASE`, `F-DERIVED`, `TRANSITIONAL_TO_R`) и уточнить текстовый вывод в `F06_INRADIUS.md` по модели `F-BASE(r⊥) + F04 → R03a → F06 → F07..F09 → R03b`, устраняя логический цикл `F06–F10` без изменения кода.
  3. Исправить явную неточность в черновике `CANONICAL_NOTATION_UI_MIGRATION_PLAN.md` относительно равенства $O_c = O_o$ (привести в соответствие с `canonicalFourCircles.ts:271–274` и `PCL-G28`, где $\|O_o - O_c\| = c/2$).
- **Критерий приёмки:** Все 19 старых ID на месте; в `FR_COMBINED_DEPENDENCY_GRAPH.md` граф $F \cup R$ проверен на отсутствие циклов.

### Фаза 2 — Паспортизация Волны 1 (`R01`–`R05`, ядро стенда)
- **Содержание:** Выпустить 6 первых паспортов Волны 1 по полной схеме `A–G` из `R_PASSPORT_SPECIFICATION.md` (семейство `R03` оформляется в виде двух отдельных узловых паспортов `R03a` и `R03b`):
  - `R01_CENTRAL_SQRT_IDENTITY.md` (`PCL-E16`, `F-006`)
  - `R02_CIRCLE_AREA_PYTHAGOREAN_AND_INCIRCLE_CONTRAST.md` (`PCL-C11, E17`)
  - `R03a_GENERAL_INCIRCLE_PARTITION_S_EQ_PR.md` (`F-004`, общий инвариант $S = pr$ до `F06`)
  - `R03b_SUBTRIANGLE_PARTITION_CONSISTENCY.md` (`F10`, `F-004`, проверка $S_A + S_B + S_C = S$ после `F06–F09`)
  - `R04_EXTERIOR_SQUARES_PYTHAGOREAN_COUPLING.md` (`F13`, `PCL-B07`)
  - `R05_THALES_KC_METRIC_AND_CENTER_SHIFT.md` (`PCL-G27, G28`)
- **Критерий приёмки:** Каждый паспорт содержит верифицируемую функцию невязки, раздельные `mathematical_status` и `verification_status`, прямые ссылки на `canonicalValidators.ts` / `FourCirclesValidators.ts` / `ThalesValidators.ts` и контрольные вычисления для `(3,4,5)` и `(5,12,13)`.

### Фаза 3 — Паспортизация Волны 2 (`R06`–`R10`, спектр и масштабирование) и автоматический валидатор целостности
- **Содержание:**
  1. Выпустить паспорта `R06`–`R10` (`PARAMETRIC_COEFFICIENT`, `FUNCTIONAL_RELATION`, `CONSTANT_COEFFICIENT`, `SCALING_OPERATOR`) с единой таблицей поведения в $(t, \lambda)$ и явным маппингом $\rho = 1/t$.
  2. Разработать лёгкий read-only скрипт проверки документации и структурный тест (например, `src/tests/frRegistryIntegrity.test.ts` в дополнение к уже созданному численному набору `src/tests/frRelations.test.ts`), который автоматически проверяет 6 инвариантов из раздела 5 `FR_DEPENDENCY_MODEL.md`:
     - ацикличность объединённого графа `F ∪ R` (включая `R03a → F06 → R03b`);
     - существование всех упомянутых в `f_anchors` ID и всех путей к файлам `src/`;
     - отсутствие запрещённых обозначений (`S_a/S_b/S_c` для квадратов, голого `K_x` в формулах площадей новых паспортов, `SCALING_OPERATOR` для `R14`);
     - правило эпистемического потолка и разделение `mathematical_status` / `verification_status`.
- **Критерий приёмки:** `npm test` и структурный тест целостности `F/R` подтверждают 100% прохождение без ослабления допусков.

### Фаза 4 — Паспортизация Волны 3 (`R11`–`R13`) и адаптерного моста представлений (`R14`)
- **Содержание:**
  1. Выпустить `R11` для `SixCircleRelations.ts` / `SixCircleRelationsModel.ts` со строгим разделением доказанной части ($\rho_A, \rho_B$, тройное касание), аналитического предела $4-2\sqrt{2}$ и открытой `HYPOTHESIS` (универсальный инвариант шести окружностей).
  2. Выпустить `R12` для законов Эксп. 01–06 (`arcSideAreaCorrespondence.ts`, `incircleArcDistribution.ts`), отделяя доказанные `L-01..L-06, L-08, w_C^arc=1/4` (`PROVEN`) от численных корней `L-07` (`ANALYTICALLY_VERIFIED` + `NUMERICALLY_VERIFIED`) и явно отсекая `REFUTED` гипотезы (`L_max`).
  3. Выпустить `R13` (`SENSITIVITY_RELATION`) с точной асимптотикой $K_i/K_c = t^2 - t^3 + O(t^4) \sim t^2$ и анализом обусловленности из `test04_numericalStability.canonical.test.ts` и `frRelations.test.ts`, а также оформить `R14` в отдельном классе **`FRAME_MAPPING`** (ребро `MAPS_FRAME`, `legacyMapping.ts` + `src/integrations/tpe/canonicalMapper.ts`).
- **Критерий приёмки:** Все активные модули стенда (модули 01–10 + TPE-адаптер) полностью покрыты системой `F ∪ R` без смешения математических операторов с междевижковыми мапперами.

### Фаза 5 — Долгосрочное управление и синхронизация с UI
- **Содержание:**
  - Включение проверки целостности F/R в пре-публикационный аудит (`docs/canonical/pre-publication-audit/`).
  - При будущей реализации `IncenterPartitionSpectralPanel.tsx` (замена статических Безье-кривых на реальный расчёт из `IncenterPartition.ts`) — обновление поля `epistemic_notes` в `R03b`/`R12` и удаление предупреждения о заглушке из `06_CANONICAL_SPECTRAL_ANALYSIS.md`.
  - Любые новые исследовательские гипотезы (например, о вневписанных окружностях или универсальном шестикруговом инварианте) первоначально регистрируются строго с `mathematical_status: HYPOTHESIS` / `UNVERIFIED` и допускаются к повышению до `PROVEN` только при наличии полного дедуктивного доказательства (а прохождение тестов в `src/tests/` переводит отдельно только `verification_status` в `NUMERICALLY_VERIFIED`).

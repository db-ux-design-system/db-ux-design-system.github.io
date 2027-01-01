# Theme Builder – offene Aufgaben

Aufgaben, die aus der Arbeit am Theme Builder entstanden sind und die Components, Figma oder den Theme Builder selbst betreffen. Grundlage sind die [Architekturentscheidungen](./theme-builder.md) und der [Decision Record zum Mapping der Zustände](./theme-builder.decision-state-mapping.md).

Stand: Branch `feat/themebuilder-legacy-upload`, 2026-12-18.

## Was entschieden ist

- **Regeln für jedes Theme:** Text (`on-bg-basic-emphasis-100/90/80`, `on-bg-inverted` auf `contrast-max/high`, `on-bg-vibrant`, `on-origin`) braucht 4,5:1. Icons (`emphasis-70`, alles auf `contrast-low`) brauchen 3:1. Ein Hovered- oder Pressed-Hintergrund liegt 1,1:1 bis 1,5:1 von seinem Default entfernt.
- **Origin gegen den Seitenhintergrund ist keine Regel.** Die Origin ist immer genau die gewählte Farbe. Unter 3:1 braucht die Komponente eine Border.
- **Statusfarben im DB-Preset:** Informational = Blue, Successful = Green, Warning = Yellow, Critical = Red.
- **Ziel-Mapping ist Option 2:** Hovered und Pressed teilen sich eine Stufe nah am Default (Tabelle in [K1](#k1-mapping-option-2-übernehmen)).
- **Grün wird auf eine Familie reduziert.** Light Green bleibt als **deprecated** bestehen, damit Produkte, die es nutzen, keinen Breaking Change bekommen. Der Theme Builder zeigt es mit einem „Deprecated“-Badge. Es hat ab sofort genau die Farbe von Green. Successful zeigt auf Green.

Prüfen lässt sich jedes Theme in der Kontrastprüfung des Theme Builders: Dev Mode mit `Shift + ⌘ + D` oder `Shift + Strg + D`, dann „Kontrast prüfen“ (Auge). Die Prüfung misst mit Option 2.

## Components (`core-web`: Core Foundations, Core Components)

### K1: Mapping Option 2 übernehmen

**Was:** Die Stufen der adaptiven Hintergrund-Tokens in `@db-ux/core-foundations` auf Option 2 umstellen.

| Token                       | Light: Default → Hovered/Pressed                                                             | Dark: Default → Hovered/Pressed |
| --------------------------- | -------------------------------------------------------------------------------------------- | ------------------------------- |
| `bg-basic-level-1`          | 14 → 11                                                                                      | 1 → 3                           |
| `bg-basic-level-2`          | 13 → 11                                                                                      | 2 → 4                           |
| `bg-basic-level-3`          | 12 → 11                                                                                      | 3 → 1                           |
| `bg-basic-transparent-semi` | Stufe 6: 8 % → 16 %                                                                          | Stufe 9: 16 % → 24 %            |
| `bg-basic-transparent-full` | Stufe 6: 0 % → 16 %                                                                          | Stufe 9: 0 % → 18 %             |
| `bg-inverted-contrast-max`  | 1 → 3                                                                                        | 12 → 10                         |
| `bg-inverted-contrast-high` | 6 → 5                                                                                        | 9 → 10                          |
| `bg-inverted-contrast-low`  | 7 → 6                                                                                        | 8 → 9                           |
| `bg-vibrant`                | `vibrant-default` → `vibrant-hovered` (siehe [K5](#k5-vibrant-tokens-ausliefern-und-nutzen)) | wie Light                       |
| `origin`                    | Pressed = Hovered                                                                            | Pressed = Hovered               |

**Warum:** Das heutige Mapping verfehlt die Guideline in jedem Theme, auch im DB Theme:

- `emphasis-80` auf `level-3-pressed` (light, 3,76:1)
- `emphasis-70` auf `level-3-pressed` (light, 2,61:1)
- `emphasis-80` auf `level-2-pressed` (dark, 3,74:1)
- `emphasis-80` auf den transparenten Flächen bei Hovered und Pressed (bis 3,32:1)

Die Abstände der Zustände reichen heute von 1,05:1 bis 2,93:1.

**Erledigt, wenn:** Die Komponenten rendern die Stufen aus der Tabelle, und in der Kontrastprüfung erfüllen alle Farben 95 von 95 Prüfungen.

### K2: Pressed-Tokens als Kopie von Hovered weiterführen

**Was:** Die `-pressed`-Tokens bleiben bestehen und bekommen denselben Wert wie `-hovered`.

**Warum:** Die Komponenten lesen etwa 970 Mal einen `-pressed`-Token. Ein Entfernen wäre ein Breaking Change. Pressed ist optisch kein eigener Zustand mehr.

**Offen:** Ob Pressed langfristig aus den Komponenten entfernt wird. Das wäre ein Major-Thema.

### K3: Zustände der Vordergrund-Tokens prüfen

**Was:** `on-bg-basic-emphasis-*-hovered/-pressed`, `on-bg-inverted-hovered/-pressed` und `on-bg-vibrant-hovered/-pressed` gegen die Regeln prüfen und an Option 2 angleichen.

**Warum:** Diese Tokens sind bisher nicht geprüft. Die Kontrastprüfung rechnet mit den Default-Vordergründen.

### K4: Light Green als deprecated führen

**Was:**

- `data-color="light-green"`, `.db-color-light-green` und die `--db-light-green-*`-Tokens bleiben bestehen und werden als deprecated markiert, z. B. in der Doku und in den Release Notes (Kategorie „Deprecated“).
- Ihre Werte zeigen ab sofort auf Green (`--db-light-green-<suffix>: var(--db-green-<suffix>)`). Light Green hat damit genau dieselbe Farbe wie Green.
- Ein Entfernen ist ein eigener Breaking Change für ein späteres Major.

**Warum:** Das Design System reduziert die Grüntöne auf einen. Produkte, die Light Green nutzen, sollen ohne Änderung weiterlaufen und dabei schon das neue Grün zeigen.

**Stand im Theme Builder:** Der Export führt Light Green bereits so. Gibt es im Theme keine Familie Green, zeigt Light Green auf die Familie von Successful. In der Familienliste, der Palettenansicht und der Kontrastprüfung steht es mit „Deprecated“-Badge und ist nicht bearbeitbar.

### K5: Vibrant-Tokens ausliefern und nutzen

**Was:**

- `@db-ux/db-theme` liefert für jede Farbe die Basis-Tokens `--db-<farbe>-vibrant-default`, `-vibrant-hovered` und `-on-vibrant-default` mit, mit den Werten des Theme Builders.
- `@db-ux/core-foundations` lässt `bg-vibrant-default` auf `vibrant-default` zeigen, `bg-vibrant-hovered` und `-pressed` auf `vibrant-hovered` und `on-bg-vibrant-*` auf `on-vibrant-default`.

**Warum:** Der Theme Builder exportiert `bg-vibrant` für eigene Farben schon so (siehe [Decision Record](./theme-builder.decision-state-mapping.md)). Die eingebauten Farben nutzen heute die Palettenstufen 9 und 10. Ohne die Basis-Tokens im DB Theme wären die Tokens in Produkten ohne Theme-Builder-Theme nicht definiert.

**Abhängig von:** erscheint zusammen mit K1 und diesem PR.

### K6: Eigene Farben anwendbar machen

**Was:** Ein offizieller Weg, eigene Farben mit `data-color` und `.db-color-*` zu nutzen, z. B. ein SCSS-Mixin oder eine dokumentierte Regel.

**Warum:** `@db-ux/core-components` enthält die Zuordnung auf `--db-adaptive-*` nur für die 17 eigenen Farben. Der Theme Builder erzeugt die Regeln für eigene Farben selbst (`colorRulesCss`), mit denselben 51 Zuordnungen. Ändert sich das Mapping in den Components, muss der Builder nachziehen.

### K7: Colors-Guideline auf der Plattform anpassen

**Was:** Auf der Seite `foundation/colors` die Regel für Zustände (1,1:1 bis 1,5:1) und die Border-Regel für Origin ergänzen. Die Kontrastzusagen erst nach K1 wieder für alle Zustände formulieren.

**Warum:** Die Seite verspricht Text- und Icon-Kontraste auf allen Basic-Hintergründen. Das gilt heute nicht für Pressed und Transparent.

### K8: Zuordnung der Statusfarben übernehmen

**Was:** Die Statusfarben in `@db-ux/db-theme` so zuordnen wie im DB-Preset des Theme Builders:

| Statusfarbe   | heute im DB Theme | neu    |
| ------------- | ----------------- | ------ |
| Informational | Cyan              | Blue   |
| Successful    | Light Green       | Green  |
| Warning       | Orange            | Yellow |
| Critical      | Red               | Red    |

**Warum:** Der Theme Builder und die Colors-Seite zeigen diese Zuordnung bereits. Figma nutzt noch Cyan und Light Green (Issue core-team#3632, Punkt 8).

## Figma (Foundation)

### F1: Mapping Option 2 in den Variablen

**Was:** Die Collection „Mode“ auf die Stufen aus [K1](#k1-mapping-option-2-übernehmen) umstellen.

**Warum:** Code und Design sollen dieselben Stufen nutzen.

### F2: Light Green und Statusfarben

**Was:**

- `db-light-green` bleibt bestehen, wird als deprecated markiert und zeigt per Alias auf `db-green`, mit genau derselben Farbe.
- Die Zuordnung von Informational aus [K8](#k8-zuordnung-der-statusfarben-festlegen) übernehmen.

### F3: DB Custom Color Importer mit dem neuen Export prüfen

**Was:** Den Importer (figma-hub, Branch `fix(db-custom-color-importer)--optimizing-naming`, PR #498) mit einem aktuellen Export des Theme Builders testen.

**Prüfen:**

- Pressed-Kopien
- eigene semantische Farben (Tokens, die per Verweis auf eine Familie zeigen)
- `light-green` als Alias
- das Feld `$extensions`

Observation: Der Importer liest nur die Gruppe `colors`, `$extensions` stört ihn nicht.

## Theme Builder (dieses Repository)

### T1: Option 2 in den Export übernehmen (erledigt)

**Was:** Eigene Farben, Light Green und eigene semantische Farben werden mit Option 2 exportiert (`color/adaptive-tokens.ts`). Die Vordergrund-Tokens entsprechen `@db-ux/core-foundations` 6.7. Die eingebauten Farben überschreibt der Export nicht. Sie bekommen Option 2 mit [K1](#k1-mapping-option-2-übernehmen).

**Warum so:** Dieser PR und K1 erscheinen gleichzeitig. Ein Überschreiben der eingebauten Farben im Export wäre danach doppelt.

**Offen:** Bis K1 erscheint, zeigt die Vorschau die eingebauten Farben mit dem bisherigen Mapping. Die Kontrastprüfung zeigt sie schon mit Option 2. Nach dem Update von `@db-ux/core-foundations` in diesem Repository kann die Kontrastprüfung ohne eigene Overrides messen (`mappingOverrides` in `contrast-check.ts`).

### T2: On-Origin auf dem Hovered-Origin absichern

**Was:** Der Generator verschiebt den Hovered-Origin nur so weit, wie On-Origin darauf 4,5:1 hält. Sonst weicht er in die Gegenrichtung aus.

**Warum:** Mit dem alten Ziel 1,5:1 verfehlten 17 von 408 zufälligen Eingabefarben 4,5:1. Mit dem neuen Ziel 1,3:1 ist das nicht neu gerechnet.

### T3: Eigene semantische Farben mit Stufe pro Modus (optional)

**Was:** Eine eigene semantische Farbe kann auf eine Stufe ihrer Familie zeigen, getrennt für Light und Dark.

**Warum:** Nemo pflegt Light- und Dark-Origin getrennt, z. B. `dienstabteil` light `#16181b`, dark `#edeef0`. Heute zeigt eine semantische Farbe immer auf den Origin ihrer Familie.

**Abhängig von:** einer Rückmeldung von Nemo, ob sie von ihren Custom Colors nur die Origin-Tokens nutzen.

### T4: Weitere Browser prüfen

**Was:** Safari und Firefox testen. Wichtig sind dabei:

- das Scrollen der Vorschau nach dem Willkommensdialog
- der Kurzbefehl für den Dev Mode (`⌘/Strg + Shift + D` ist in Chrome und Edge mit „Alle Tabs als Lesezeichen speichern“ belegt und wird auf der Seite unterdrückt)

### T5: Übergang der Colors-Seite zurückbauen

**Was:** Sobald `@db-ux/db-theme` die Farben des DB-Presets ausliefert (Informational Blue, Successful Green, Light Green gleich Green, harmonisierte Origins), den Übergang auf der Colors-Seite entfernen:

- `content/pages/documentation/foundation/colors/_ColorScope.astro` und `template/components/ThemeBuilder/platform-scope.ts`
- die Wrapper `.colors-db-preset` in `_ColorTable.astro` und `_ColorPlayground.astro`
- den Hinweis über der Token-Tabelle (EN und DE)

**Warum:** Bis dahin zeigt die Seite Playground und Tokens mit den Farben des Theme Builders. Produkte bekommen mit dem aktuellen Paket noch die bisherigen Werte. Der Übergang bindet etwa 130 KB CSS in die Seite ein.

### T6: Pull Request und Aufräumen

**Was:**

- Pull Request für `feat/themebuilder-legacy-upload` anlegen. Der Name enthält noch „legacy“, eventuell umbenennen.
- Die Playwright-Tests laufen lassen. Die Snapshots aktualisiert die Pipeline.
- Die gemergten Branches löschen: `feature/neutral-and-vibrant` lokal und remote, dazu lokal `feature/neutral-origin-saturation`, `feat-theme-builder`, `feature/theme-builder-intro-dialog` und `fix-theme-builder-route`.

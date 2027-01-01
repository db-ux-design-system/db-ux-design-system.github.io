# Theme Builder – Architekturentscheidungen

Dieses Dokument hält fest, wie der Theme Builder aufgebaut ist und warum. Jede Entscheidung folgt dem Schema eines Architecture Decision Record (ADR): Kontext, Entscheidung, Begründung, verworfene Alternativen, Folgen.

Stand: Branch `feat/themebuilder-legacy-upload`. Er enthält `feature/neutral-and-vibrant` und die Funktionen ab [ADR 14](#adr-14-theme-pakete-alter-und-neuer-builder-lassen-sich-importieren). Teile davon sind noch nicht auf `main` (siehe [Abgrenzung](#abgrenzung)).

## Entscheidungen in eigenen Records

- [Mapping der Zustände](./theme-builder.decision-state-mapping.md) – `accepted`; lesen, wenn sich Stufen von Hintergründen oder Zuständen ändern oder die Frage ist, warum Hovered und Pressed eine gemeinsame Stufe haben. Gilt im Export für eigene Farben und in der Kontrastprüfung, für die eingebauten Farben mit K1.

## Offene Aufgaben

Was Components, Figma und der Theme Builder noch umsetzen müssen, steht in [`theme-builder.todos.md`](./theme-builder.todos.md).

## Überblick

Der Theme Builder erzeugt aus einer Konfiguration die CSS-Variablen eines Themes für das DB UX Design System. Er läuft komplett im Browser.

```text
Konfiguration (ThemeConfig)
  → buildTheme()               theme.ts
      → Familien-Paletten      color/palette-rule.ts
      → Adaptive Tokens        color/adaptive-tokens.ts
      → Semantic-Aliase        brand, neutral, informational, …
  → Tokens (flache Map)
      → Live-Vorschau          preview-runtime.ts (iframe)
      → Export                 theme.css, theme.legacy.css, theme.fonts.css,
                               theme.tokens.json, README.md (zip.ts)
Theme-Paket (ZIP oder JSON)
  → importTheme()              theme-import.ts, unzip.ts
  → Konfiguration
```

| Datei                      | Aufgabe                                                                |
| -------------------------- | ---------------------------------------------------------------------- |
| `theme.ts`                 | Modell, Presets, `buildTheme`, Export, Migration alter Konfigurationen |
| `color/palette-rule.ts`    | Palettenregel: 15 Stufen, Origin-Zustände, Vibrant                     |
| `color/adaptive-tokens.ts` | Adaptive Tokens (`bg-*`, `on-bg-*`) pro Familie                        |
| `color/hsluv.ts`           | Farbraum-Mathematik (HSLuv)                                            |
| `preset-store.ts`          | Kurze Links, Speicherung im `localStorage`                             |
| `preview-runtime.ts`       | Vorschau im iframe, empfängt die Konfiguration per `postMessage`       |
| `theme-import.ts`          | Import von Theme-Paketen des alten und neuen Builders                  |
| `unzip.ts`                 | ZIP-Leser ohne Abhängigkeit (store und deflate)                        |
| `contrast-check.ts`        | Kontrastprüfung im Dev Mode, misst in der Vorschau                     |
| `ThemeBuilder.tsx`         | Oberfläche                                                             |
| `messages.ts`              | Texte in EN und DE                                                     |

## Farbmodell

### ADR 1: Eine Palette entsteht allein aus ihrem Origin

**Status:** angenommen

**Kontext:** Frühere Paletten trugen feste Werte für Farbton und Sättigung (`h`, `s`) pro Farbe, zusätzlich zum Origin.

**Entscheidung:** Der Origin (ein Hex-Wert) ist die einzige Eingabe. Farbton, Sättigung und Helligkeit der Palette leiten sich daraus ab (`hsluvOf`). Feste `h`/`s`-Konstanten gibt es nur noch als optionale Überschreibung.

**Begründung:**

- Es gibt eine Quelle der Wahrheit pro Farbe.
- Eigene Farben („Add Color“) funktionieren nach derselben Regel wie die mitgelieferten.

**Folgen:** Ändert sich ein Origin, fallen gespeicherte `h`/`s`-Werte der Familie weg, außer die Familie hat eine Sättigungsbegrenzung (siehe [ADR 9](#adr-9-die-sättigungsbegrenzung-ist-eine-option-jeder-familie)).

### ADR 2: Der Farbraum ist HSLuv, die Palette hat 15 Stufen

**Status:** angenommen

**Kontext:** Das Design System braucht Paletten, bei denen Stufe N in jeder Farbe denselben Kontrast hat.

**Entscheidung:** Die Palette rechnet in HSLuv (CIELUV LCh). Sie hat 15 Stufen (`palette/0` bis `palette/14`, dunkel nach hell) mit den Helligkeiten `LIGHTNESS_STEPS = [4, 8, 14, 20, 26, 32, 40, 50, 60, 70, 80, 90, 94, 96, 98]`.

**Begründung:** Die Helligkeit L in HSLuv entspricht L* in CIELUV und ist eine reine Funktion der Luminanz. Alle Farben auf derselben Stufe haben deshalb denselben WCAG-Kontrast. Das macht Aussagen wie „Stufe 6 hat auf Stufe 1 mindestens 4,5:1“ unabhängig von der Farbe.

**Folgen:** Die Stufen sind kontrastgleich, aber nicht farbigkeitsgleich. Wie bunt eine Stufe wirkt, hängt von der Farbe ab (siehe [ADR 3](#adr-3-tint-floor-von-50--und-gelb-farbtonverschiebung)).

### ADR 3: Tint Floor von 50 % und Gelb-Farbtonverschiebung

**Status:** angenommen, weicht bewusst vom Generator ab

**Kontext:** Ab Stufe 10 begrenzt eine gemeinsame Chroma-Obergrenze alle Farben. Sie ist das Minimum aller Gamut-Grenzen und wird von Rot und Pink bestimmt. Farben mit weitem Gamut (Gelb, Grün, Türkis) behalten dort nur etwa ein Drittel ihrer eigenen Chroma. Gelb wirkt auf den hellen Stufen beige statt pastellig. Dazu kippt ein Gelb mit Farbton unter 76 beim Aufhellen ins Aprikosenfarbene.

**Entscheidung:**

- `TINT_FLOOR = 0.5`: Auf den hellen Stufen behält jede Farbe mindestens 50 % ihrer eigenen Chroma, begrenzt auf die Chroma des Origins.
- Für Farbtöne unter `YELLOW_TINT_HUE = 76` (Bereich `YELLOW_HUE = 70` ± `YELLOW_BAND = 30`) werden die hellen Stufen Richtung 76 gedreht. Das DB-Gelb `#ffea00` liegt darüber und behält seinen Farbton.
- Die Regel gilt für alle Farben gleich. Es ändern sich nur Gelb, Grün und Türkis.
- `tintFloor: 0` schaltet die Regel ab und liefert die Ausgabe des Generators.

**Begründung:** 50 % hält Farbidentität und gleichmäßigen Verlauf im Gleichgewicht. Die Helligkeit bleibt unverändert, der Kontrast jeder Stufe ändert sich nicht.

**Verworfene Alternativen:**

- 55 %, 60 % und 75 %: Ab 55 % entsteht auf Stufe 10 ein Olivstich. Hohe Werte übersättigen Grün und Türkis.
- Ein Regler in der Oberfläche: nur als Experiment gebaut und wieder entfernt, weil die Regel für alle Farben gleich sein soll.
- `capAtOrigin` (keine Stufe farbiger als der Origin): bleibt als Option im Code, ist aber aus und wird nicht genutzt.

### ADR 4: Origins sind gerundete HSL-Werte, Rot und Lilac sind fest

**Status:** angenommen, weicht vom Generator ab

**Kontext:** Die Origins der Zusatzfarben waren uneinheitlich in Sättigung und Helligkeit. Blau und Violett lagen im wahrgenommenen Farbton (OKLCH) nah an Lilac.

**Entscheidung:**

| Farbe     | Origin    | Anmerkung                |
| --------- | --------- | ------------------------ |
| Yellow    | `#ffea00` |                          |
| Orange    | `#f58f00` |                          |
| Red       | `#ec0016` | fest (Markenfarbe)       |
| Burgundy  | `#a1455c` |                          |
| Pink      | `#eb4799` |                          |
| Violet    | `#9145a1` |                          |
| Blue      | `#144bb8` | HSL 220/80/40, nicht 240 |
| Cyan      | `#269dd9` |                          |
| Turquoise | `#00998c` |                          |
| Green     | `#80bf40` |                          |
| Lilac     | `#aa99ff` | fest (Markenfarbe)       |

**Begründung:** Jede Farbe behält ihren Namen im wahrgenommenen Farbton. Blau bei 240 läge zu nah an Lilac und wäre nicht mehr klar von ihm getrennt.

**Folgen:** Die Origins stehen in `BUILTIN_ORIGINS` (Palettenregel) und `FAMILIES` (`theme.ts`). Ändert man einen, muss man den anderen mitziehen.

### ADR 5: Hovered ist der einzige Zustand

**Status:** angenommen, geändert durch [ADR 16](#adr-16-das-theme-funktioniert-auch-im-bisherigen-system) und den [Decision Record zum Mapping der Zustände](./theme-builder.decision-state-mapping.md)

**Kontext:** Das Design System kannte Hovered und Pressed.

**Entscheidung:**

- Es gibt sichtbar nur Hovered. Pressed wird als Kopie von Hovered exportiert, weil die Komponenten die Tokens weiter lesen (siehe [ADR 16](#adr-16-das-theme-funktioniert-auch-im-bisherigen-system)).
- Der Hovered-Wert eines Origins ist die kleinste Helligkeitsverschiebung, die gegen den Default `HOVER_MIN_CONTRAST = 1.3` erreicht. Das Ergebnis liegt knapp darüber, bei den Farben des DB-Presets bei 1,30–1,32:1. Vorher war der Wert 1,5.
- Bei dunklen Origins (L ≤ `ORIGIN_FLIP_L = 52`) wird bevorzugt dunkler, sonst heller. Läuft die bevorzugte Richtung vorher in Schwarz oder Weiß, gilt die Gegenrichtung. Die Richtung ist immer automatisch.

**Begründung:** Die Regel für jeden Zustand ist 1,1:1 bis 1,5:1 gegen den Default: sichtbar, aber nicht zu stark. Mit 1,5 lagen die Ergebnisse knapp darüber (z. B. 1,53 bei Rot). 1,3 liegt in der Mitte des Bereichs.

**Folgen:**

- Die adaptiven Tokens eigener Farben (`adaptive-tokens.ts`) folgen Option 2 aus dem [Decision Record](./theme-builder.decision-state-mapping.md). Die alte Regel mit mindestens 1,5:1 für Hovered-Hintergründe gilt nicht mehr.
- Ein Hovered-Origin näher am Default hält On-Origin eher bei 4,5:1. Die Lücke aus der WCAG-Analyse (On-Origin auf Hovered unter 4,5:1 bei 17 von 408 Eingabefarben) ist mit 1,3 nicht neu gerechnet.

### ADR 6: On-Origin ist immer reines Weiß oder Schwarz

**Status:** angenommen, weicht von der Palettenregel ab

**Entscheidung:** Der Text auf einem Origin ist `#ffffff` oder `#000000`, je nachdem, was mehr Kontrast gibt (`applyPureOnOrigin`).

**Begründung:** Die Palettenregel nutzt das Ende der eigenen Palette (z. B. `#fff8f8` bei DB-Rot, 4,38:1 statt 4,59:1 mit Weiß). Reines Weiß oder Schwarz erreicht den höchsten möglichen Kontrast.

**Folgen:** Die Oberfläche zeigt pro Familie „Text on origin“ mit dem Kontrast und einem AA-Hinweis (4,5:1).

### ADR 7: Vibrant ist die farbigste lesbare Form, mit Schwarz als Textfarbe

**Status:** angenommen

**Kontext:** Für Flächen in voller Farbigkeit braucht jede Familie einen Vibrant-Wert, auf dem Text lesbar bleibt.

**Entscheidung:**

- Vibrant ist die Helligkeit, bei der die Farbe ihre höchste Chroma erreicht und der Text darauf lesbar bleibt: WCAG 4,5:1 **und** APCA |Lc| ≥ `VIBRANT_MIN_APCA = 50`.
- Die Textfarbe ist immer `#000000` (`ON_VIBRANT`), in Light und Dark.
- Vibrant nutzt die Sättigung des Origins. Eine gedämpfte Farbe bleibt gedämpft.
- Die Helligkeit ist auf `VIBRANT_MAX_L = 85` begrenzt.
- Hovered erreicht etwa 1,3:1 gegen den Default (`HOVER_MIN_CONTRAST`, wie beim Origin). Bevorzugt dunkler, heller nur, wenn Schwarz darauf unlesbar würde.

**Begründung:**

- WCAG 2 überschätzt Schwarz auf gesättigten Mitteltönen wie Rot oder Blau. Die APCA-Untergrenze fängt das ab.
- Farben mit weitem Gamut (Gelb, Grün, Türkis) erreichen ihre höchste Chroma bei L* ≈ 91 und wirken dort neonfarben. Die Begrenzung auf 85 hält sie in einem gemeinsamen Band mit den dunkleren Farben. Nur diese drei ändern sich.

**Verworfene Alternativen:**

- Weiß oder Schwarz pro Farbe als Textfarbe: gebaut und auf Wunsch wieder zurückgenommen.
- `VIBRANT_MAX_L` 80 und 90: ausprobiert, gewählt wurde 85.

**Folgen:**

- Vibrant ist kein Teil der Palette, sondern ein eigener Wert pro Familie (`vibrant-default`, `vibrant-hovered`, `on-vibrant-default`).
- Die adaptiven Tokens `bg-vibrant-*` und `on-bg-vibrant-*` zeigen auf diese Werte, nicht auf die Palettenstufen 9 und 10. Pressed ist eine Kopie von Hovered. Im Export gilt das für eigene Farben; für die eingebauten Farben folgt es mit K1 und K5.
- Gemessen im DB-Preset: Schwarz erreicht 7,4–14,2:1 auf Default und 9,7–12,5:1 auf Hovered, Hovered liegt 1,30–1,32:1 vom Default entfernt.

## Semantik und Familien

### ADR 8: Primary und Neutral sind Zuordnungen, keine Paletten

**Status:** angenommen

**Kontext:** `brand` (Primary) und `neutral` hatten eigene Paletten und standen in der Oberfläche unter „Main Colors“. In Figma war „Brand“ ein exaktes Duplikat von „Red“ (alle 76 Variablen identisch). Die Status-Farben (Informational, Successful, Warning, Critical) waren dagegen schon reine Zuordnungen auf eine Familie.

**Entscheidung:**

- Es gibt sechs semantische Farben: `brand` (Primary), `neutral`, `informational`, `successful`, `warning`, `critical`.
- Jede ist ein Alias auf eine Familie. Standard: Primary = Red, Neutral = Grey, Informational = Blue, Successful = Green, Warning = Yellow, Critical = Red. Vorher war Warning Orange.
- Die Tokens `--db-brand-*` und `--db-neutral-*` bleiben bestehen. Sie zeigen per `var(--db-<familie>-<suffix>)` auf die gewählte Familie.
- Aliasiert werden nur die Basis-Tokens (Palette, Origin, On-Origin, Vibrant). Die adaptiven Tokens des DB Themes lesen `--db-<key>-N` und folgen dem Alias von selbst.
- Alle sechs stehen im Abschnitt „Semantic colors“. „Main Colors“ ist entfallen.

**Begründung:**

- Eine Semantik beschreibt eine Rolle, keine Farbe. Sie sollte keine eigene Palette haben.
- Es entstehen keine Duplikate mehr (Brand = Red).
- Primary und Neutral folgen derselben Logik wie die Status-Farben.

**Verworfene Alternative:** `COLOR_KEYS` mit eigener Palette für Primary und Neutral beibehalten. Das hätte Duplikate und zwei Konzepte nebeneinander bedeutet.

**Folgen:**

- Wer eine eigene Primary-Farbe will, legt eine Familie an und ordnet sie zu. Die Presets Station, S-Bahn und Neutral bringen ihre Primary-Farbe als eigene Familie mit (`station` `#17217c`, `s-bahn` `#408335`, `black` `#000000` mit Dark-Origin `#ffffff`).
- „Shuffle“ legt für Primary die Familie `primary` an. Das verhindert, dass sich Red und damit Critical mitändert.
- Die Palettenansicht zeigt nur Familien, weil Primary und Neutral sonst doppelt erschienen.

### ADR 9: Die Sättigungsbegrenzung ist eine Option jeder Familie

**Status:** angenommen

**Kontext:** Für Neutral gab es einen Sonderregler („Neutral saturation“). Ein getönter dunkler Origin wie `#090f1b` hat eine abgeleitete Sättigung von etwa 52. Das würde die hellen Stufen bläulich färben.

**Entscheidung:**

- `saturationCap` (0–100) ist ein optionales Feld jeder Familie. Die Rampen-Sättigung ist `min(Sättigung des Origins, saturationCap)`. Die Begrenzung kann nur dämpfen, nie anheben.
- Sie ist für jede Familie ein Opt-in über einen Icon-Button am Hex-Feld.
- Grey startet mit `saturationCap = 15` (`NEUTRAL_RAMP_SATURATION`).
- Ein fehlender Cap heißt „aus“, auch bei Grey.
- Das Flag `neutral` einer Familie steuert nur noch die Palettenenden in echtem Schwarz und Weiß (`GREY_ANCHORS`). Es hat keine Oberfläche.

**Begründung:** Neutral soll kein Sonderfall sein. Dass die Palette bis Schwarz und Weiß reicht, ist dagegen eine fachliche Eigenschaft der einen Familie für Neutral.

**Verworfene Alternativen:**

- Das Feld für jede Familie immer sichtbar: ein Zahlenfeld pro Farbe, das fast niemand braucht.
- Die Palettenenden ebenfalls pro Familie wählbar: ein zweites, eigenständiges Flag mit anderer Wirkung (Ceiling aus, Anker gesetzt).

**Folgen:** Die Vorschau bekam einen Fehler: `sanitizeConfig` setzte den Cap bei Grey zurück, wenn er fehlte. Die Vorschau, ein Neuladen und geteilte Links stellten ihn deshalb wieder her. Der Fehler ist behoben (`0bd37e0d`). Ein fehlender Cap bleibt fehlend, nur die Migration alter Konfigurationen setzt ihn ausdrücklich.

### ADR 10: Grey ist eine normale Familie, jede Familie ist löschbar

**Status:** angenommen

**Entscheidung:**

- Grey ist eine sichtbare, änderbare Familie an erster Stelle.
- Jede Familie lässt sich löschen, auch die mitgelieferten. Die letzte bleibt stehen, damit jede Semantik ein Ziel hat.
- Wird eine zugeordnete Familie gelöscht, fällt die Semantik auf ihren Standard zurück, sonst auf die erste verbleibende Familie (`defaultFamilyFor`).
- Jede Familie kann einen eigenen Dark-Origin haben (`originDark`). Das galt früher nur für Primary.
- Fehlt eine gespeicherte Familie, wird sie nicht wiederhergestellt.

**Begründung:** Wer im eigenen Theme nur drei Farben braucht, soll die anderen nicht mitführen müssen. Ein eigener Dark-Origin ist bei jeder Farbe sinnvoll, die auf dunklem Grund sichtbar bleiben muss.

**Folgen:**

- Die adaptiven Tokens (`bg-*`, `on-bg-*`) liefert das DB Theme nur für die zehn Familien Yellow bis Green. Der Builder erzeugt sie für alle anderen (Grey, Lilac, eigene und die Familien der Presets). Grey und Lilac sind deshalb als `builtin: false` markiert, obwohl sie mitgeliefert werden.
- Für dieselben Farben erzeugt der Builder auch die Regeln `.db-color-<key>` und `[data-color=<key>]` (siehe [ADR 16](#adr-16-das-theme-funktioniert-auch-im-bisherigen-system)).
- Eine umbenannte mitgelieferte Familie ist danach eine eigene Familie (`builtin: false`) und bekommt ihren eigenen Token-Satz. Semantische Farben, die auf sie zeigen, ziehen beim Umbenennen und Löschen mit.

### ADR 11: Gespeicherte Konfigurationen und Links werden beim Laden migriert

**Status:** angenommen

**Kontext:** Alte Konfigurationen und geteilte Links (`?theme=…`) enthalten `colors.brand` und `colors.neutral` und keine Grey-Familie.

**Entscheidung:** `sanitizeConfig` erkennt das Feld `colors` und überführt es (`migrateLegacyColors`):

- `colors.neutral` wird zur Familie Grey, inklusive Origin und Sättigungsbegrenzung.
- `colors.brand` zeigt auf eine vorhandene Familie mit demselben Origin (z. B. Red), wenn es weder Dark-Origin noch eigene Rampe hat. Sonst entsteht eine neue Familie „Primary“ mit Origin, Dark-Origin und Rampe.

**Begründung:** Geteilte Links müssen weiter funktionieren. Die Migration läuft bei jedem Laden, es gibt keine Versionsnummer in der Konfiguration.

**Folgen:** Ungültige oder fehlende Teile füllt `sanitizeConfig` mit den Standardwerten. Eine Konfiguration ohne gültige Familie erhält die Standardfamilien.

## Vorschau und Oberfläche

### ADR 12: Die Vorschau bekommt die Konfiguration, nicht die Tokens

**Status:** angenommen

**Kontext:** Die Vorschau ist ein iframe, das nicht neu laden soll, solange man den Builder bedient.

**Entscheidung:** Der Builder schickt die Konfiguration per `postMessage` (nur gleiche Origin). Die Vorschau bereinigt sie mit `sanitizeConfig`, baut die Tokens selbst und schreibt sie in ein `<style>`-Element.

**Begründung:** Das iframe lädt einmal. Spätere Änderungen laufen über `postMessage`, damit es nie neu lädt. Builder und Vorschau nutzen dieselbe Logik (`buildTheme`).

**Folgen:**

- `sanitizeConfig` darf keine Standardwerte einsetzen, die der Nutzer bewusst entfernt hat (siehe [ADR 9](#adr-9-die-sättigungsbegrenzung-ist-eine-option-jeder-familie)).
- Der Willkommensdialog öffnet sich beim Laden, während die Vorschau ihr Layout berechnet. Chromium ließ den Scroll-Container der Vorschau danach nicht mehr per Mausrad scrollen, bis sich sein Layout änderte (z. B. durch einen Tabwechsel). Beim Schließen des Dialogs schaltet der Builder deshalb das Overflow des Containers einmal aus und an (`refreshPreviewScroll`). In Safari und Firefox ist das nicht geprüft.

### ADR 13: Aktionen am Feld sind Icon-Buttons im Feld

**Status:** angenommen

**Kontext:** „Separate dark mode color“ war ein breiter Button unter jedem Hex-Feld. Er war zu groß und zu präsent für eine selten genutzte Option. Auch die Icon-Buttons neben dem Feld machten es schmaler als die Felder ohne Aktion.

**Entscheidung:**

- Bearbeiten (`pen`), Dark-Mode-Farbe hinzufügen (`moon`), Sättigung begrenzen (`water_drop`) und Entfernen (`bin`) sind kleine Icon-Buttons rechts **im** Hex-Feld. Sie erscheinen bei Hover und Fokus, auf Touch-Geräten immer. Das Feld reserviert so viel Platz, wie Buttons da sind (`--tb-action-count`).
- Das gilt auch für das Zahlenfeld der Sättigungsbegrenzung und für die Selects eigener semantischer Farben (dort vor dem Pfeil).
- Bearbeiten öffnet denselben Dialog wie „Farbe hinzufügen“, mit Name und Origin. Ein Doppelklick auf das Label öffnet ihn ebenfalls. Ein Eingabefeld direkt in der Liste wurde gebaut und verworfen, weil es die Liste uneinheitlich machte.
- Die Hinweise zur Sättigungsbegrenzung stehen als Tooltip am Zahlenfeld, nicht als Dauertext darunter.

**Begründung:** Optionen, die selten gebraucht werden, nehmen im Ruhezustand keinen Platz weg. Die Buttons sind echte, fokussierbare Elemente, damit die Tooltips auch per Tastatur erreichbar sind.

**Technische Randbedingungen:**

- `DBTooltip` darf laut Lint-Regel nur an einem interaktiven Element hängen.
- Für `type="number"` positioniert `@db-ux/core-components` kein `iconTrailing`. Ein Info-Icon im Feld ist deshalb nicht möglich.
- Der Tooltip am Input erscheint bei `:hover` und `:focus-visible` des Wrappers. Fokus erhält aber das `<input>` darin. Eine Regel in `ThemeBuilder.css` blendet ihn zusätzlich bei `:focus-within` ein. Ändert sich der sichtbare Zustand in `@db-ux/core-components`, muss die Regel nachgezogen werden.
- `DBTooltip` prüft den Platz links vom Auslöser anhand der Tooltip-Breite, auch bei End-Ausrichtung. Ein langer Tooltip gilt dann als „passt nicht“ und klappt über die Panelkante in die Vorschau. Deshalb sitzen die Tooltips mit `bottom-end` unter dem Button und die Labels sind kurz („Add dark mode color“, „Cap saturation“). Bei sehr langen Familiennamen („Remove …“) kann das wieder auftreten. Die Korrektur gehört in die Komponente.

## Import, Semantik und Kompatibilität

### ADR 14: Theme-Pakete alter und neuer Builder lassen sich importieren

**Status:** angenommen

**Kontext:** Teams wie Nemo haben Themes aus dem alten Theme Builder. Das Paket ist ein ZIP mit einer JSON-Datei (`colors`, `additionalColors`, `customColors`, je mit `origin` und expliziten Light- und Dark-Zuständen). Der neue Builder lädt ebenfalls ein ZIP herunter.

**Entscheidung:**

- Ein Button „Theme importieren“ nimmt ein ZIP oder die JSON-Datei daraus. Der ZIP-Leser (`unzip.ts`) kommt ohne Abhängigkeit aus und nutzt `DecompressionStream`.
- `theme.tokens.json` des neuen Builders trägt die komplette Konfiguration unter `$extensions["com.db-ux.theme-builder"].config`. Der Import stellt das Theme damit verlustfrei wieder her. Exporte ohne dieses Feld werden aus den Origin-Tokens gelesen.
- Aus dem alten Format werden nur die Origins übernommen. Palette und Zustände leitet der Builder selbst ab. Primary und Neutral laufen über die Migration aus [ADR 11](#adr-11-gespeicherte-konfigurationen-und-links-werden-beim-laden-migriert), Statusfarben zeigen auf die Familie mit demselben Origin.
- Ein eigener Dark-Origin wird pro Familie übernommen, wenn er vom Light-Origin abweicht.
- `light-green` wird beim Import nicht als Familie übernommen. Das Design System reduziert die Grüntöne auf einen, Successful bleibt auf Green. Light Green bleibt im Export als deprecated Alias von Green erhalten (siehe [ADR 16](#adr-16-das-theme-funktioniert-auch-im-bisherigen-system)).
- Eine alte Custom Color, die exakt einer Familie entspricht (gleicher Origin und Dark-Origin), wird eine eigene semantische Farbe statt einer doppelten Familie (siehe [ADR 15](#adr-15-eigene-semantische-farben-zeigen-auf-eine-familie)).
- Andere Einstellungen der aktuellen Konfiguration (Radius, Schriften, Icons, Dichte, Modus) bleiben beim alten Format erhalten.
- Alte Exporte enthalten immer alle DB-Farben mit den Origins des bisherigen DB Themes. Enthält eine Datei im alten Format (oder `theme.tokens.json` ohne eingebettete Konfiguration) solche unveränderten Farben, fragt der Builder vor dem Übernehmen: „Aktualisieren“ oder „Behalten“. Schließen des Dialogs bricht den Import ab.
  - Aktualisieren: Unveränderte Familien, Primary, Neutral und Statusfarben bekommen die aktuellen DB-Defaults (`FAMILIES`, `SEMANTIC_DEFAULTS`). Angepasste Farben werden übernommen.
  - Behalten: Alle Origins kommen aus der Datei, wie vor der Frage.
  - „Unverändert“ heißt: Der Origin steht in `PREVIOUS_DB_ORIGINS` (`theme-import.ts`) und es gibt keinen abweichenden Dark-Origin. Hex-Werte werden kleingeschrieben verglichen. Quelle der Tabelle: `@db-ux/db-theme` 7.3.1 (`_default-properties.scss`), `DBTheme.json` des alten Builders und die Origins in `theme.ts` bis Commit `009f3fed`. Orange hat zwei Werte (`#f39200`, `#f69400`).
  - Eine angepasste Statusfarbe oder Primary wird mit den Origins aus der Datei verglichen. Zeigt sie auf eine alte DB-Farbe (z. B. Warning auf das alte Cyan), zeigt sie auf diese Familie und bekommt deren aktuellen Origin.
  - Custom Colors werden mit den Origins verglichen, die die Familien nach dem Aktualisieren haben. Eine Custom Color mit einem alten DB-Origin (z. B. `fahrrad` = altes Blue) wird dann eine eigene Familie und behält ihre Farbe.
  - Die Frage erscheint nur, wenn sich beide Varianten unterscheiden. Exporte mit eingebetteter Konfiguration und komplett eigene Themes werden ohne Frage übernommen. Die Anzahl der importierten Farben ist in beiden Varianten gleich, eine aktualisierte Farbe zählt als importiert.

**Begründung:** Bestehende Themes sollen ohne Handarbeit in das neue Modell kommen. Die eingebettete Konfiguration ist die einzige Form, die Namen, gelöschte Familien und Einstellungen erhält. Ein alter Export kann nicht unterscheiden, ob eine DB-Farbe bewusst gewählt oder nur nicht geändert wurde. Deshalb entscheidet die Person beim Import, statt dass der Builder automatisch aktualisiert.

**Folgen:**

- Observation: Das Paket „DB NemoTheme September 2025“ ergibt 25 Farben, davon 24 Familien und eine semantische Farbe (`fahrrad` → Blue). Die übrigen zwölf Custom Colors weichen vom Origin ihrer Familie ab und bleiben eigene Familien. Mit „Aktualisieren“ wird `fahrrad` eine eigene Familie mit `#1455c0`, Informational zeigt auf Blue und Warning auf Yellow.
- Exporte mit eingebetteter Konfiguration aus der Zeit vor den harmonisierten Origins tragen noch die alten DB-Origins. Sie werden ohne Frage exakt wiederhergestellt.

### ADR 15: Eigene semantische Farben zeigen auf eine Familie

**Status:** angenommen

**Kontext:** Nemo legt zum Teil keine neuen Farben an, sondern Bedeutungen (Sitzplatzkategorien), die auf bestehende Farben zeigen.

**Entscheidung:**

- Unter „Semantische Farben“ lassen sich eigene semantische Farben mit Name und Familie anlegen, bearbeiten und löschen (`customSemantics`).
- Der Export behandelt sie wie die Statusfarben: `--db-<key>-*` zeigt per `var()` auf die Familie. Weil das DB Theme sie nicht kennt, bekommen sie zusätzlich den adaptiven Satz und die `data-color`-Regel.
- Familien und semantische Farben teilen sich den CSS-Präfix, ein Name darf deshalb nicht doppelt vorkommen.
- Wird eine Familie gelöscht, fällt die semantische Farbe auf die erste verbleibende Familie zurück. Beim Umbenennen zieht sie mit.
- Primary, Neutral und die vier Statusfarben sind fest und nicht löschbar.

**Verworfene Alternative:** Eine semantische Farbe mit eigener Stufe pro Modus (z. B. light Stufe 6, dark Stufe 9). Das bildet Nemos getrennte Light- und Dark-Origins genauer ab, ist aber nicht umgesetzt. Hypothesis: Nemo nutzt von seinen Custom Colors nur die Origin-Tokens.

**Folgen:**

- Der Style-Dictionary-Export zerlegte Verweise auf Farbschlüssel mit Bindestrich (`{colors.s.bahn.7}` statt `{colors.s-bahn.7}`). Das betraf auch das S-Bahn-Preset auf `main` und ist behoben: Der längste passende Farbschlüssel gewinnt, auch beim Gruppieren der Tokens.

### ADR 16: Das Theme funktioniert auch im bisherigen System

**Status:** angenommen

**Kontext:** Geprüft war bisher nur die neue Foundation in Figma. Produkte nutzen aber `@db-ux/core-components` und `@db-ux/db-theme` (geprüft mit 6.7.0 und 7.3.1). Was der Builder nicht setzt, bleibt dort auf dem Wert des DB Themes.

**Entscheidung:**

- Jeder Hovered-Token bekommt einen Pressed-Token mit demselben Wert (`withPressedFallback`). Ohne ihn blieb Pressed auf DB-Rot (`#bd000f`), auch bei einer anderen Primary-Farbe.
- Für Farben ohne Regel im Design System (eigene Familien, Grey, Lilac, eigene semantische Farben) erzeugt der Builder `.db-color-<key>, [data-color="<key>"]` mit denselben 51 Zuordnungen auf `--db-adaptive-*` wie `@db-ux/core-components` (`colorRulesCss`). Die Vorschau nutzt sie ebenfalls.
- Light Green ist deprecated. Es bleibt bestehen, damit Produkte mit `data-color="light-green"` keinen Breaking Change bekommen, und wird als Alias mit genau der Farbe von Green exportiert. Ohne Familie Green zeigt es auf die Familie von Successful. Die Oberfläche zeigt es nicht bearbeitbar mit „Deprecated“-Badge unter den Farbfamilien, in der Palettenansicht und in der Kontrastprüfung.

**Begründung:** Ein Theme muss in der neuen Foundation und im bisherigen System funktionieren.

**Folgen:**

- Observation: Die Komponenten lesen pro Farbe 23 Eingabe-Tokens (Palette, Origin light/dark mit Default/Hovered/Pressed, On-Origin). Für alle 17 Farben mit `data-color` im System liefert der Builder alle 23.
- Der Export wird größer: Pressed-Kopien und die Regeln für eigene Farben.
- Die WCAG-Prüfung des Mappings steht im [Decision Record](./theme-builder.decision-state-mapping.md).

## Werkzeuge

### ADR 17: Der Dev Mode enthält die Kontrastprüfung

**Status:** angenommen

**Kontext:** Für die Arbeit am Mapping braucht das Team eine Prüfung der Kontraste. Für Nutzer des Builders ist sie zu technisch.

**Entscheidung:**

- `Shift + ⌘ + D` (macOS) oder `Shift + Strg + D` schaltet den Dev Mode um, auch mit Fokus in der Vorschau. Der Zustand bleibt pro Gerät gespeichert (`db-ux-theme-builder:dev-mode`). Nur im Dev Mode gibt es den Button „Kontrast prüfen“ (`eye`).
- Die Prüfung misst in der Vorschau: Ein unsichtbares Element bekommt `data-color` und `data-mode`, gelesen werden die berechneten Farben der `--db-adaptive-*`-Tokens. Sie zeigt damit die echten Paletten des Themes.
- Sie zeigt pro Farbe und Modus die Kombinationen der Colors-Guideline, die Palettenstufe jedes Tokens, den Abstand jedes Zustands zu Default und Origin gegen den Hintergrund (nur zur Information, unter 3:1 mit Border).
- Grenzwerte (WCAG 2.x, AA): Text 4,5:1, Icons 3:1, Hovered und Pressed 1,1:1 bis 1,5:1 zu Default. Geschachtelte Hintergründe prüft sie nicht, jede Fläche liegt auf `bg-basic-level-1-default`.
- Die Zahl neben einem Token ist die Palettenstufe im gewählten Modus, bei transparenten Flächen mit Deckkraft. `↔` ist der Kontrast einer Hovered- oder Pressed-Fläche zu ihrer Default-Fläche.
- Der Dialog hat keine erklärenden Texte. Die Erklärung steht hier und im [Decision Record](./theme-builder.decision-state-mapping.md).
- Sie misst mit dem beschlossenen Mapping Option 2 (siehe [Decision Record](./theme-builder.decision-state-mapping.md)). Die Werte kommen aus `ADAPTIVE_COLOR_TOKENS`, also aus derselben Tabelle wie der Export. Für die eingebauten Farben setzt die Prüfung sie am Messelement und im Playground, bis `@db-ux/core-foundations` Option 2 ausliefert (K1). Die Auswahl zwischen aktuellem Mapping, Option 2 und Option 3 ist entfallen, seit Option 2 beschlossen ist.
- Ein Playground rendert einen Button aus einem Background- und einem Content-Token in einem eigenen kleinen Dokument mit den Styles der Vorschau. Hovered und Pressed sind echte CSS-Zustände.

**Folgen:** Der Playground übernimmt die Styles beim Öffnen und bei jeder Theme-Änderung neu. Er wird mit der Seite angelegt; ohne das zeigte er die Werte des DB Themes, bevor die Vorschau ihr Theme hatte.

### ADR 18: Rückmeldungen sind Notifications des Design Systems

**Status:** angenommen

**Entscheidung:** Kurze Rückmeldungen (Link kopiert, Import, Dev Mode) sind `DBNotification` mit `variant="overlay"` und passender Semantik. Sie lassen sich schließen und verschwinden nach 4 Sekunden. Die Live-Region (`role="status"`, `aria-live="polite"`) bleibt dauerhaft im DOM, die Notification selbst hat `ariaLive="off"`.

**Begründung:** Das Design System hat dafür eine Komponente. Eine dauerhafte Live-Region sagt neue Meldungen zuverlässig an.

## Abgrenzung

- Der Willkommensdialog mit Link zum Learn-Artikel ist auf `main`. Er speichert die Auswahl „Nicht mehr anzeigen“ unter `db-ux-theme-builder:intro-dismissed` im `localStorage`.
- Auf `main` fehlen noch: Vibrant-Tokens, Tint Floor, harmonisierte Origins, der Wegfall von Pressed, das Modell mit semantischen Zuordnungen und alles ab [ADR 14](#adr-14-theme-pakete-alter-und-neuer-builder-lassen-sich-importieren).
- Der Branch `feature/neutral-and-vibrant` ist in diesen Branch gemergt.

## Offene Punkte

- Das JSON-Format des Exports hat sich geändert: `config.colors` entfällt, dafür gibt es Familien und Zuordnungen. Observation: Der „DB Custom Color Importer“ (figma-hub, Branch `fix(db-custom-color-importer)--optimizing-naming`, PR #498) liest nur die Gruppe `colors` von `theme.tokens.json`. Das Feld `$extensions` stört ihn nicht. Ob er Pressed-Kopien, eigene semantische Farben und `light-green` so übernimmt wie gewünscht, ist nicht geprüft.
- Löscht man Red, bleibt Primary gültig. Das DB Theme liefert aber weiter seine eigenen `--db-red-*`-Tokens.
- Das Ziel-Mapping der Zustände ([Decision Record](./theme-builder.decision-state-mapping.md)) gilt im Export für eigene Farben und in der Kontrastprüfung. Die eingebauten Farben bekommen es mit `@db-ux/core-foundations` (K1), das gleichzeitig mit diesem PR erscheint. Figma ist offen (F1).
- In Figma gibt es `db-light-green` noch als eigene Farbe. Es soll dort als deprecated markiert werden und auf `db-green` zeigen.
- Der Generator `New-Foundation/color-generator/palette-rule.js` ist die Quelle der Palettenregel. Er liegt nicht in diesem Repository. Abweichungen von ihm stehen im Kopf von `color/palette-rule.ts`.
- Ob das DB Theme `--db-grey-*` ausliefert, ist nicht geprüft. Der Builder erzeugt die Tokens selbst.
- Die Figma-Seite der Entscheidungen steht in [`figma-foundation-adaptive-coloring.md`](./figma-foundation-adaptive-coloring.md).

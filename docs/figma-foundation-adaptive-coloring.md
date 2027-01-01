# Figma Foundation – Adaptive Coloring – Architekturentscheidungen

Dieses Dokument hält fest, wie die Variablen in der Figma-Datei [Foundation – Adaptive Coloring](https://www.figma.com/design/fPJQkHT1iDKiUz1nVgnFa0/Foundation---Adaptive-Coloring) aufgebaut sind und warum. Jede Entscheidung folgt dem Schema eines Architecture Decision Record (ADR): Kontext, Entscheidung, Begründung, verworfene Alternativen, Folgen.

Die Datei ist die Quelle für die Farb-Variablen der Core Components. Die Palettenwerte stammen aus dem Theme Builder (siehe [`theme-builder.md`](./theme-builder.md)).

Zahlen und Stufen stammen vom Stand der letzten Prüfung. Maßgeblich sind immer die Variablen in der Datei.

## Überblick

Figma löst Variablen über Modi auf. Jede Collection beschreibt genau eine Achse. Eine Ebene wählt pro Collection einen Modus, die Werte ergeben sich durch die Kette der Aliase.

```text
🌐 Contrast          Less (AA) · More (AAA+)           öffentliche API: text/default, …
  → 🎨 Vibrant Content   False · True
    → 🎨 Emphasis        Default · Low · High
      → 🎨 Material      Outlined · Filled Level 1–3 · Vibrant · Inverted ·
                         Transparent · Transparent Semi · Origin
        → 🌐 Scheme      Light · Dark
          → 🎨 Color     18 Modi (Familien und Semantiken)
            → palette/0 … palette/14
```

| Collection         | Modi                   | Variablen |
| ------------------ | ---------------------- | --------- |
| 🌐 Contrast        | Less (AA), More (AAA+) | 18        |
| 🎨 Vibrant Content | False, True            | 9         |
| 🎨 Emphasis        | Default, Low, High     | 10        |
| 🎨 Material        | 9 Modi (siehe oben)    | 22        |
| 🌐 Scheme          | Light, Dark            | 47        |
| 🎨 Color           | 18 Modi                | 76        |

Die Datei enthält weitere Collections für Größen, Radien, Typografie, Layout und Device. Sie sind nicht Teil dieses Dokuments.

Die Kette ist nicht für alle Variablen gleich tief:

- **Border** überspringt Emphasis.
- **Background** überspringt Vibrant Content und Emphasis.
- **Disabled** (Text, Visual, Border) überspringt Emphasis.
- Der **AAA-Pfad** überspringt Vibrant Content. Text und Visual gehen über `*/max-contrast-aaa` in Emphasis, Border direkt zu `border/max-contrast` in Material.

## Entscheidungen

### ADR 1: Eine Collection pro Achse, öffentlich ist nur Contrast

**Status:** angenommen

**Kontext:** Ein Farbwert hängt von vielen unabhängigen Eigenschaften ab: Kontraststufe, farbiger oder neutraler Inhalt, Betonung, Material, Hell oder Dunkel und Farbfamilie.

**Entscheidung:** Jede Eigenschaft ist eine eigene Collection mit eigenen Modi. 🌐 Contrast ist die öffentliche API: Komponenten sollen ausschließlich an ihre Variablen binden. Alles darunter ist interne Auflösung.

**Begründung:**

- Eine Ebene wählt Modi, statt Werte zu kennen. Dark Mode, Material oder Farbe wechseln, ohne dass sich die Bindung ändert.
- Jede Achse lässt sich einzeln prüfen und ändern.

**Folgen:**

- Die Variablen heißen `<art>/<zustand>`, z. B. `text/default`, `text/hovered`, `visual/default`, `border/default`, `border/hovered`, `background/default`, `background/hovered`. Dazu kommen `border/decorative`, `border/disabled`, `border/transparent`, `text/disabled`, `visual/disabled` und `background/disabled`.
- Der Code-Syntax-Name folgt dem Muster `--db-wcag-<art>-<zustand>`.
- Der Name `max-contrast` bleibt als interner Name in Material und Emphasis bestehen. Er beschreibt dort die dunkelste Variante korrekt.

### ADR 2: Vibrant Content ist ein Modus, kein Variablenpaar min/max

**Status:** angenommen

**Kontext:** Es gab pro Art zwei öffentliche Variablen, `max-contrast` (dunkel, neutral) und `min-contrast` (farbig, gerade lesbar). Welche eine Ebene nutzt, entschied der Designer von Hand. Die Farbigkeit ließ sich nicht zentral umschalten.

**Entscheidung:**

- Die Collection 🎨 Vibrant Content hat die Modi `False` und `True` und bündelt `text`, `visual`, `border` und ihre `-hovered`-Varianten.
- Die öffentlichen Variablen heißen `<art>/default`. Ob sie dunkel oder farbig sind, entscheidet der Modus.
- Neutral bleibt auch bei `True` dunkel. Alle anderen Familien werden farbig.
- Vorhandene Bindungen wurden umgestellt: 3.129 Bindungen für Text und Visual, 852 für Border. Bei Border sind die Kindebenen auf `False` gepinnt.

**Begründung:** Die Entscheidung „farbig oder neutral“ ist eine Eigenschaft des Kontexts, nicht jeder einzelnen Ebene. Ein Modus lässt sich auf einem Container setzen und vererbt sich.

**Verworfene Alternative:** zwei Variablen pro Art behalten und nur die Dokumentation verbessern. Das hätte die manuelle Wahl pro Ebene beibehalten.

**Folgen:**

- Die alten `*/min-contrast`-Variablen sind gelöscht (20 Variablen, davon 3 in Contrast, 2 in Emphasis, 3 in Material, sowie ungenutzte in Scheme). Es gibt keine Bindungen mehr darauf in dieser Datei. Bindungen in anderen Dateien sind nicht geprüft.
- Im Code gibt es das Gegenstück noch nicht (siehe [Offene Punkte](#offene-punkte)).

### ADR 3: Hovered-Text, -Visual und -Border haben eigene Ketten

**Status:** angenommen

**Kontext:** Auf einem Hovered-Hintergrund fiel der Default-Text unter 4,5:1. Die Prüfung fand 72 Verstöße, z. B. beim Hover im Input. Gleiches gilt für Visual und Border (3:1).

**Entscheidung:** Es gibt `text/hovered`, `visual/hovered` und `border/hovered` mit eigener Kette bis in die Palette. Sie haben eigene Stufen, die gegen den Hovered-Hintergrund geprüft sind. In der Datei wurden 10 Text-Ebenen umgebunden (`.Button` im Zustand hovered ×2 und die Texte der Felder in `.Input` im Zustand hovered). Visual- und Border-Ebenen mussten nicht umgebunden werden. Pressed-Varianten und der Hover von Link wurden nicht angefasst.

**Begründung:** Die Bedingung gilt für jede Farbe und jedes Material. Ein eigener Token macht sie prüfbar.

**Verworfene Alternativen:**

- Den Default global dunkler machen: Das nimmt allen Farben Farbigkeit, obwohl nur der Hover betroffen ist.
- Die Hover-Regel auf unter 1,5:1 lockern: Der Hover wäre kaum sichtbar.
- Nur dokumentieren: Der Verstoß bliebe.

**Folgen:** Nach dem Veröffentlichen der Bibliothek müssen die Hovered-Bindungen in den Core Components auf die neuen Tokens umgestellt werden (siehe [Offene Punkte](#offene-punkte)).

### ADR 4: Emphasis Low nutzt die dunkle Palettenkante mit 75 % Deckkraft

**Status:** angenommen

**Kontext:** Bei Low verlor sich die Farbigkeit der Vibrant-Content-Werte. Ein Ansatz mit farbigem Low bestand die Prüfung auf AA nicht.

**Entscheidung:**

- Low nimmt die äußerste Palettenstufe (Basic Light `palette/0`, Basic Dark `palette/14`, Inverted Light `palette/14`, Inverted Dark `palette/0`) und die vorhandene Deckkraft `low-emphasis` mit 75 %.
- Das gilt für jede Farbe, mit und ohne Vibrant Content.
- Unter 🌐 Contrast = `More (AAA+)` gilt Low = max, ohne Deckkraft. Dafür gibt es `text/max-contrast-aaa` und `visual/max-contrast-aaa` in Emphasis.
- Technisch: `emphasis-low/base` in Material, `on-background/<basic|inverted>/emphasis-low` in Scheme, `emphasis-low/<basic|inverted>/<light|dark>` in Color.

**Begründung:** Low soll dezent sein, nicht farbig. Eine dunkle Basis mit Deckkraft ist bei jeder Farbe gleich und besteht AA. Bei AAA+ verlangt der Standard 7:1, das erreicht nur der volle Kontrast.

**Verworfene Alternativen:**

- Farbiges Low: bestand AA nicht.
- Low = Default plus Neutral: wurde nicht gewählt.

**Folgen:** Beim Material `Origin` ist die Deckkraft von Low 1,0. Das war schon vorher so und wurde nicht geändert.

### ADR 5: Disabled folgt Vibrant Content

**Status:** angenommen

**Kontext:** Beim Einbau von Vibrant Content (ADR 2) wurde nur das frühere Paar `min-contrast` und `max-contrast` umgestellt, später auch Hovered (ADR 3). Disabled lief weiter direkt über Material und war immer neutral. Ein farbiger Text oder Link verlor beim Deaktivieren seinen ganzen Farbton. Das war keine bewusste Entscheidung.

**Entscheidung:**

- `text/disabled`, `visual/disabled` und `border/disabled` laufen unter `Less (AA)` über 🎨 Vibrant Content (`text-disabled`, `visual-disabled`, `border-disabled`).
- `False` zeigt auf das bisherige `<art>/disabled` in Material: neutrale Farbe mit Deckkraft.
- `True` zeigt auf `<art>/vibrant-content-disabled` in Material: die Farbe der Vibrant-Content-Stufe des Materials mit derselben Deckkraft wie bisher. Das sind `opacity/disabled/content` (32 %) für Text und Visual und `opacity/disabled/container` (16 %) für Border. Bei Transparent und Transparent Semi bleibt Border bei 0 %.
- Unter `More (AAA+)` bleibt Disabled neutral, wie Enabled und Hovered, die dort ebenfalls Vibrant Content überspringen.
- Emphasis wird übersprungen. Disabled ist bereits der zurückgenommenste Zustand.
- Beim Material Origin bleibt Disabled neutral, weil Vibrant Content dort auf `max-contrast` zeigt.

**Begründung:**

- Text, Visual und Border haben jetzt in allen Zuständen dieselbe Kette. Ob ein Element farbig ist, entscheidet nur noch der Modus.
- Ein farbiges Element behält beim Deaktivieren seinen Farbton. Der Übergang von Enabled zu Disabled ist weniger hart.
- WCAG nimmt inaktive Komponenten von den Kontrastanforderungen aus (1.4.3, 1.4.11). Es braucht deshalb keine eigenen Stufen und keine Kontrastprüfung. Die vorhandenen Stufen von Vibrant Content reichen.

**Verworfene Alternative:** Disabled neutral lassen, mit derselben Begründung wie bei Emphasis Low (dezent, eindeutig „nicht verfügbar“). Dagegen spricht, dass ein farbiges Element dann im deaktivierten Zustand die Farbe wechselt.

**Folgen:**

- Neue Variablen: 3 in 🎨 Vibrant Content, 3 in 🎨 Material. Beide sind intern (nicht veröffentlicht, ohne Scope).
- Geprüft wurden 3.888 Kombinationen (Text, Visual und Border, AA und AAA+, beide Modi von Vibrant Content, 9 Materialien, Light und Dark, 18 Farbmodi). Bei `False` und unter AAA+ sind alle 2.916 Werte unverändert. Bei `True` entsprechen alle 972 Werte der Farbe der Vibrant-Content-Stufe mit der bisherigen Deckkraft. Davon sind 768 farbig. Die übrigen 204 sind Neutral, Grey oder das Material Origin und bleiben neutral.
- Beispiel Filled Level 1, Blue, Light: Text `rgb(24, 85, 207)` mit 32 %, Border `rgb(50, 109, 248)` mit 16 %.

### ADR 6: Vibrant Content hat Stufen pro Material und pro Farbe

**Status:** angenommen

**Kontext:** Eine gemeinsame Palettenstufe für alle Farben und Materialien war an manchen Stellen zu dunkel und an anderen zu knapp. Die Stufen sind kontrastgleich, aber nicht farbigkeitsgleich: Gelb ist auf Stufe 9 farbiger als auf Stufe 7.

**Entscheidung:**

- Filled Level 1, 2 und 3 teilen sich dieselben Stufen. Sie wurden auf Basis von Filled Level 3 bestimmt und für Level 1 und 2 übernommen, damit alle Filled-Flächen dieselbe Farbe haben.
- Vibrant hat eigene Stufen pro Farbe.
- Auswahlregel: unter allen Stufen, die den Mindestkontrast erreichen, gilt die mit der höchsten Chroma.
- Mindestkontrast: Text 4,5:1 mit 2 % Reserve (Faktor 1,02), Visual und Border 3:1 ohne Reserve. Hovered-Stufen werden gegen den Hovered-Hintergrund geprüft.
- Inverted, Outlined, Transparent, Transparent Semi und Origin nutzen die gemeinsamen Basic-Stufen.

Die Stufen stehen in `vibrant-content/<material>/<light|dark>/<art>` (Color) und werden in Scheme über `on-background/<material>/vibrant-content/<art>` bereitgestellt. Die Werte beim Stand der Prüfung:

**Filled Level 1–3** (alle Farben außer Neutral)

| Art            | Light                          | Dark                                                                |
| -------------- | ------------------------------ | ------------------------------------------------------------------- |
| Text           | `palette/6`                    | `palette/8`, bei Yellow, Orange, Cyan, Turquoise, Green `palette/9` |
| Text hovered   | `palette/4`                    | `palette/10`                                                        |
| Visual, Border | `palette/7`, Lilac `palette/6` | `palette/7`, bei den fünf Farben oben `palette/9`                   |
| Visual hovered | `palette/5`                    | `palette/9`                                                         |

**Vibrant** (gleich in Light und Dark)

| Farbe                                             | Text | Text hovered | Visual | Visual hovered |
| ------------------------------------------------- | ---- | ------------ | ------ | -------------- |
| Yellow, Turquoise, Green                          | 5    | 4            | 7      | 5              |
| Orange                                            | 4    | 5            | 5      | 7              |
| Cyan                                              | 4    | 5            | 5      | 6              |
| Primary, Red, Burgundy, Pink, Violet, Blue, Lilac | 3    | 5            | 5      | 6              |

Neutral zeigt bei Vibrant auf `on-vibrant/default`. Bei Filled nutzt es `palette/1` (Light) und `palette/12` (Dark).

**Begründung:** Die Auswahl nach höchster Chroma schiebt jede Farbe dorthin, wo sie wirklich farbig ist. Die Reserve von 2 % bei Text fängt Rundungsunterschiede ab. Bei Visual und Border ergibt der Wegfall der Reserve farbigere Werte, und die 3:1 sind hart erfüllt.

**Verworfene Alternativen:**

- Eine gemeinsame Stufe für alle Farben: Sie liegt bei manchen Farben unter ihrer höchsten Chroma. Beispiele: Red (Light) hat auf Stufe 8 die Chroma 0,208 statt 0,244 auf Stufe 7. Yellow (Dark) hat auf Stufe 7 die Chroma 0,119 statt 0,155 auf Stufe 9.
- Reserve auch bei Visual und Border: ergab bei Vibrant für Yellow, Turquoise und Green eine Stufe dunklere Werte.
- Feinere Zwischenstufen in der Palette: nicht umgesetzt, weil das auch den Code betrifft (siehe [Offene Punkte](#offene-punkte)).

**Folgen:**

- Geprüfte Minimalwerte (AA): Text 4,646 (Default) und 4,625 (Hovered), Visual und Border 3,036 (Default) und 3,074 (Hovered). Bei AAA+ liegt das Minimum bei 7,44.
- Gelb hat bei Text auf Filled Level 1 (Light) eine Lücke in der Leiter: Stufe 6 hat 6,19:1, Stufe 7 nur 4,29:1. Stufe 6 ist damit die schwächste gültige Stufe.

### ADR 7: Semantische Farben sind zusätzliche Modi in 🎨 Color

**Status:** angenommen

**Kontext:** Der Theme Builder kennt sechs semantische Farben, die auf eine Familie zeigen (siehe `theme-builder.md`, ADR 8). In Figma gab es dafür keine Logik. „Brand“ war eine Kopie von „Red“, „Neutral“ war die Familie Grey. Wer eine Ebene auf `Red` setzte, konnte nicht ausdrücken: „immer die Farbe von Successful“.

**Entscheidung:** 🎨 Color hat 18 Modi: die 12 Familien (Grey, Yellow, Orange, Red, Burgundy, Pink, Violet, Blue, Cyan, Turquoise, Green, Lilac) und die 6 Semantiken.

| Modus         | Werte entsprechen |
| ------------- | ----------------- |
| Primary       | Red               |
| Neutral       | Grey              |
| Informational | Blue              |
| Successful    | Green             |
| Warning       | Orange            |
| Critical      | Red               |

„Neutral“ (die Familie) heißt jetzt „Grey“, „Brand“ heißt „Primary“. Die Semantik-Modi sind Kopien aller 76 Variablen ihrer Zielfamilie. Der Vergleich ergab 0 Abweichungen.

**Begründung:** Ein Alias aus einem anderen Modus löst im Modus auf, den die Ebene gerade für Color hat. Er kann nicht „immer Green“ ausdrücken. Ein eigener Modus löst das ohne Umbau der Collection und passt zum Sync der Paletten.

**Verworfene Alternative:** Eine Collection mit allen Familien-Paletten und Aliase aus 🎨 Color darauf. Eine Änderung würde überall wirken. Der Umbau wäre groß, weil alle Werte (Palette, Origin, Hovered, Vibrant) umziehen müssten. Der Weg bleibt möglich, die Modi lassen sich später darauf heben.

**Folgen:**

- Die Werte der Semantik-Modi sind Kopien. Ändert jemand im Theme Builder die Zuordnung, z. B. Primary = Blue, müssen die Werte neu geschrieben werden.
- Bei 18 Modi trat kein Fehler durch ein Limit auf. Die Obergrenze des Figma-Plans ist nicht nachgeschlagen.
- Bestehende Ebenen, die explizit auf „Neutral“ oder „Brand“ standen, behalten ihren Modus. Es ändert sich nur der Name. Im Dropdown steht jetzt z. B. „Auto (Grey)“.
- Komponenten wie Badge, Infotext oder Notification nutzen die Semantik-Modi noch nicht.

### ADR 8: Palettenwerte werden aus dem Theme Builder in die Datei geschrieben

**Status:** angenommen

**Kontext:** Palette, Origin und Vibrant einer Familie müssen in Figma und im Code gleich sein, sonst weichen Entwurf und Umsetzung ab.

**Entscheidung:**

- 🎨 Color enthält pro Familie `palette/0` bis `palette/14`, die Origin-Werte (hell und dunkel), On-Origin sowie die Vibrant-Werte (Default und Hovered).
- Die Werte werden vom Theme Builder übernommen. Beim letzten Abgleich waren alle 13 damaligen Farbmodi identisch zu den Berechnungen des Builders (Stand mit `VIBRANT_MAX_L = 85`).
- Der Abgleich ist ein manuelles Skript über die Plugin-API, kein automatischer Sync.

**Begründung:** Der Builder ist die ausführbare Fassung der Palettenregel. Eine Quelle für die Werte vermeidet Abweichungen.

**Folgen:** Ändert sich die Palettenregel, eine Origin-Farbe oder eine Zuordnung, muss der Abgleich erneut laufen. Das Skript liegt nicht im Repository.

### ADR 9: Kontrast wird über erzwungene Modi und die aufgelösten Werte geprüft

**Status:** angenommen

**Kontext:** Bei 9 Materialien, 2 Schemes, 2 Kontraststufen, 2 Vibrant-Content-Modi, 3 Emphasis-Modi und 13 und mehr Farben lässt sich der Kontrast nicht von Hand prüfen.

**Entscheidung:** Ein temporärer Frame bekommt pro Kombination die Modi aller Collections explizit gesetzt. Die Werte werden mit `resolveForConsumer` aufgelöst und gegeneinander gemessen (WCAG-Kontrast). Der Frame wird danach entfernt. Schwellen: Text 4,5:1 (AAA 7:1), Visual und Border 3:1, Hovered gegen den Hovered-Hintergrund.

**Begründung:** Geprüft wird, was eine Ebene am Ende tatsächlich bekommt, nicht der Wert einer einzelnen Variable.

**Folgen:**

- Beim Stand der letzten Prüfung waren es 1.248 Kombinationen für Filled Level 1–3 und Vibrant (je Light und Dark, 13 Farbmodi, AA und AAA+, Default und Hovered) ohne Verstoß. Eine frühere, breitere Prüfung umfasste 8.944 Kombinationen, ebenfalls ohne Verstoß.
- Mit den 5 neuen Semantik-Modi wurde die Prüfung nicht wiederholt. Ihre Werte sind Kopien geprüfter Familien.
- Nach der letzten Stufenänderung wurden nur Filled und Vibrant mit Emphasis Default und Vibrant Content `True` geprüft.

## Beispiele

In der Datei Core Components (Branch „Feat: Adaptive Coloring“, Seite „Demo“) zeigen drei Beispiele die Materialien in Anwendung:

- Adaptive Example – Verbindung wählen
- Adaptive Example – Angebote
- Adaptive Example – Agent-Chat (Dark Mode)

## Offene Punkte

- **Core Components:** Hovered-Text, -Visual und -Border müssen nach dem Veröffentlichen der Bibliothek auf `text/hovered`, `visual/hovered` und `border/hovered` umgebunden werden.
- **Andere Dateien:** Bindungen auf die gelöschten `*/min-contrast`-Variablen sind dort nicht geprüft.
- **Code:** Das Gegenstück zum Modus Vibrant Content fehlt (Attribut `data-vibrant-content`, CSS-Eigenschaften in `@db-ux/core-foundations`). Ebenso fehlen die Stufen pro Material und die Hover-Tokens für Text, Visual und Border. Der Theme Builder hat eigene `on-bg-…-hovered`-Tokens.
- **Palette:** Für Gelb auf Filled Level 1 fehlt eine Stufe zwischen 6,19:1 und 4,29:1. Eine Zwischenstufe in der Palette betrifft auch den Code.
- **Komponenten:** Badge, Infotext, Notification und weitere sollten die Semantik-Modi nutzen, statt einer festen Familie.
- **Origin-Material:** Rot und Primary erreichen bei AAA+ für Text nur 4,59:1 statt 7:1. Das war schon vorher so.

---
hidePage: true
category: 'Core'
version: 'v6.7.0'
date: '2026-12-10'
---

### Design & Entwicklung

#### Hinzugefügt

- Accordion Item Header: Die neue Subkomponente bildet den Header eines Accordion Items ab und bietet einen Children Slot für den Text, Icons sowie einen Start und End Slot.
- Accordion: Mit der neuen Property „Chevron Position“ steht der Chevron am Anfang oder am Ende der Accordion Items.

#### Deprecated

- Accordion Item: Die bisherige Umsetzung des Headers ist deprecated und wird in einem der nächsten Major-Releases entfernt.
  - Design: Bestehende Instanzen kannst du weiter verwenden. Stelle auf die neuen Accordion Items um, wenn zukünftige Updates für dich relevant sind.
  - Entwicklung: Verwende statt `headline` und `headlinePlain` den neuen Slot `header`.

### Entwicklung

#### Hinzugefügt

- MCP Server: Das neue Tool `plan_migration` liest die `package.json`, fragt nach allem, was es nicht erkennen kann (Anwendungstyp, Framework, Basis des Interfaces, DB Theme, laufende App), und liefert den passenden Workflow für das Projekt. [see commit 5a03dbc](https://github.com/db-ux-design-system/core-web/commit/5a03dbc278bdad6ba300d369882a3af01c3af7b3)
- MCP Server: Die neuen Migration Guides `review-migration` und `custom-component-migration` stehen zur Verfügung.

#### Geändert

- MCP Server: `scan_generation_2_migration` erkennt die tatsächlichen Generation-2-Pakete (`@db-ui/core`, `@db-ui/base`, `@db-ui/elements` und die `*-elements`-Wrapper), ihre React- und Vue-Wrapper (z. B. `<DbButton>`) sowie Icon-Namen mit Bindestrich.
  - `@db-ui/*-components` und `@db-ui/foundations` werden als Generation-3-Vorabversionen gemeldet.
  - Generation-3-Markup mit `<db-*>` wird nicht mehr als Generation 2 gemeldet.
- MCP Server: `scan_generation_2_migration` meldet zusätzlich selbstgebaute Controls sowie fest codierte Farben, Größen und Schatten und ignoriert Kommentare und Asset-Dateien.
- MCP Server: Die Guides `general-migration` und `component-migration` decken jetzt das Setup des DB Themes und weitere Generation-2-Komponenten ab.

#### Behoben

- Accordion: `initOpenIndex` als HTML-Attribut (z. B. `init-open-index="[0, 2]"` bei Web Components) wurde Zeichen für Zeichen verglichen und öffnete falsche Items. Jetzt akzeptiert die Property wie `items` ein Array oder einen JSON-String, ihr Typ ist daher `number[] | string`. [see commit 3d78452](https://github.com/db-ux-design-system/core-web/commit/3d784527190905b86da2436c7c875090827912f3)

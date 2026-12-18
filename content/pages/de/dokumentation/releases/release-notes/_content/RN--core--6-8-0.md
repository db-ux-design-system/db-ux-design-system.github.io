---
hidePage: true
category: 'Core'
version: 'v6.8.0'
date: 'tbd'
---

### Design

#### Geändert

- Drawer Header: Die Subkomponente verwendet jetzt eine untere Border statt eines verschachtelten Dividers.
  - Overrides auf dem bisherigen Layer „Divider (Beta)“ im Drawer Header greifen nicht mehr.
- Komponenten: Die Komponenten verwenden jetzt die zuletzt veröffentlichten Subkomponenten.
  - Breadcrumb, Notification, Dialog, Control Panel, Shell: Floating Item mit der Property „Gap“
  - Tag, Pagination, Tabs, Notification, Dialog: Icon Button Ghost mit fester Größe
  - Custom Select, Header (Deprecated): Divider mit einer Höhe von 1 px
  - Tabs: Tab Panel und Tab List füllen den verfügbaren Platz
  - Drawer: Resizer mit Spacing-Token
  - Checkbox: Infotext
- Input, Select, Switch, Textarea: Die Komponenten wurden ohne sichtbare Änderungen neu veröffentlicht.
- Core Foundation: Die transparenten Farben in der Collection Mode (`transparent-full`, `transparent-semi`) verweisen jetzt auf die Palettenstufe 6 (Light Mode) bzw. 9 (Dark Mode) mit einem Opacity-Wert.

#### Deprecated

- Core Foundation: Die Variablen `colors/db-*/transparent-*` in der Collection Theme werden nicht mehr verwendet und sind als `❌ transparent-* (deprecated)` gekennzeichnet. Sie werden im nächsten Major-Release entfernt.

#### Behoben

- Dialog Header, Dialog Footer, Control Panel Navigation, Shell Sub Navigation: Die Subkomponenten füllen jetzt die Breite ihres Containers.

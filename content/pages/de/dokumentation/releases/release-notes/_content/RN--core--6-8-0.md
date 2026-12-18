---
hidePage: true
category: 'Core'
version: 'v6.8.0'
date: '2027-01-01'
---

### Design & Entwicklung

#### Hinzugefügt

- Grey: Grey steht als neue Farbe zur Verfügung.
  - Design: Die Core Foundation hat den neuen Farbmodus „Grey“.

#### Geändert

- Farben: Die Farbpaletten und das Mapping der Farb-Tokens auf die Palettenstufen wurden optimiert. Im Fokus stehen harmonischere Farben und optimierte Vibrant-Farben.
  - Alle Paletten sowie die Origin- und On-Origin-Farben verwenden die Werte des Theme Builders.
  - Neutral: Die Farbe verwendet jetzt die Grey-Palette. Der Origin ist jetzt `#090f1b`.
  - Informational: Die Farbe verwendet jetzt die Blue-Palette statt Cyan.
  - Successful: Die Farbe verwendet jetzt die Green-Palette statt Light Green.
  - Warning: Die Farbe verwendet jetzt die Yellow-Palette statt Orange.
  - Pressed ist kein eigener Zustand mehr und verwendet den Wert von Hovered nah am Default. Das gilt auch für den Origin.
  - `transparent-full`: 0 % als Default, 16 % (Light Mode) bzw. 18 % (Dark Mode) für Hovered und Pressed
  - `transparent-semi`: 8 % (Light Mode) bzw. 16 % (Dark Mode) als Default, 16 % (Light Mode) bzw. 24 % (Dark Mode) für Hovered und Pressed
  - `on-bg-basic-emphasis-50`: Das Token verwendet Stufe 9 (Light Mode) bzw. 5 (Dark Mode).

#### Deprecated

- Light Green: Die Farbe ist deprecated und verwendet dieselben Werte wie Green. Sie wird in einem der nächsten Major-Releases entfernt.

### Design

#### Geändert

- Core Foundation: Die transparenten Farben in der Collection Mode (`transparent-full`, `transparent-semi`) verweisen jetzt auf die Palettenstufe 6 (Light Mode) bzw. 9 (Dark Mode) mit einem Opacity-Wert statt auf die Variablen `colors/db-*/transparent-*`.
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

#### Deprecated

- Core Foundation: Die Variablen `colors/db-*/transparent-*` in der Collection Theme werden nicht mehr verwendet und sind als `❌ transparent-* (deprecated)` gekennzeichnet. Sie werden in einem der nächsten Major-Releases entfernt.

#### Behoben

- Core Foundation: Der Origin von Burgundy verwendete im Dark Mode den Wert von Hovered. Jetzt verwendet er den Default-Wert.
- Dialog Header, Dialog Footer, Control Panel Navigation, Shell Sub Navigation: Die Subkomponenten füllen jetzt die Breite ihres Containers.

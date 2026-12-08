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
  - Design: Verwende stattdessen die neuen Accordion Items.
  - Entwicklung: Verwende statt `headline` und `headlinePlain` den neuen Slot `header`.

### Entwicklung

#### Behoben

- Accordion: `initOpenIndex` als HTML-Attribut öffnet jetzt die richtigen Items.

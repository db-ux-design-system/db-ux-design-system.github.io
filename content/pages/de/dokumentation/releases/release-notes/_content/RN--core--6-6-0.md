---
hidePage: true
category: 'Core'
version: 'v6.6.0'
date: '2026-12-03'
---

### Design

_version bump_

### Entwicklung

#### Geändert

- Popover, Tooltip, Custom Select, Control Panel Navigation Item Group: Schwebende Elemente werden jetzt mit CSS Anchor Positioning positioniert und über die Popover API im Top Layer angezeigt, sodass `overflow` übergeordneter Elemente sie nicht mehr abschneidet. Die Verlagerung der Positionierung vom Skript in den Browser macht sie resilienter: Natives Anchoring folgt Scrollen, Größenänderung und Umklappen, ohne auf Messungen und Timing in JavaScript angewiesen zu sein. Die JavaScript-Positionierung bleibt als Fallback für Browser ohne Unterstützung erhalten. Geschlossene Popover und Tooltips sind jetzt `display: none`; eigene Regeln, die nur `visibility` setzen, blenden sie daher nicht mehr ein. Weitere Optimierungen dieser Art sind bereits in Planung – wir freuen uns darauf, noch mehr Funktionalität in natives CSS zu überführen. [siehe Commit c4e536b](https://github.com/db-ux-design-system/core-web/commit/c4e536b41cc0afad25e64ae2682231534b030bdc)

#### Behoben

- Accordion Item: Der Öffnungszustand bleibt jetzt synchron mit dem nativen `details`-Element, sodass `behavior="single"` und `initOpenIndex` keinen zweiten Klick mehr brauchen. `onToggle` wird auch aufgerufen, wenn der Browser den Zustand ändert, ein kontrolliertes Item muss ihm daher folgen. [siehe Commit 5509b72](https://github.com/db-ux-design-system/core-web/commit/5509b7282aadca817b2af91423b1d3c082e723fc)
- Custom Button: Das Icon passt jetzt zur `size` des Buttons und zur Farbe der `variant` brand. [siehe Commit e690c0c](https://github.com/db-ux-design-system/core-web/commit/e690c0c1eafa79786deb8076ac00f7b46b97ae1a)

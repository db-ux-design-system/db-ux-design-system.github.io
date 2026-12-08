---
hidePage: true
category: 'Core'
version: 'v6.7.0'
date: '2026-12-10'
---

### Design & Development

#### Added

- Accordion Item Header: The new sub-component holds the header of an Accordion Item and offers a Children Slot for the text, icons as well as a Start and End Slot.
- Accordion: With the new "Chevron Position" property, the chevron sits at the start or the end of the Accordion Items.

#### Deprecated

- Accordion Item: The previous header implementation is deprecated and will be removed in one of the next major releases.
  - Design: Use the new Accordion Items instead.
  - Development: Use the new `header` slot instead of `headline` and `headlinePlain`.

### Development

#### Fixed

- Accordion: `initOpenIndex` set as an HTML attribute now opens the correct items.

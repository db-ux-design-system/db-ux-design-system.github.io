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
  - Design: You can keep using existing instances. Switch to the new Accordion Items if future updates are relevant to you.
  - Development: Use the new `header` slot instead of `headline` and `headlinePlain`.

### Development

#### Added

- MCP server: The new tool `plan_migration` reads the `package.json`, asks for what it cannot detect (application type, framework, what the interface is built with, DB Theme, running app) and returns the workflow that fits the project. [see commit 5a03dbc](https://github.com/db-ux-design-system/core-web/commit/5a03dbc278bdad6ba300d369882a3af01c3af7b3)
- MCP server: The new migration guides `review-migration` and `custom-component-migration` are available.

#### Changed

- MCP server: `scan_generation_2_migration` detects the actual Generation 2 packages (`@db-ui/core`, `@db-ui/base`, `@db-ui/elements` and the `*-elements` wrappers), their React and Vue wrappers (e.g. `<DbButton>`) and hyphenated icon names.
  - `@db-ui/*-components` and `@db-ui/foundations` are reported as Generation 3 pre-releases.
  - Generation 3 `<db-*>` markup is no longer reported as Generation 2.
- MCP server: `scan_generation_2_migration` also reports self-built controls as well as hard-coded colors, sizes and shadows, and ignores comments and asset files.
- MCP server: The guides `general-migration` and `component-migration` now cover the DB Theme setup and more Generation 2 components.

#### Fixed

- Accordion: `initOpenIndex` set as an HTML attribute (e.g. `init-open-index="[0, 2]"` on Web Components) was compared character by character and opened wrong items. It now accepts an array or a JSON string, like `items`, so its type is `number[] | string`. [see commit 3d78452](https://github.com/db-ux-design-system/core-web/commit/3d784527190905b86da2436c7c875090827912f3)

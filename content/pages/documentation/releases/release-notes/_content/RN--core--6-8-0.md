---
hidePage: true
category: 'Core'
version: 'v6.8.0'
date: 'tbd'
---

### Design

#### Changed

- Drawer Header: The sub-component now uses a bottom border instead of a nested Divider.
  - Overrides on the former "Divider (Beta)" layer in the Drawer Header no longer apply.
- Components: The components now use the latest published sub-components.
  - Breadcrumb, Notification, Dialog, Control Panel, Shell: Floating Item with the "Gap" property
  - Tag, Pagination, Tabs, Notification, Dialog: Icon Button Ghost with a fixed size
  - Custom Select, Header (Deprecated): Divider with a height of 1 px
  - Tabs: Tab Panel and Tab List fill the available space
  - Drawer: Resizer with a spacing token
  - Checkbox: Infotext
- Input, Select, Switch, Textarea: The components have been republished without visible changes.
- Core Foundation: The transparent colors in the Mode collection (`transparent-full`, `transparent-semi`) now reference palette step 6 (Light Mode) or 9 (Dark Mode) with an opacity value.

#### Deprecated

- Core Foundation: The variables `colors/db-*/transparent-*` in the Theme collection are no longer used and are marked as `❌ transparent-* (deprecated)`. They will be removed in the next major release.

#### Fixed

- Dialog Header, Dialog Footer, Control Panel Navigation, Shell Sub Navigation: The sub-components now fill the width of their container.

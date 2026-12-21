---
hidePage: true
category: 'Core'
version: 'v6.8.0'
date: '2027-01-01'
---

### Design & Development

#### Added

- Grey: Grey is available as a new color.
  - Design: The Core Foundation has the new color mode "Grey".

#### Changed

- Colors: The color palettes and the mapping of the color tokens to the palette steps have been optimized. The focus is on more harmonious colors and optimized vibrant colors.
  - All palettes as well as the origin and on-origin colors use the values of the Theme Builder.
  - Neutral: The color now uses the Grey palette. The origin is now `#090f1b`.
  - Informational: The color now uses the Blue palette instead of Cyan.
  - Successful: The color now uses the Green palette instead of Light Green.
  - Warning: The color now uses the Yellow palette instead of Orange.
  - Pressed is no longer a separate state and uses the value of hovered, close to the default. This also applies to the origin.
  - `transparent-full`: 0 % by default, 16 % (Light Mode) or 18 % (Dark Mode) for hovered and pressed
  - `transparent-semi`: 8 % (Light Mode) or 16 % (Dark Mode) by default, 16 % (Light Mode) or 24 % (Dark Mode) for hovered and pressed
  - `on-bg-basic-emphasis-50`: The token uses step 9 (Light Mode) and 5 (Dark Mode).

#### Deprecated

- Light Green: The color is deprecated and uses the same values as Green. It will be removed in one of the next major releases.

### Design

#### Changed

- Core Foundation: The transparent colors in the Mode collection (`transparent-full`, `transparent-semi`) now reference palette step 6 (Light Mode) or 9 (Dark Mode) with an opacity value instead of the variables `colors/db-*/transparent-*`.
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

#### Deprecated

- Core Foundation: The variables `colors/db-*/transparent-*` in the Theme collection are no longer used and are marked as `❌ transparent-* (deprecated)`. They will be removed in one of the next major releases.

#### Fixed

- Core Foundation: The origin of Burgundy used the hovered value in Dark Mode. It now uses the default value.
- Dialog Header, Dialog Footer, Control Panel Navigation, Shell Sub Navigation: The sub-components now fill the width of their container.

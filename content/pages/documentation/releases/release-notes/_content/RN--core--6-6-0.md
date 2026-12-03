---
hidePage: true
category: 'Core'
version: 'v6.6.0'
date: '2026-12-03'
---

### Design

_version bump_

### Development

#### Changed

- Popover, Tooltip, Custom Select, Control Panel Navigation Item Group: Floating elements are now positioned with CSS Anchor Positioning and shown in the top layer via the Popover API, so `overflow` of ancestors no longer clips them. Handing positioning from script to the browser makes them more resilient: native anchoring follows scrolling, resizing and flipping without relying on JavaScript measurements and timing. The JavaScript positioning remains as a fallback for browsers without support. Closed Popovers and Tooltips are now `display: none`, so custom rules that only set `visibility` no longer show them. More optimizations like this are already planned – we are looking forward to moving even more functionality to native CSS. [see commit c4e536b](https://github.com/db-ux-design-system/core-web/commit/c4e536b41cc0afad25e64ae2682231534b030bdc)

#### Fixed

- Accordion Item: The open state now stays in sync with the native `details` element, so `behavior="single"` and `initOpenIndex` no longer need a second click. `onToggle` is also called when the browser changes the state, so a controlled item has to follow it. [see commit 5509b72](https://github.com/db-ux-design-system/core-web/commit/5509b7282aadca817b2af91423b1d3c082e723fc)
- Custom Button: The icon now matches the button `size` and the color of the brand `variant`. [see commit e690c0c](https://github.com/db-ux-design-system/core-web/commit/e690c0c1eafa79786deb8076ac00f7b46b97ae1a)

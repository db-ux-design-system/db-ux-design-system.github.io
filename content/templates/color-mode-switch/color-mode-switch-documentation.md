# color-mode-switch
Icon-only toggle in the Control Panel that switches Light Mode and Dark Mode via `data-mode` on the root element.

- `color-mode-switch.tsx` React entry file and reference. Rendered in `/template-preview/color-mode-switch`; the HTML file of the code block is generated from it
- `color-mode-switch.angular.ts` Angular standalone component, a hand-written mirror of the React file, shown as `color-mode-switch.component.ts`
- `color-mode-switch.vue` Vue single file component, a hand-written mirror of the React file
- `color-mode-switch.meta.ts` kind `component`, Figma slot `165-421`

Shown on the Control Panel Actions page: [EN](../../pages/documentation/templates/control-panel-actions.mdx), [DE](../../pages/de/dokumentation/templates/control-panel-actions.mdx).

## Contracts

- The start value comes from `data-mode` on the page or, without it, from the operating system. Keep this logic identical in all frameworks
- The start value is read only in the browser, after the first render: React `useEffect`, Angular `afterNextRender`, Vue `onMounted`. Reading `document` or `window` earlier breaks server-side rendering

<!-- resource-bound:index:start -->
## Navigation

- Parent directory [templates/](../templates-documentation.md)
<!-- resource-bound:index:end -->

# view-switch
Two icon-only toggle buttons in a group; exactly one view is selected.

- `view-switch.tsx` React entry file and reference. Rendered in `/template-preview/view-switch`; the HTML file of the code block is generated from it
- `view-switch.angular.ts` Angular standalone component, a hand-written mirror of the React file, shown as `view-switch.component.ts`
- `view-switch.vue` Vue single file component, a hand-written mirror of the React file
- `view-switch.meta.ts` kind `component`, Figma slot `165-2103`

Shown on the Control Panel Actions page: [EN](../../pages/documentation/templates/control-panel-actions.mdx), [DE](../../pages/de/dokumentation/templates/control-panel-actions.mdx). It is also the preview of that page on the Templates overview (`previewTemplate`).

## Contracts

- Toggles use Buttons with `aria-pressed`, because Core Components 6.5 has no Toggle or Segmented Button

<!-- resource-bound:index:start -->
## Navigation

- Parent directory [templates/](../templates-documentation.md)
<!-- resource-bound:index:end -->

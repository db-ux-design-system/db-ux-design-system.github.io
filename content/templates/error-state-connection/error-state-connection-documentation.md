# error-state-connection
Error state for a lost server connection with an action to load again.

- `error-state-connection.tsx` React entry file and reference. Rendered in `/template-preview/error-state-connection`; the HTML file of the code block is generated from it
- `error-state-connection.angular.ts` Angular standalone component, a hand-written mirror of the React file, shown as `error-state-connection.component.ts`
- `error-state-connection.vue` Vue single file component, a hand-written mirror of the React file
- `error-state-connection.css` layout styles for all frameworks: 48 px state icon (`weight` only selects the stroke, the size comes from `--db-icon-font-size`), the line length limit `--db-container-sm` and the centered heading workaround
- `error-state-connection.meta.ts` kind `component`, Figma slot `165-592`

Shown on the Error State page: [EN](../../pages/documentation/templates/error-state.mdx), [DE](../../pages/de/dokumentation/templates/error-state.mdx).

## Contracts

- `role="alert"` sits on the Text Group, not on the Stack: screen readers announce only heading and text, not the button label; keep it in all frameworks

<!-- resource-bound:index:start -->
## Navigation

- Parent directory [templates/](../templates-documentation.md)
<!-- resource-bound:index:end -->

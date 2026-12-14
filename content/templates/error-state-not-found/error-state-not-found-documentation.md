# error-state-not-found
Error state for a missing page (404) with a Link to the start page.

- `error-state-not-found.tsx` React entry file and reference. Rendered in `/template-preview/error-state-not-found`; the HTML file of the code block is generated from it
- `error-state-not-found.angular.ts` Angular standalone component, a hand-written mirror of the React file, shown as `error-state-not-found.component.ts`
- `error-state-not-found.vue` Vue single file component, a hand-written mirror of the React file
- `error-state-not-found.css` layout styles for all frameworks: 48 px state icon (`weight` only selects the stroke, the size comes from `--db-icon-font-size`), the line length limit `--db-container-sm` and the centered heading workaround
- `error-state-not-found.meta.ts` kind `component`, Figma slot `165-594`

Shown on the Error State page: [EN](../../pages/documentation/templates/error-state.mdx), [DE](../../pages/de/dokumentation/templates/error-state.mdx). It is also the preview of that page on the Templates overview (`previewTemplate`).

## Contracts

- The action is a Link, not a Button, because it navigates

<!-- resource-bound:index:start -->
## Navigation

- Parent directory [templates/](../templates-documentation.md)
<!-- resource-bound:index:end -->

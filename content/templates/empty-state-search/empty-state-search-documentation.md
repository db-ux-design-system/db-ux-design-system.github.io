# empty-state-search
Empty state for a search without results; announced as a status when it replaces the list.

- `empty-state-search.tsx` React entry file and reference. Rendered in `/template-preview/empty-state-search`; the HTML file of the code block is generated from it
- `empty-state-search.angular.ts` Angular standalone component, a hand-written mirror of the React file, shown as `empty-state-search.component.ts`
- `empty-state-search.vue` Vue single file component, a hand-written mirror of the React file
- `empty-state-search.css` layout styles for all frameworks: 48 px state icon (`weight` only selects the stroke, the size comes from `--db-icon-font-size`), the line length limit `--db-container-sm` and the centered heading workaround
- `empty-state-search.meta.ts` kind `component`, Figma slot `159-174`

Shown on the Empty State page: [EN](../../pages/documentation/templates/empty-state.mdx), [DE](../../pages/de/dokumentation/templates/empty-state.mdx).

## Contracts

- `role="status"` on the Text Group announces the result to screen readers; keep it in all frameworks

<!-- resource-bound:index:start -->
## Navigation

- Parent directory [templates/](../templates-documentation.md)
<!-- resource-bound:index:end -->

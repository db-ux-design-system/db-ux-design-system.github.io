# action-bar-edit
Action bar with two ghost actions and a filled critical Delete behind a divider.

- `action-bar-edit.tsx` React entry file and reference. Rendered in `/template-preview/action-bar-edit`; the HTML file of the code block is generated from it
- `action-bar-edit.angular.ts` Angular standalone component, a hand-written mirror of the React file, shown as `action-bar-edit.component.ts`
- `action-bar-edit.vue` Vue single file component, a hand-written mirror of the React file
- `action-bar-edit.css` layout styles for all frameworks: sizes the vertical Divider to the button height; the buttons sit without gap
- `action-bar-edit.meta.ts` kind `component`, Figma slot `165-165`

Shown on the Action Bar page: [EN](../../pages/documentation/templates/action-bar.mdx), [DE](../../pages/de/dokumentation/templates/action-bar.mdx). It is also the preview of that page on the Templates overview (`previewTemplate`).

## Contracts

- Keyboard: one tab stop for the whole toolbar (roving tabindex, see [Rules for the code](../templates-documentation.md#rules-for-the-code)). `setTabStop` sets it on the first enabled button after the first render and moves it to every focused button; arrow keys, Home and End move the focus

<!-- resource-bound:index:start -->
## Navigation

- Parent directory [templates/](../templates-documentation.md)
<!-- resource-bound:index:end -->

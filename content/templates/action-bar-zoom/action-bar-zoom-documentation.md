# action-bar-zoom
Action bar for zooming in 25 % steps from 50 % to 200 %; the value is a text button that resets to 100 %.

- `action-bar-zoom.tsx` React entry file and reference. Rendered in `/template-preview/action-bar-zoom`; the HTML file of the code block is generated from it
- `action-bar-zoom.angular.ts` Angular standalone component, a hand-written mirror of the React file, shown as `action-bar-zoom.component.ts`
- `action-bar-zoom.vue` Vue single file component, a hand-written mirror of the React file
- `action-bar-zoom.css` layout styles for all frameworks: fixes the width of the value button, so the zoom buttons do not move when the value changes
- `action-bar-zoom.meta.ts` kind `component`, Figma slot `165-256`

Shown on the Action Bar page: [EN](../../pages/documentation/templates/action-bar.mdx), [DE](../../pages/de/dokumentation/templates/action-bar.mdx).

## Contracts

- Keyboard: one tab stop for the whole toolbar (roving tabindex, see [Rules for the code](../templates-documentation.md#rules-for-the-code)), including the value button between Zoom out and Zoom in
- At 50 % and 200 % the limit button gets `aria-disabled`, not `disabled`: it stays focusable and can remain the tab stop. With `disabled` the first enabled button would take over the tab stop

<!-- resource-bound:index:start -->
## Navigation

- Parent directory [templates/](../templates-documentation.md)
<!-- resource-bound:index:end -->

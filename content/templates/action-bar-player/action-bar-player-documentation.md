# action-bar-player
Action bar with previous, play or pause and next; the middle button switches icon and name.

- `action-bar-player.tsx` React entry file and reference. Rendered in `/template-preview/action-bar-player`; the HTML file of the code block is generated from it
- `action-bar-player.angular.ts` Angular standalone component, a hand-written mirror of the React file, shown as `action-bar-player.component.ts`
- `action-bar-player.vue` Vue single file component, a hand-written mirror of the React file
- `action-bar-player.css` layout styles for all frameworks: adds the 2xs padding around the button group
- `action-bar-player.meta.ts` kind `component`, Figma slot `165-211`

Shown on the Action Bar page: [EN](../../pages/documentation/templates/action-bar.mdx), [DE](../../pages/de/dokumentation/templates/action-bar.mdx).

## Contracts

- Keyboard: one tab stop for the whole toolbar (roving tabindex, see [Rules for the code](../templates-documentation.md#rules-for-the-code)). Play and Pause are the same native button with a new icon and name, so the tab stop stays on it when it switches

<!-- resource-bound:index:start -->
## Navigation

- Parent directory [templates/](../templates-documentation.md)
<!-- resource-bound:index:end -->

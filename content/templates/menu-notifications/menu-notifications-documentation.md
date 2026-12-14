# menu-notifications
Notification panel with heading, “Mark all as read” and dismissible notifications.

- `menu-notifications.tsx` React entry file and reference. Rendered in `/template-preview/menu-notifications`; the HTML file of the code block is generated from it
- `menu-notifications.angular.ts` Angular standalone component, a hand-written mirror of the React file, shown as `menu-notifications.component.ts`
- `menu-notifications.vue` Vue single file component, a hand-written mirror of the React file
- `menu-notifications.meta.ts` kind `component`, Figma slot `165-1035`, `height` 640 px, `previewProps` `{ defaultOpen: true }`

Shown on the Menus page: [EN](../../pages/documentation/templates/menus.mdx), [DE](../../pages/de/dokumentation/templates/menus.mdx).

## Contracts

- The `height` of 640 px lets the panel open below its trigger at desktop and mobile width. Below that, DB Popover turns it into a scrolling overlay
- Dismissing a notification moves the focus to the close button of the next notification, or of the previous one when the last was dismissed. Without notifications the heading takes the focus; `focusAfterDismiss` gives it `tabindex="-1"` first. It runs after the re-render: React `useEffect`, Angular `afterNextRender`, Vue `nextTick`. The close buttons get stable ids via `closeButtonId`

<!-- resource-bound:index:start -->
## Navigation

- Parent directory [templates/](../templates-documentation.md)
<!-- resource-bound:index:end -->

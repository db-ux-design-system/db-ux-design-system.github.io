# login-dialog
Login form in a Dialog above the current page.

- `login-dialog.tsx` React entry file and reference. Rendered in `/template-preview/login-dialog`; the HTML file of the code block is generated from it
- `login-dialog.angular.ts` Angular standalone component, a hand-written mirror of the React file, shown as `login-dialog.component.ts`
- `login-dialog.vue` Vue single file component, a hand-written mirror of the React file
- `login-dialog.css` layout styles for all frameworks: centers the button that opens the Dialog on the page
- `login-dialog.meta.ts` kind `page`, Figma slot `165-1030`, `height` 800 px, `previewProps` `{ defaultOpen: true }`

Shown on the Login page: [EN](../../pages/documentation/templates/login.mdx), [DE](../../pages/de/dokumentation/templates/login.mdx).

## Contracts

- `previewProps: { defaultOpen: true }` shows the Dialog open in the preview; the default stays closed for real use

<!-- resource-bound:index:start -->
## Navigation

- Parent directory [templates/](../templates-documentation.md)
<!-- resource-bound:index:end -->

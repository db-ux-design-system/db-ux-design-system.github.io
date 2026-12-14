# footer-default
Footer with three link groups in Footer Content and copyright plus legal links in Footer Meta.

- `footer-default.tsx` React entry file and reference. Rendered in `/template-preview/footer-default`; the HTML file of the code block is generated from it
- `footer-default.angular.ts` Angular standalone component, a hand-written mirror of the React file, shown as `footer-default.component.ts`
- `footer-default.vue` Vue single file component, a hand-written mirror of the React file
- `footer-default.css` layout styles for all frameworks: lays out the link groups side by side and each group's links vertically
- `footer-default.meta.ts` kind `section`, Figma slot `165-723`

Shown on the Footer page: [EN](../../pages/documentation/templates/footer.mdx), [DE](../../pages/de/dokumentation/templates/footer.mdx).

## Contracts

- Each group is a `nav` named by its heading through `aria-labelledby`; keep the ids stable

<!-- resource-bound:index:start -->
## Navigation

- Parent directory [templates/](../templates-documentation.md)
<!-- resource-bound:index:end -->

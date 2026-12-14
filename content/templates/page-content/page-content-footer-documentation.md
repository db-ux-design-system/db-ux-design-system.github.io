# page-content-footer
Part of page-content: the Footer in the End Slot.

- `page-content-footer.tsx` React component imported by `page-content.tsx`; part of the rendered preview and the generated HTML
- `page-content-footer.angular.ts` Angular standalone component `app-page-content-footer`, shown and downloaded as `page-content-footer.component.ts`
- `page-content-footer.vue` Vue single file component imported by `page-content.vue`

Styles live in `page-content.css` of the [entry group](page-content-documentation.md). Splitting must not change the rendered markup of the React entry file.

The part name carries the id of the example, so the Angular selector follows `app-<part>` without a doubled prefix and does not collide with `app-footer-default` or `app-footer-social`.

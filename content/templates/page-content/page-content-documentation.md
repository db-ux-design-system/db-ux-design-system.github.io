# page-content
Content page: Control Panel on top, sections, Footer in the End Slot of the Shell Content.

- `page-content.tsx` React entry file and reference. Rendered in `/template-preview/page-content`; the HTML file of the code block is generated from it
- `page-content.angular.ts` Angular standalone component, a hand-written mirror of the React file, shown as `page-content.component.ts`
- `page-content.vue` Vue single file component, a hand-written mirror of the React file
- `page-content.css` layout styles for all frameworks: limits running text to a readable line length and wraps the feature cards
- `page-content.meta.ts` kind `page`, Figma slot `165-1297`, `height` 800 px

Shown on the Page Layouts page: [EN](../../pages/documentation/templates/page-layouts.mdx), [DE](../../pages/de/dokumentation/templates/page-layouts.mdx). It is also the preview of that page on the Templates overview (`previewTemplate`).

Parts, imported by the entry file in all frameworks:

- [page-content-footer](page-content-footer-documentation.md): the Footer in the End Slot
- [feature-cards](feature-cards-documentation.md): the three feature Cards

The Shell, the Control Panel and the Sub Navigation stay in the entry file, see [Several files per framework](../templates-documentation.md#several-files-per-framework).

<!-- resource-bound:index:start -->
## Navigation

- Parent directory [templates/](../templates-documentation.md)
- Group [feature-cards](feature-cards-documentation.md) — Part of page-content: the three feature Cards.
- Group [page-content-footer](page-content-footer-documentation.md) — Part of page-content: the Footer in the End Slot.
<!-- resource-bound:index:end -->

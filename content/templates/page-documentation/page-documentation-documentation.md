# page-documentation
Documentation page: Control Panel with the main sections, Sub Navigation with the pages of the current section.

- `page-documentation.tsx` React entry file and reference. Rendered in `/template-preview/page-documentation`; the HTML file of the code block is generated from it
- `page-documentation.angular.ts` Angular standalone component, a hand-written mirror of the React file, shown as `page-documentation.component.ts`
- `page-documentation.vue` Vue single file component, a hand-written mirror of the React file
- `page-documentation.css` layout styles for all frameworks: line length of the article and a Core Components 6.5 workaround: Text Spacing adds the heading margin above the first heading. Remove it once fixed
- `page-documentation.meta.ts` kind `page`, Figma slot `165-1889`, `height` 800 px

Shown on the Page Layouts page: [EN](../../pages/documentation/templates/page-layouts.mdx), [DE](../../pages/de/dokumentation/templates/page-layouts.mdx).

Parts, imported by the entry file in all frameworks:

- [guide-article](guide-article-documentation.md): the article in the content area

The Shell, the Control Panel and the Sub Navigation stay in the entry file, see [Several files per framework](../templates-documentation.md#several-files-per-framework).

<!-- resource-bound:index:start -->
## Navigation

- Parent directory [templates/](../templates-documentation.md)
- Group [guide-article](guide-article-documentation.md) — Part of page-documentation: the article in the content area.
<!-- resource-bound:index:end -->

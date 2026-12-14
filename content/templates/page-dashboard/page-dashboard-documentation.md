# page-dashboard
B2B dashboard: left Sub Navigation, full-width content with page actions, key figure Cards and a list of trains.

- `page-dashboard.tsx` React entry file and reference. Rendered in `/template-preview/page-dashboard`; the HTML file of the code block is generated from it
- `page-dashboard.angular.ts` Angular standalone component, a hand-written mirror of the React file, shown as `page-dashboard.component.ts`
- `page-dashboard.vue` Vue single file component, a hand-written mirror of the React file
- `page-dashboard.css` layout styles for all frameworks: inner padding of the full-width Section, the wrapping key figure cards and the train rows
- `page-dashboard.meta.ts` kind `page`, Figma slot `165-1674`, `height` 800 px

Shown on the Page Layouts page: [EN](../../pages/documentation/templates/page-layouts.mdx), [DE](../../pages/de/dokumentation/templates/page-layouts.mdx).

Parts, imported by the entry file in all frameworks:

- [kpi-cards](kpi-cards-documentation.md): the key figure Cards
- [trains-list](trains-list-documentation.md): the list of trains in focus

The Shell, the Control Panel and the Sub Navigation stay in the entry file, see [Several files per framework](../templates-documentation.md#several-files-per-framework).

## Contracts

- On mobile the Sub Navigation is hidden; its views sit as a second level in the mobile Control Panel. The Figma frame mirrors 24 px instead of 16 px inline padding because of the DB Section in the Figma library (see the [decision record](../../../docs/templates.decision-documentation-section.md))
- Also shown with its code on the Products & Services page ([DesignCodeVisual](../../pages/products-and-services/_templates/DesignCodeVisual-documentation.md)); that excerpt starts at `<DBShellContent>` in the entry file

<!-- resource-bound:index:start -->
## Navigation

- Parent directory [templates/](../templates-documentation.md)
- Group [kpi-cards](kpi-cards-documentation.md) — Part of page-dashboard: the key figure Cards.
- Group [trains-list](trains-list-documentation.md) — Part of page-dashboard: the list of trains in focus.
<!-- resource-bound:index:end -->

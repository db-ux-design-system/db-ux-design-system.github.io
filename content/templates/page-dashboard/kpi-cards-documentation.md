# kpi-cards
Part of page-dashboard: the key figure Cards.

- `kpi-cards.tsx` React component imported by `page-dashboard.tsx`; part of the rendered preview and the generated HTML
- `kpi-cards.angular.ts` Angular standalone component `app-kpi-cards`, shown and downloaded as `kpi-cards.component.ts`
- `kpi-cards.vue` Vue single file component imported by `page-dashboard.vue`

Styles live in `page-dashboard.css` of the [entry group](page-dashboard-documentation.md). Splitting must not change the rendered markup of the React entry file.

## Contracts

- The title of each Card is an `h2` with `visualSize="p-small"`: a label above the large value, the same size as the `sm` description. This is the documented exception to the heading size rule in [Rules for the content](../templates-documentation.md#rules-for-the-content)

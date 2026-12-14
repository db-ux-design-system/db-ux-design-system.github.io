# trains-list
Part of page-dashboard: the list of trains in focus.

- `trains-list.tsx` React component imported by `page-dashboard.tsx`; part of the rendered preview and the generated HTML
- `trains-list.angular.ts` Angular standalone component `app-trains-list`, shown and downloaded as `trains-list.component.ts`
- `trains-list.vue` Vue single file component imported by `page-dashboard.vue`

Styles live in `page-dashboard.css` of the [entry group](page-dashboard-documentation.md). Splitting must not change the rendered markup of the React entry file.

## Contracts

- The list heading "Trains in focus" is an `h2` with `visualSize="h4"`. The title of each train Card is an `h3` with `visualSize="p-medium"`, larger than the `sm` details below it. This is the documented exception to the heading size rule in [Rules for the content](../templates-documentation.md#rules-for-the-content)

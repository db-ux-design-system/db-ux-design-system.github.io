# content-banner
A single topic with text and visual in a Card; `flip` moves the visual to the start.

- `content-banner.tsx` React entry file and reference. Rendered in `/template-preview/content-banner`; the HTML file of the code block is generated from it
- `content-banner.angular.ts` Angular standalone component, a hand-written mirror of the React file, shown as `content-banner.component.ts`
- `content-banner.vue` Vue single file component, a hand-written mirror of the React file
- `content-banner.css` layout styles for all frameworks: clips the visual to the Card corners and keeps the grid column shrinkable (`minmax(0, 1fr)`), because the visual takes its width from its aspect ratio
- `content-banner.meta.ts` kind `component`, Figma slot `165-456`

Shown on the Content Sections page: [EN](../../pages/documentation/templates/content-sections.mdx), [DE](../../pages/de/dokumentation/templates/content-sections.mdx).

<!-- resource-bound:index:start -->
## Navigation

- Parent directory [templates/](../templates-documentation.md)
<!-- resource-bound:index:end -->

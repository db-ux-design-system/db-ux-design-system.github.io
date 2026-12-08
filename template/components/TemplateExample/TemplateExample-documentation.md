# TemplateExample
Live preview card and code block of one template example on the documentation pages, plus the preview as a picture for cards and visuals.

- `TemplateExample.astro` renders, at build time, the preview card (toolbar with Desktop and Mobile, Figma and new tab links, iframe of `/template-preview/<id>`) and the code block below it. The code block is static markup with the classes of DB Select, DB Button and DB Popover: framework select, file select, Copy, Download menu, collapsible code. React, Angular and Vue come from [sources](../../../content/templates/sources-documentation.md); the HTML file is generated from the React component with `renderToStaticMarkup` and Prettier; Shiki highlights all files. EN and DE labels by URL prefix. A visually hidden `figcaption` names the figure after the meta title, and both links get an `aria-label` of the visible text, the title and "(opens in new tab)", because the same link texts repeat for every example. The HTML file panel starts with a note that runtime wiring of the components (e.g. `aria-describedby` of tooltips) is missing, because `renderToStaticMarkup` runs no effects. Behavior is covered by `tests/template-example.spec.ts`
- `TemplateExample.css` styles card, stage and code block. Contracts: no gap between preview card and code block, a single dividing line; toolbar and header padding `sm` leaves room for the focus outline inside the card border; the card has `overflow: visible` (higher specificity than `.db-card:has(iframe)` in `template/styles/db-ux-overrides.css`); Mobile adds a darker second stage surface via `data-device`; the code block is dark in both color modes (`data-mode="dark"`) and collapsed to 240 px

Related groups: [template-example](template-example-documentation.md) (behavior), [zip](zip-documentation.md) (archive), [TemplatePreviewVisual](TemplatePreviewVisual-documentation.md) (picture).

Tasks:

- Change scale, stage height or Desktop and Mobile → [template-example](template-example-documentation.md)
- Change what an example contains → [content/templates](../../../content/templates/templates-documentation.md)
- Change stage padding or centering inside the iframe → `content/pages/template-preview/`, described in [Areas outside this folder](../../../content/templates/templates-documentation.md#areas-outside-this-folder)

## Contracts and decisions

- No React island: inside the `client:only` Shell of the documentation layout an island delayed or broke hydration, so the behavior is a plain script loaded by `template/layouts/documentation/DocumentationLayout.astro`. Details and alternatives: [decision record](../../../docs/templates.decision-documentation-section.md) `proposed`
- `TemplateExample.css` is also imported by [DesignCodeVisual](../../../content/pages/products-and-services/_templates/DesignCodeVisual-documentation.md), which reuses its classes for a static picture. Class renames must be applied there too
- `template/styles/content-spacing.css` lists `.template-example` as a content block for the spacing to the text around it

## Relevant product requirements

- [REQ-TEMPLATES-007](../../../requirements/templates.md#req-templates-007): the preview renders exactly the shown code
- [REQ-TEMPLATES-013](../../../requirements/templates.md#req-templates-013): consider when changing stage, padding, scale or the Desktop and Mobile switch
- [REQ-TEMPLATES-014](../../../requirements/templates.md#req-templates-014): consider when changing the code block, copy or download

<!-- resource-bound:index:start -->
## Navigation

- Group [TemplatePreviewVisual](TemplatePreviewVisual-documentation.md) — A live template preview as an inert picture, scaled to its frame.
- Group [template-example](template-example-documentation.md) — Client behavior of all template examples on a page: preview scale and height, Desktop and Mobile, code selects, copy, download, expand.
- Group [zip](zip-documentation.md) — Dependency-free ZIP writer for the "All files" download of the code block.
<!-- resource-bound:index:end -->

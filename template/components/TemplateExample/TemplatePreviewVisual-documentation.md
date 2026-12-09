# TemplatePreviewVisual
A live template preview as an inert picture, scaled to its frame.

- `TemplatePreviewVisual.astro` embeds `/template-preview/<id>` in an inert iframe with a virtual viewport (1280 × 800 for pages and sections, 640 × 400 for components). `decorative` hides it from assistive technology, otherwise it is `role="img"` with `label`. The prop type requires exactly one of the two, so no picture stays without a name. The iframe URL carries the configured base path
- `TemplatePreviewVisual.css` scales the iframe with `zoom: tan(atan2(100cqi, viewport))`, i.e. frame width divided by viewport width. `--template-visual-max-width` caps the width, by default `--template-visual-default-max-width` (538 px like the other product page visuals, defined on `:root` here and also used by DesignCodeVisual); `none` fills the container. Components and sections have no white screen frame

Consumers: `template/components/TeaserCard/TeaserCard.astro` (`templatePreview`, used by `ChildPageOverview` for the cards of the Templates overview via the page frontmatter `previewTemplate`), [LoginVisual](../../../content/pages/products-and-services/_templates/LoginVisual-documentation.md) and [DesignCodeVisual](../../../content/pages/products-and-services/_templates/DesignCodeVisual-documentation.md).

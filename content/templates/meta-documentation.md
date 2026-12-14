# meta
Type and helpers for the `<id>.meta.ts` file of every example.

- `meta.ts` defines `TemplateExampleMeta` (`title`, `kind`, `height`, `figmaUrl`, `previewProps`) and `templateFigmaUrl(nodeId)`, which builds the link to a frame of the Figma file. Kept apart from `registry.ts`, because a meta file importing the registry would be a circular import

## Change implications

- A new field must be read where it matters: `kind` and `height` by `content/pages/template-preview/[id].astro` and [TemplateExample](../../template/components/TemplateExample/TemplateExample-documentation.md), `kind` also by `TemplatePreviewVisual`
- The meaning of `height` (minimum including the stage padding for components) is described in [templates](templates-documentation.md#preview); keep the doc comment, the preview route and that section aligned

# registry
Lists all examples with their metadata, keyed by folder name.

- `registry.ts` collects `./<id>/<id>.meta.ts` with an eager glob into `templateExamples`. Consumers: the preview route (`getStaticPaths`), [TemplateExample](../../template/components/TemplateExample/TemplateExample-documentation.md), `TemplatePreviewVisual` and thereby the overview cards. An unknown id throws at build time in these consumers, so a typo fails the build instead of rendering an empty preview

The registry imports only the meta files. The raw sources are in [sources](sources-documentation.md), so the preview bundle stays small.

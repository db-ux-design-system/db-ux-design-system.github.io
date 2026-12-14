# DesignCodeVisual
Visual of the section "One template for design and code": the Dashboard preview with its React code, in the look of the documentation examples.

- `DesignCodeVisual.astro` reuses the classes of [TemplateExample](../../../../template/components/TemplateExample/TemplateExample-documentation.md) as static, inert markup: toolbar, [TemplatePreviewVisual](../../../../template/components/TemplateExample/TemplatePreviewVisual-documentation.md) of [page-dashboard](../../../templates/page-dashboard/page-dashboard-documentation.md) and a code excerpt. The excerpt is 9 lines of `page-dashboard.tsx` from `<DBShellContent>` on, read through [sources](../../../templates/sources-documentation.md), with line numbers continuing from the file (`--design-code-start`). Labels EN and DE by URL prefix
- `DesignCodeVisual.css` lays the composition out at a virtual width of 820 px and zooms it to the visual width, so no code line is cut off. It removes the screen frame of the embedded preview and the scrolling of the excerpt

## Change implications

- If `<DBShellContent>` moves or disappears in `page-dashboard.tsx`, the excerpt shifts or starts at the top; check the visual after changing that file
- Class changes in `TemplateExample.css` apply here too

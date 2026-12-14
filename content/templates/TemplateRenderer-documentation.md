# TemplateRenderer
Client component that renders one example by id inside the preview route.

- `TemplateRenderer.tsx` resolves `./<id>/<id>.tsx` from an eager glob and renders it with the `previewProps` of the meta file. Astro can hydrate only a statically imported component, so `content/pages/template-preview/[id].astro` imports this wrapper with `client:load` instead of the example itself

All examples end up in one client bundle, which is why their CSS class names carry the example id as prefix.

# sources
Build-time access to the source files that the code block shows and downloads.

- `sources.ts` reads all `.tsx`, `.angular.ts`, `.vue` and `.css` files as raw text. `getTemplateFiles(id)` returns the files per framework with the entry file first and the parts in alphabetical order, renames `.angular.ts` to `.component.ts` and returns the shared `<id>.css` separately. `getTemplateComponent(id)` returns the React component for the generated HTML file

Consumers: [TemplateExample](../../template/components/TemplateExample/TemplateExample-documentation.md) and [DesignCodeVisual](../pages/products-and-services/_templates/DesignCodeVisual-documentation.md). Never import it from client code, it would ship every source as text.

## Change implications

- A new file suffix or naming rule needs the filter in `collect` (it keeps `.tsx` from picking up other suffixes) and the file table in [templates](templates-documentation.md#files-of-an-example)

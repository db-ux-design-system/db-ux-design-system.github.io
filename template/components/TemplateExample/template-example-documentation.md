# template-example
Client behavior of all template examples on a page: preview scale and height, Desktop and Mobile, code selects, copy, download, expand.

- `template-example.client.ts` exports `initTemplateExamples`, called once by the documentation layout. Clicks and changes are delegated to the document; previews are set up when they appear in the DOM (DOM mutations are scanned at most once per frame). The observer is restarted on `astro:page-load`, because the ClientRouter replaces `document.body` on every navigation
- `template-example.id.ts` exports `nextTemplateExampleId`, the element id prefix used by `TemplateExample.astro`. The counter lives in module scope, because Astro runs the frontmatter on every render; ids stay unique when a template is embedded twice on a page

## Contracts

- Pages and sections lay out at 1280 px (`VIEWPORT_WIDTH.desktop`) and are scaled with a transform to the stage; Mobile (390 px, pages 844 px high) keeps the Desktop scale. Components are never scaled, their Desktop width is the stage width
- Components and sections take the height of `[data-template-preview-content]` in the same-origin iframe, at least the meta `height` and at least 16:9 of the stage width (`MIN_RATIO`)
- The stage gets `data-scaled` and `data-device` for the CSS. `data-viewport` is reserved for the Desktop and Mobile buttons: the click handler finds them by that attribute
- Only one code block is expanded at a time; collapsing keeps the scroll position, so the toggle stays in view
- Download writes the visible file, or all files of the framework as `<id>/<file>` in a ZIP via [zip](zip-documentation.md)
- Copy and Download confirm on the button for 2 s and in the `role="status"` region. The original label and icon are stored once in `data-label` / `data-restore-icon`, so repeated clicks restore them correctly. A failed clipboard write is announced with `data-copy-failed-label`
- The download menu closes on outside click, Escape (focus back to the trigger) and when the focus leaves it

## Change implications

- Changing the stage padding in `TemplateExample.css` is picked up automatically (read from the computed style). The meta `height` includes the block padding inside the iframe: `content/pages/template-preview/[id].astro` subtracts `2 × --db-spacing-fixed-2xl`, the token of `preview.css`. Changing that padding to another token needs both files adjusted

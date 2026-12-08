# templates
Source code of every template example: one folder per example with React, Angular, Vue, CSS and preview metadata, plus the build-time loaders.

Each example is a folder `<id>/` and appears on a documentation page with `<TemplateExample id="<id>" />`: a live preview plus the code block. The code is the reference, not Figma. The preview renders the React file and the HTML file is generated from it, so these two cannot drift apart. Angular and Vue are written by hand and must show the same markup, texts and behavior as the React file.

Tasks:

- Add or change a template example → the example folder below, then the rules in this document
- Change how examples are loaded or listed → [sources](sources-documentation.md), [registry](registry-documentation.md), [meta](meta-documentation.md)
- Change the preview stage, its centering or padding → `content/pages/template-preview/` (see [Areas outside this folder](#areas-outside-this-folder))
- Change the preview card, the code block, copy or download → [TemplateExample](../../template/components/TemplateExample/TemplateExample-documentation.md)
- Change the visuals of the Products & Services page → [\_templates](../pages/products-and-services/_templates/_templates-documentation.md)
- Intended behavior → [requirements/templates.md](../../requirements/templates.md); why it is built this way → [Templates documentation section](../../docs/templates.decision-documentation-section.md) `proposed`

## Files of an example

| File                    | Role                                                                                                                               |
| ----------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| `<id>.tsx`              | React, `export default function`. Rendered in `/template-preview/<id>` ([TemplateRenderer](TemplateRenderer-documentation.md))     |
| `<id>.angular.ts`       | Angular standalone component, code only (shown as `<id>.component.ts`). Excluded from the type check (`tsconfig.json`)             |
| `<id>.vue`              | Vue single file component with `<script setup lang="ts">`, code only                                                               |
| `<id>.css`              | Optional layout styles, imported by the React file, listed as a file in every framework                                            |
| `<id>.meta.ts`          | Title, kind, Figma frame, preview props. Type in [meta](meta-documentation.md), collected by [registry](registry-documentation.md) |
| `<id>-documentation.md` | What the example shows, where it is used and its special contracts                                                                 |

### Several files per framework

Larger examples, e.g. page templates, are split like a project would split them: the entry files above plus parts in the same folder, kebab-case, with the same set of parts in all frameworks (reference: [page-content](page-content/page-content-documentation.md)).

| File                | Role                                                                                                                       |
| ------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| `<part>.tsx`        | React, `export default function <Part>`, imported by the entry file                                                        |
| `<part>.angular.ts` | Angular standalone component `app-<part>`. Shown and downloaded as `<part>.component.ts`, imported as `./<part>.component` |
| `<part>.vue`        | Vue single file component, imported as `./<part>.vue`                                                                      |

- Do not start a part name with `app-`: the selector would become `app-app-<part>`. Prefix generic part names with the id instead, e.g. `page-content-footer` (`app-page-content-footer`), so they do not collide with other examples such as `app-footer-default`
- Keep the Shell, the Control Panel and the Shell Sub Navigation in the entry file. An Angular host element around them would break the Shell CSS (`.db-shell > * > db-control-panel-desktop`)
- Splitting must not change the rendered markup of the React file: the preview and the HTML file come from it
- One CSS file `<id>.css` for all parts

## Rules for the code

- Use only DB UX components (`@db-ux/react-core-components`, `@db-ux/ngx-core-components`, `@db-ux/v-core-components`) and Foundation tokens ([REQ-TEMPLATES-004](../../requirements/templates.md#req-templates-004)). Look up props in the `agent/*.md` files and the `model.d.ts` of the packages. No new visual styles
- No components with status concept, in code and in Figma ([REQ-TEMPLATES-010](../../requirements/templates.md#req-templates-010)). Check the `status` in the frontmatter of the component page under `content/pages/documentation/components/`. A package may already export a concept component (e.g. `DBTable`); that does not make it usable. Build the part from released components instead and say so on the template page
- Layout CSS only where no component covers it, with `--db-*` tokens and logical properties (checked by Stylelint). Prefix class names with the id, e.g. `.login-split-visual`, because all examples share the preview bundle
- Widths and minimum column widths use `--db-container-*` tokens (`3xs` 14rem to `3xl` 48rem). A `rem` value stays only when no token matches the Figma frame, with a comment that says why
- Breakpoints in `em` with range syntax, mobile below 768 px: `@media (width < 48em)` or `@media (width >= 48em)`. No `px` breakpoints
- The CSS file is global in every framework: React and Vue import it, Angular uses `styleUrl` with `encapsulation: ViewEncapsulation.None`. Emulated encapsulation would not reach the elements inside DB components
- Workarounds for Core Components bugs get a comment naming the version, so they can be removed later (e.g. centered headings in a Text Group)
- English placeholder texts, the same in all frameworks. Realistic, short, no Lorem ipsum
- Set `type="button"` on every button that does not submit a form. `DBButton` defaults to `submit`
- Tooltips on icon-only buttons (`noText`) use `variant="label"`, in desktop and mobile variants. The default variant adds `aria-describedby`, so the name is announced twice. A tooltip that adds information to a button with visible text keeps the default variant, e.g. [language-button](language-button/language-button-documentation.md)
- Read `document` and `window` only in the browser after the first render: React `useEffect`, Angular `afterNextRender`, Vue `onMounted`. Otherwise server-side rendering breaks
- Toolbars (`role="toolbar"`) have one tab stop (roving tabindex, WAI-ARIA toolbar pattern): the focused button has `tabindex="0"`, all others `-1`. Tab enters the toolbar on the last focused button, arrow keys, Home and End move the focus. A disabled button never stays the tab stop, the first enabled one takes over. Set `tabIndex` on the native buttons via DOM in all frameworks: the Angular `db-button` forwards only `data-*`, `aria-*`, `role`, `title`, `style` and `class` to its native button. Reference: [action-bar-edit](action-bar-edit/action-bar-edit-documentation.md)
- When an action removes the focused element, move the focus to a sensible neighbour after the re-render, never let it fall back to `<body>`. Reference: [menu-notifications](menu-notifications/menu-notifications-documentation.md)
- Set explicit `id`s on form fields, so the generated HTML is stable between builds
- Events: React `onX` props, Angular `output()`, Vue `defineEmits` in camelCase. Inputs: Angular `input()`, Vue `defineProps`
- Event names say what happened, e.g. `formatSelect`, `languageChange`. Never use a native DOM event name such as `select`, `change`, `click` or `input`: in Angular the listener on the host also receives the bubbling native event of the same name, and in React and Vue the name reads like the native event
- Angular templates set CSS classes on DB components with `class`, not `className`: every `db-*` component moves `class` to its inner element
- Props that exist only for the preview (e.g. `defaultOpen` of a dialog) go into `previewProps` of the meta file and must keep a sensible default for real use

## Rules for the content

Agreed with the product owner for all templates, in code and in Figma:

- Danger actions (e.g. Delete, Sign out) use a filled button, also inside menus
- Ghost buttons in action bars and menus sit side by side without a gap
- Teasers and short text blocks use a Stack with `gap`. The `textSpacing` of a Text Group is only for long text pages
- Headings use at least `visualSize="h5"` next to body text. Observation: `h6` (headline-2xs) is 14 px below 768 px, smaller than the 16 px paragraph ([core#624](https://github.com/db-ux-design-system/core/issues/624)). Small `h6` labels above links, e.g. footer groups, are intended
- Exception: card titles in dense dashboards and lists may use a paragraph size (`p-small`, `p-medium`) when the Card holds a key figure or only `size="sm"` text. They label one Card, not a section of running text, and are never smaller than the text of their Card. The heading level stays semantic for screen reader navigation. Used in [kpi-cards](page-dashboard/kpi-cards-documentation.md) (`p-small` above the large value) and [trains-list](page-dashboard/trains-list-documentation.md) (`p-medium` above `sm` details). Section headings, e.g. "Trains in focus", keep `h5` or larger
- Open menus and tooltips overlay the template, they never change its layout

## Preview

The meta file controls how `/template-preview/<id>` shows the example ([REQ-TEMPLATES-013](../../requirements/templates.md#req-templates-013)):

- `kind: 'component'`: shown at its real size and centered horizontally; the centering ignores popovers and tooltips. The stage has 48 px padding above and below, room for a tooltip at the edge
- `kind: 'section'` and `'page'`: laid out at 1280 px and scaled down to the stage. A page gets the viewport height `height` (default 800)
- `height` for components and sections: the minimum height in px, including the stage padding (2 × 48 px for components). Raise it until an open menu fits below its trigger at desktop and mobile width; a menu that does not fit turns into a scrolling overlay
- Check every example with Desktop and Mobile after a change: nothing may be clipped, including focus outlines

## Figma

- Every template is a plain frame named `<id>` inside its own slot `COPY THIS: <id>` of the sheet `✂️ Templates / <Category>` on the page `Templates` of the file [DB UX – Templates](https://www.figma.com/design/Gjnk5xIEDvubKxXlWRKiHo/DB-UX---Templates). `figmaUrl` in the meta file links the slot
- Users insert the sheet, copy the template from its slot and paste it: they get exactly the template frame with library instances inside, without label or sheet. The pasted frame keeps the code id as layer name, so Dev Mode shows which code template belongs to it. The slot is not copied, so the instruction in its name stays in the sheet. The label `Code: <id>` above the slot stays, because layer names are not visible on the canvas The template itself is never a component, so a library update cannot change copied templates ([REQ-TEMPLATES-005](../../requirements/templates.md#req-templates-005))
- Slots of the menus have padding that reserves room for the open menu, because the menus overflow their frame. Other slots have none. New overflowing templates need the same padding
- The frame mirrors the code 1:1: structure, texts, spacing ([REQ-TEMPLATES-007](../../requirements/templates.md#req-templates-007))
- Only instances of released library components; frames only for layout; no detached components ([REQ-TEMPLATES-012](../../requirements/templates.md#req-templates-012))

## Change implications

- A change to the React file changes the preview and the HTML file. Apply the same change to the Angular and Vue files and to the Figma frame
- A new example needs its folder with all files, a `<TemplateExample>` on the EN and the DE page and a Figma frame ([REQ-TEMPLATES-008](../../requirements/templates.md#req-templates-008)). The registry and the preview route pick it up automatically
- Renaming an example changes its preview URL and the `id` on both doc pages, and `previewTemplate` in the page frontmatter if used there
- Checks: `npx astro check` (React and meta files), `npx stylelint` for the CSS, the build renders every preview. `tests/navigation-screenshots.spec.ts` scans every preview document with Axe ("Axe Core – Template previews"); the documentation pages exclude the preview iframes, because their landmarks and headings belong to a separate document. Component and section previews skip the page-level rules `page-has-heading-one`, `landmark-one-main` and `region`
- Lists keep only `li` children: a decorative divider inside a menu list sits in `<li aria-hidden="true">`, not `role="presentation"` (Axe rule `list`). Angular and Vue files are not compiled ([decision record](../../docs/templates.decision-documentation-section.md), open questions)

## Framework differences

| Concept                      | React                         | Angular                                 | Vue                             |
| ---------------------------- | ----------------------------- | --------------------------------------- | ------------------------------- |
| Element names                | `DBHeadingH2`, `DBTextGroup`  | `db-heading-h-2`, `db-text-group`       | `DBHeadingH2`, `DBTextGroup`    |
| Named slot, e.g. Dialog head | `header={<DBDialogHeader />}` | `<db-dialog-header header>`             | `<template #header>`            |
| End Slot of Shell Content    | `endSlot={…}`                 | element with attribute `end-slot`       | `<template #end-slot>`          |
| Control Panel parts          | `brand`, `actions1`, `meta`   | attributes `brand`, `actions-1`, `meta` | `#brand`, `#actions-1`, `#meta` |
| Popover trigger              | `trigger={…}`                 | attribute `trigger`                     | `<template #trigger>`           |
| Boolean / bound props        | `noText`                      | `[noText]="true"`                       | `:no-text="true"`               |
| Close event                  | `onClose`                     | `(close)`                               | `@close`                        |

## Areas outside this folder

These areas sit in `content/pages`, where every Markdown file becomes a page or a navigation entry. They therefore have no documentation file beside them and are described here.

- `content/pages/template-preview/[id].astro` — standalone document per example, embedded by the preview card in an iframe. Wraps components and sections in a stage, reserves the meta `height` and centers components horizontally by script (`position: relative`, popovers and tooltips ignored, a document `scroll` event lets an open DB Popover follow). `preview.css` next to it sets the transparent background for components and sections and the stage padding. Excluded from navigation, child page overviews, DE fallback routes and the sitemap
- `content/pages/documentation/templates/` and `content/pages/de/dokumentation/templates/` — the EN and DE template pages. `index.mdx` is the overview (`navOverview: true`), each family page sets `previewTemplate` for its overview card and embeds its examples with `<TemplateExample>`. Both languages change together ([REQ-TEMPLATES-003](../../requirements/templates.md#req-templates-003)), and the pages contain no guidelines ([REQ-TEMPLATES-011](../../requirements/templates.md#req-templates-011))
- `static/assets/templates/login-visual.jpg` — the image of [login-split](login-split/login-split-documentation.md)

<!-- resource-bound:index:start -->
## Navigation

- Group [TemplateRenderer](TemplateRenderer-documentation.md) — Client component that renders one example by id inside the preview route.
- Group [meta](meta-documentation.md) — Type and helpers for the id.meta.ts file of every example.
- Group [registry](registry-documentation.md) — Lists all examples with their metadata, keyed by folder name.
- Group [sources](sources-documentation.md) — Build-time access to the source files that the code block shows and downloads.
- Directory [action-bar-edit/](action-bar-edit/action-bar-edit-documentation.md) — Action bar with two ghost actions and a filled critical Delete behind a divider.
- Directory [action-bar-player/](action-bar-player/action-bar-player-documentation.md) — Action bar with previous, play or pause and next; the middle button switches icon and name.
- Directory [action-bar-zoom/](action-bar-zoom/action-bar-zoom-documentation.md) — Action bar for zooming in 25 % steps from 50 % to 200 %; the value is a text button that resets to 100 %.
- Directory [article-card/](article-card/article-card-documentation.md) — Card with visual, category Tag, heading, description, date and author.
- Directory [card-section/](card-section/card-section-documentation.md) — Section heading with a responsive list of Cards.
- Directory [color-mode-switch/](color-mode-switch/color-mode-switch-documentation.md) — Icon-only toggle in the Control Panel that switches Light Mode and Dark Mode via data-mode on the root element.
- Directory [content-banner/](content-banner/content-banner-documentation.md) — A single topic with text and visual in a Card; flip moves the visual to the start.
- Directory [content-section/](content-section/content-section-documentation.md) — Section heading with rows of text and visual that alternate from row to row; text first on mobile.
- Directory [cta/](cta/cta-documentation.md) — Centered call to action with a primary and a secondary action in a Card.
- Directory [empty-state-files/](empty-state-files/empty-state-files-documentation.md) — Empty state for a list without items, with an action to create the first one.
- Directory [empty-state-search/](empty-state-search/empty-state-search-documentation.md) — Empty state for a search without results; announced as a status when it replaces the list.
- Directory [error-state-connection/](error-state-connection/error-state-connection-documentation.md) — Error state for a lost server connection with an action to load again.
- Directory [error-state-invitation/](error-state-invitation/error-state-invitation-documentation.md) — Error state for an expired invitation with an action that leads to the login.
- Directory [error-state-not-found/](error-state-not-found/error-state-not-found-documentation.md) — Error state for a missing page (404) with a Link to the start page.
- Directory [footer-default/](footer-default/footer-default-documentation.md) — Footer with three link groups in Footer Content and copyright plus legal links in Footer Meta.
- Directory [footer-social/](footer-social/footer-social-documentation.md) — Footer Default extended by the brand “Deutsche Bahn” with claim, a social media and a language link group.
- Directory [hero/](hero/hero-documentation.md) — Centered Hero of a start page with the main heading and up to two actions.
- Directory [hero-subpage/](hero-subpage/hero-subpage-documentation.md) — Start-aligned Hero of a subpage, lined up with the content below.
- Directory [language-button/](language-button/language-button-documentation.md) — Control Panel button with globe icon and language name; toggles between English and German.
- Directory [language-button-short/](language-button-short/language-button-short-documentation.md) — Control Panel button with the language code (EN, DE) for tight space; toggles the language.
- Directory [login-dialog/](login-dialog/login-dialog-documentation.md) — Login form in a Dialog above the current page.
- Directory [login-split/](login-split/login-split-documentation.md) — Login page with an image in the left third and the centered form beside it.
- Directory [menu-action/](menu-action/menu-action-documentation.md) — Button that names the action and opens a menu with its variants.
- Directory [menu-context/](menu-context/menu-context-documentation.md) — Icon-only button that opens the actions of an item; Delete is filled critical behind a divider.
- Directory [menu-language/](menu-language/menu-language-documentation.md) — Language menu; the current language is marked with a check icon, each language written in its own language.
- Directory [menu-notifications/](menu-notifications/menu-notifications-documentation.md) — Notification panel with heading, “Mark all as read” and dismissible notifications.
- Directory [menu-split/](menu-split/menu-split-documentation.md) — Split button: the main button runs the default action, the icon-only button opens the variants.
- Directory [menu-user/](menu-user/menu-user-documentation.md) — User menu with the name of the signed-in person and a filled critical Sign out behind a divider.
- Directory [page-content/](page-content/page-content-documentation.md) — Content page: Control Panel on top, sections, Footer in the End Slot of the Shell Content.
- Directory [page-dashboard/](page-dashboard/page-dashboard-documentation.md) — B2B dashboard: left Sub Navigation, full-width content with page actions, key figure Cards and a list of trains.
- Directory [page-documentation/](page-documentation/page-documentation-documentation.md) — Documentation page: Control Panel with the main sections, Sub Navigation with the pages of the current section.
- Directory [page-vertical-navigation/](page-vertical-navigation/page-vertical-navigation-documentation.md) — Page with a collapsible Control Panel on the left in the Drill Down variant.
- Directory [view-switch/](view-switch/view-switch-documentation.md) — Two icon-only toggle buttons in a group; exactly one view is selected.
<!-- resource-bound:index:end -->

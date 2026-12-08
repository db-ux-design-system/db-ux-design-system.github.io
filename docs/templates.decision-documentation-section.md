# templates

Record of how the Templates offering is integrated into the platform documentation.

Status: proposed
Scope: platform documentation of the Templates (branch `feature/templates`)
Question: How should Templates be structured and delivered on the platform so designers and developers can both use them?
Current conclusion: A documentation section `documentation/templates` with an overview page and one page per template family. Every example is a live preview of its React code plus a code block for React, Angular, Vue and HTML with the shared CSS file. The Figma file mirrors the code 1:1 and is linked per example. Parts confirmed by the product owner are marked below; the structure as a whole awaits team review.

Related requirements: [REQ-TEMPLATES-001](../requirements/templates.md#req-templates-001) to [REQ-TEMPLATES-014](../requirements/templates.md#req-templates-014).

## Confirmed by the product owner (2026-12-07)

- Code for React, Angular, Vue and HTML
- No status for Templates: they are copied compositions without an API ([REQ-TEMPLATES-006](../requirements/templates.md#req-templates-006))
- The code is the reference and needs a visualization, Figma mirrors it 1:1 ([REQ-TEMPLATES-007](../requirements/templates.md#req-templates-007), [REQ-TEMPLATES-012](../requirements/templates.md#req-templates-012))
- Home and Products & Services teasers link to the offering
- Every template is documented
- No concept components ([REQ-TEMPLATES-010](../requirements/templates.md#req-templates-010)) and no guidelines on template pages ([REQ-TEMPLATES-011](../requirements/templates.md#req-templates-011))
- Templates are built only from components and Foundation tokens, shown as a dependency visual on the product page ([REQ-TEMPLATES-004](../requirements/templates.md#req-templates-004))
- Preview and code block behavior ([REQ-TEMPLATES-013](../requirements/templates.md#req-templates-013), [REQ-TEMPLATES-014](../requirements/templates.md#req-templates-014))

## Structure

- Navigation: `order: 4.5`, after Patterns. Slug `templates` in both languages, no slug mapping needed
- Overview page `index.mdx` with `navOverview: true`: cards with a live preview of one template per page, chosen by the frontmatter `previewTemplate` of the template page (`TemplatePreviewVisual`). At most 3 columns, at least 20rem per card
- Families as pages (order): Login, Empty State, Error State, Menus, Action Bar, Control Panel Actions, Footer, Content Sections, Page Layouts
- Page sections: Variants (one live example each), FAQ, Related Content. No Structure, Placement or Accessibility sections: templates contain no guidelines, those belong to the components; the live preview and the code show the structure
- Products & Services page: three sections with code visuals: the live Login template, preview plus code of the Dashboard (`DesignCodeVisual`), and the dependency Templates → Components → Foundation (`DesignSystemVisual`, same building blocks as the Scalable Approach visual of For Product Management)

## Preview

- One folder per example in `content/templates/<id>/`. The React file is the single rendered source. The HTML file is generated from it at build time (`renderToStaticMarkup`, formatted with Prettier), so preview, React and HTML cannot drift apart
- Angular and Vue are written by hand. Observation: neither framework is installed in the repo, so these files are not compiled. They are excluded from the type check and ESLint
- Each example renders in its own document `/template-preview/<id>` and is embedded in an iframe. Same pattern as the home page demo, because full pages with a Shell, landmarks and a fixed viewport cannot render inside the documentation page. Observation: the inline Shell example (`ShellExample.tsx`) needs a workaround for the nested `main` landmark, which the iframe avoids
- Scale: pages and sections lay out at 1280 px and are scaled to the stage; Mobile (390 px) keeps the scale of Desktop, so both compare at the same size. Components are never scaled: Desktop is the stage width
- Stage: padding around the iframe, at least 16:9 of its width. Components and sections have a transparent document and sit on the stage color, pages keep their own surface. Mobile adds a second, darker stage surface, so the device width stays visible
- Component stage inside the iframe: 48 px block padding, so a tooltip above or below a trigger at the edge fits. `height` in the meta file is the minimum height including this padding, e.g. room for an open menu
- Horizontal centering of components by script: it measures the visible leaves and buttons, not the layout box (a row Stack fills the full width), and ignores popovers and tooltips, so opening a menu never moves the template. The shift uses `position: relative`; after a shift a `scroll` event on the document makes an open DB Popover reposition. Observation: DB Popover (6.5) repositions on document scroll and on a resize of the document element, not on the window `resize` event
- The preview route is excluded from the navigation, child page overviews, DE fallback routes and the sitemap

## Code block

- Static markup with the classes of DB Select, DB Button and DB Popover plus a script (`template-example.client.ts`). Observation: a React island in the page content sits inside the `client:only` Shell; with an island there, Astro emitted the island bootstrap scripts inside the Shell's slot template, and the whole page stayed empty. The script is loaded by the documentation layout for the same reason
- Framework select and file select, Copy, Download as single file or as ZIP of all files of the framework. The ZIP is written by a small STORE-only encoder (`zip.ts`), no dependency
- Dark in both color modes (`data-mode="dark"`), with line numbers. Collapsed to 240 px and scrollable, "Show more" expands one block at a time
- Attached to the preview card without a gap, one block with a single dividing line
- Larger examples are split into several files per framework, like a project would split them. The Shell, the Control Panel and the Sub Navigation stay in the entry file. Observation: an Angular host element around them breaks the Shell CSS (`.db-shell > * > db-control-panel-desktop`)

## Figma file

- One page `Templates` with one component `✂️ Templates / <Category>` per family. Each template is a plain frame inside its own slot of the sheet (product owner, 2026-12-08). Users insert the sheet, copy the template out of its slot and paste it; they no longer detach the whole sheet and search for the right frame. Observation: a copy from a slot of an inserted sheet is a frame with the library instances inside, without label or sheet. Observation (2026-12-07): 9 sheets on the page, wide sheets wrap at 3072 px
- Naming (product owner, 2026-12-08): the template frame is named after the code id (`login-split`), the slot `COPY THIS: <id>`. The pasted frame then carries the code id into the user's file without emoji or instruction; the instruction sits on the slot, which is not copied. Replaces the earlier frame name `✂️ <title>`
- Templates are not components, neither published nor local: a copied template must not be updated by the library afterwards ([REQ-TEMPLATES-005](../requirements/templates.md#req-templates-005)). A pilot with local template components inside the slots was replaced for this reason
- Unknown: whether copying from a slot works the same in a consumer file that uses the published library; to be checked once after publishing
- Frames only for layout, templates use library instances only, no detached or local components ([REQ-TEMPLATES-012](../requirements/templates.md#req-templates-012))
- The `figmaUrl` in each `<id>.meta.ts` points to the template frame inside the sheet
- Observation: the DB Section in the Figma library has 24 px inline padding, `DBSection spacing="none"` in code has none; the Dashboard content mirrors 16 px in code and 24 px in Figma. A library mismatch, not a template decision

## No concept components

- Observation: the Dashboard example used `DBTable`, which the 6.5 package exports although Table has status concept. It now uses a list of items
- Observation: the Figma sheets used concept components from the library: `List ITEM (Concept)` in all menus, `🧪 Container`, `🧪 Grid`, `🧪 Text (Concept)` and `🧪 Heading (Concept)` in Content Sections. They were replaced with released components (Heading, Paragraph, Text Group, Stack layouts)
- Custom Button has no component page with a status; it ships with the Core Components and has release notes, so it counts as released

## Alternatives

- Figma images (GuidelineExample) as the main visual: replaced. The code is the reference, an image of Figma would show a different reality
- Inline rendering without iframe: rejected for pages. It cannot show a real viewport, and a Shell inside the documentation Shell clashes
- Separate HTML snippets: rejected. Generated HTML stays identical to the rendered React output
- Templates as part of Patterns: rejected. Patterns describe methods across components, Templates are concrete screens
- DB Tabs for the frameworks: replaced by selects, because a framework can have several files
- Scaling components like pages: rejected. A single element became too small to read, and Mobile changed the zoom
- Centering by transform: rejected. A transform becomes the containing block of the fixed-positioned DB Popover and moves it away from its trigger
- Vertical centering by script: rejected. Shifting the template vertically made DB Popover flip above and below its trigger in a loop. Vertical centering comes from the CSS grid of the stage
- Shifting a component so a wide menu fits a narrow preview: abandoned. DB Popover corrects its placement with its own rules (for `bottom-end` it compares the left edge of the trigger with the menu width), so a shift computed for the configured placement made the menu stick out. A larger meta `height` solves the actual case (Notifications on Mobile)

## Open questions

- Unknown: Whether the Angular and Vue snippets should be compiled in CI. This would need both frameworks as dev dependencies
- Observation: Core Components 6.5.0 issues found while building the examples: `DBIcon weight="48"` has no effect, and `.db-heading { text-align: start }` overrides centered Text Groups and Stacks for wrapping headings. Text Spacing also adds the heading margin above the first heading. Both have commented workarounds in the template CSS, to be removed once fixed
- Observation: There is no Menu, Toggle Button or Segmented Button component in 6.5.0. Menus are built from Popover and Buttons, toggles from Buttons with `aria-pressed`. These templates should switch to the components once they exist
- Unknown: Frame "Error State – 405" (63-40551) showed the same content as 404. It is not on the `Templates` page any more; whether it is needed is not clarified

# Templates

Intended behavior of the Templates offering and its documentation section on the platform.

Default requirement status: active

Basis for the active requirements: product owner requests from 2026-12-07 (first: offer Templates alongside Components for Figma and code, with a documentation section; second: snippets for Angular, Vue and HTML, no status, live visualization of the code, link the teasers, document every template). Design source: Figma file [DB UX – Templates](https://www.figma.com/design/Gjnk5xIEDvubKxXlWRKiHo/DB-UX---Templates).

<a id="req-templates-001"></a>

## REQ-TEMPLATES-001 — Templates for design and development

The Design System offers Templates in addition to Components. A Template is a ready-made combination of components for a recurring screen or section. Each documented Template is usable by designers in Figma and by developers as code for React, Angular, Vue and HTML.

<a id="req-templates-002"></a>

## REQ-TEMPLATES-002 — Documentation section

The platform documentation has a Templates section on the same navigation level as Components and Patterns. The section has an overview page, reachable as the first entry of the section navigation. It briefly explains what Templates are and lists all template pages, each with a preview of one of its templates and a short description.

Basis for the overview details: product owner request from 2026-12-07 (overview page with a preview of the individual contents and a short description of what Templates are).

<a id="req-templates-003"></a>

## REQ-TEMPLATES-003 — Bilingual pages

Every template page exists in English and German, like the rest of the documentation. The term "Templates" stays English in German content.

Basis: platform language policy (`docs/language-switch-concept.md`) and the DE terminology in `.kiro/steering/content-formatting.md`.

<a id="req-templates-005"></a>

## REQ-TEMPLATES-005 — Copied, not installed

Templates are compositions that teams copy into their project. They have no package, no fixed API and no update path, so changes to a Template do not reach products through a dependency update.

<a id="req-templates-006"></a>

## REQ-TEMPLATES-006 — No status

Templates have no lifecycle status (concept, beta, stable, deprecated). Status labels apply to components with an API, not to compositions that are copied.

<a id="req-templates-007"></a>

## REQ-TEMPLATES-007 — Live preview of the code

Every code example of a Template shows a rendered preview of exactly that code. The code is the reference for how a Template looks and behaves, and the Figma template mirrors it 1:1 in structure, texts and spacing. A difference caused by the Figma library itself is documented, not copied into the code. The preview can be checked at desktop and mobile width.

Basis for the 1:1 alignment: product owner request from 2026-12-07 (make the Figma templates match the code).

<a id="req-templates-008"></a>

## REQ-TEMPLATES-008 — Complete documentation

Every Template in the Figma file is documented on a template page with code. A frame that is not finished in Figma is documented once it is finished.

<a id="req-templates-009"></a>

## REQ-TEMPLATES-009 — Entry points

The Templates teaser on the home page and the Templates entry under Products & Services link to the offering. The documentation section is reached through the documentation navigation; the Products & Services page has no separate call to action for it (product owner, 2026-12-08: the extra section was too much next to the contact section).

<a id="req-templates-010"></a>

## REQ-TEMPLATES-010 — No concept components

Templates use only components that are available in code, i.e. with status beta or stable. Components with status concept are not used, neither in the code examples nor in the Figma templates, so that every template can be built 1:1 in code. This also applies when the Figma library still labels a component as concept although it is already available in code: use it only once the library version is released, or build the part from released components and text styles.

Basis: product owner request from 2026-12-07. Status per component: frontmatter `status` of the component pages in `content/pages/documentation/components/`.

<a id="req-templates-011"></a>

## REQ-TEMPLATES-011 — No guidelines on template pages

Template pages contain no guidelines, neither on usage nor on accessibility. Guidelines belong to the components they concern and are documented there. A template page shows its variants with live preview and code, a short description of each variant and when to use it, the FAQ and related content.

Basis: product owner request from 2026-12-07.

<a id="req-templates-004"></a>

## REQ-TEMPLATES-004 — Built from existing components only

Templates use only existing components and Foundation tokens and introduce no new visual styles. Layout CSS with tokens is allowed where no component covers the arrangement.

Basis: product owner request from 2026-12-07 (the product page shows that Templates are built from Components and Foundation). Previously proposed.

<a id="req-templates-012"></a>

## REQ-TEMPLATES-012 — Figma templates from library instances

Figma templates are built from instances of the released library components. Frames and groups are used only for layout. Templates contain no detached components and no local look-alikes of library components. A template itself is a plain frame, not a component, and can be copied on its own from the sheet of its family.

Basis: product owner requests from 2026-12-07.

<a id="req-templates-013"></a>

## REQ-TEMPLATES-013 — Complete, stable preview

The preview shows a Template completely: focus outlines, tooltips and open menus are not clipped, at desktop and mobile width. Opening or closing a menu does not move the Template. Components keep their real size; only pages and sections are scaled to fit, and Mobile keeps the scale of Desktop. Desktop and Mobile are visibly distinguishable.

Basis: product owner requests from 2026-12-07.

<a id="req-templates-014"></a>

## REQ-TEMPLATES-014 — Code block

The code of a Template is shown directly below its preview as one block. Users choose the framework and, for Templates with several files, the file. The CSS file is part of every framework. The code can be copied and downloaded as a single file or as an archive with all files of the framework. Long code is collapsed with an option to expand it.

Basis: product owner requests from 2026-12-07.

## Implementation

- Examples (code per framework, preview metadata): `content/templates/`, start at [templates-documentation.md](../content/templates/templates-documentation.md)
- Preview route: `content/pages/template-preview/[id].astro`
- Preview and code tabs: `template/components/TemplateExample/`
- EN pages: `content/pages/documentation/templates/`, DE pages: `content/pages/de/dokumentation/templates/`
- Product page: `content/pages/products-and-services/templates.mdx` and DE counterpart, visuals in `content/pages/products-and-services/_templates/`
- Why it is built this way: [Templates documentation section](../docs/templates.decision-documentation-section.md) — `proposed`

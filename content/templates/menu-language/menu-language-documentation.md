# menu-language
Language menu; the current language is marked with a check icon, each language written in its own language.

The menu is meant for three or more languages and shows five (Deutsch, English, Español, Français, Italiano), matching the Figma slot. For two languages, the Language Button of Control Panel Actions toggles directly. When the list changes, update all three framework files, the Figma slot and `height` together.

- `menu-language.tsx` React entry file and reference. Rendered in `/template-preview/menu-language`; the HTML file of the code block is generated from it
- `menu-language.angular.ts` Angular standalone component, a hand-written mirror of the React file, shown as `menu-language.component.ts`
- `menu-language.vue` Vue single file component, a hand-written mirror of the React file
- `menu-language.css` layout styles for all frameworks: removes the gap between the menu items and places the check icon at the end
- `menu-language.meta.ts` kind `component`, Figma slot `165-1034`, `height` 328 px, `previewProps` `{ defaultOpen: true }`

Shown on the Menus page: [EN](../../pages/documentation/templates/menus.mdx), [DE](../../pages/de/dokumentation/templates/menus.mdx).

<!-- resource-bound:index:start -->
## Navigation

- Parent directory [templates/](../templates-documentation.md)
<!-- resource-bound:index:end -->

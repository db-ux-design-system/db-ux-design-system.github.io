# theme-builder

Record of which palette steps the backgrounds and their interaction states use, so that every theme meets WCAG and every state stays visible but subtle.

Status: accepted
Scope: mapping of the adaptive background and state tokens. Applied to the Theme Builder export for custom colors and to the contrast check (Dev Mode). `@db-ux/core-foundations` adopts it for the built-in colors in a change released together with the Theme Builder (todo K1). Not yet applied to the Figma variables.
Question: Which steps should `bg-basic`, `bg-basic-transparent`, `bg-inverted`, `bg-vibrant` and `origin` use for default, hovered and pressed, so that all text and icon promises hold for any theme and the states differ from default by a similar amount?
Current conclusion: Option 2. Hovered and pressed share one step close to the default. With it, all 18 colors of the DB preset meet every combination in Light Mode and Dark Mode (95 of 95 per color). Accepted by Tobias Oberpaul on 2026-12-18 for the Theme Builder; adoption by the design system team is open.

## Rules

| Combination                                                                                                               | Minimum        |
| ------------------------------------------------------------------------------------------------------------------------- | -------------- |
| `on-bg-basic-emphasis-100/90/80` (text) on `bg-basic-level-1…3` and on `bg-basic-transparent-*` over Level 1, every state | 4.5:1          |
| `on-bg-basic-emphasis-70` (icons) on the same backgrounds                                                                 | 3:1            |
| `on-bg-inverted` on `bg-inverted-contrast-max/high`                                                                       | 4.5:1          |
| `on-bg-inverted` on `bg-inverted-contrast-low` (icons only)                                                               | 3:1            |
| `on-bg-vibrant` on `bg-vibrant`, `on-origin` on `origin`                                                                  | 4.5:1          |
| Hovered or pressed background against its default background                                                              | 1.1:1 to 1.5:1 |

The text and icon minimums come from the Colors guideline (`content/pages/documentation/foundation/colors/index.astro`). The state range was set by the product owner in the same session.

Not a rule: the origin against `bg-basic-level-1`. The origin is always exactly the chosen color; below 3:1 a component needs a border (e.g. `on-bg-basic-emphasis-70`). The contrast check shows it for information only.

## Option 2

Default steps stay as today. Hovered and pressed share one step.

| Background                  | Light: default → hovered/pressed      | Dark: default → hovered/pressed       |
| --------------------------- | ------------------------------------- | ------------------------------------- |
| `bg-basic-level-1`          | 14 → 11                               | 1 → 3                                 |
| `bg-basic-level-2`          | 13 → 11                               | 2 → 4                                 |
| `bg-basic-level-3`          | 12 → 11                               | 3 → 1                                 |
| `bg-basic-transparent-semi` | step 6: 8 % → 16 %                    | step 9: 16 % → 24 %                   |
| `bg-basic-transparent-full` | step 6: 0 % → 16 %                    | step 9: 0 % → 18 %                    |
| `bg-inverted-contrast-max`  | 1 → 3                                 | 12 → 10                               |
| `bg-inverted-contrast-high` | 6 → 5                                 | 9 → 10                                |
| `bg-inverted-contrast-low`  | 7 → 6                                 | 8 → 9                                 |
| `bg-vibrant`                | `vibrant-default` → `vibrant-hovered` | `vibrant-default` → `vibrant-hovered` |
| `origin`                    | generated, pressed = hovered          | generated, pressed = hovered          |

`bg-vibrant` uses the vibrant tokens of the generator instead of palette steps, and `on-bg-vibrant` uses `on-vibrant-default` (black). Changed from steps 9 → 10 by Tobias Oberpaul on 2026-12-18.

- Observation: In the DB preset, black reaches 7.44–14.24:1 on `vibrant-default` and 9.72–12.48:1 on `vibrant-hovered`; hovered lies 1.30–1.32:1 from default. Steps 9 → 10 gave 7.74–7.82:1, 10.41–10.54:1 and 1.34–1.35:1. Both meet the rules; the vibrant tokens are the most colorful form with readable black text (WCAG 4.5:1 and APCA 50), step 9 is only a light palette step.

The steps live in `OPTION2_LEVEL_STEPS`, `OPTION2_INVERTED_STEPS`, `OPTION2_VIBRANT_STEP` and `OPTION2_TRANSPARENT_ALPHA` in `template/components/ThemeBuilder/color/adaptive-tokens.ts`. The export and the contrast check both read them from there. The foreground tokens stay as in `@db-ux/core-foundations` 6.7. The hovered origin comes from the generator, which aims at 1.3:1 (`HOVER_MIN_CONTRAST` in `color/palette-rule.ts`).

## Findings

- Observation: The palette rule fixes the lightness of every step (`LIGHTNESS_STEPS`, CIE L\*). L\* depends only on luminance, and WCAG contrast is computed from luminance. The contrast between two steps is therefore the same for every color, apart from rounding to 8-bit hex (at most about 2 %, measured over 322 palettes) and Grey, whose steps 0 and 14 are pure black and white. A mapping that holds for one theme holds for every theme.
- Observation: With the current mapping of `@db-ux/core-components` 6.7, the new palettes give the same contrasts as the DB theme palettes (within 0.01). The adjusted palette steps did not make the mapping worse.
- Observation: The current mapping already misses the guideline in every theme: `emphasis-80` on `level-3-pressed` (light, 3.76:1), `emphasis-70` there (2.61:1), `emphasis-80` on `level-2-pressed` (dark, 3.74:1) and on the transparent hovered and pressed fills (down to 3.32:1).
- Observation: The current states differ from default by 1.05:1 (basic, light) up to 2.93:1 (`bg-inverted-contrast-low`, hovered). For inverted and vibrant, pressed sits close to default and hovered jumps 3–4 steps.
- Observation: The mapping the Theme Builder uses for custom colors (`adaptive-tokens.ts`, hovered at least 1.5:1) misses more combinations than the current mapping, e.g. `emphasis-80` on `level-3-hovered` 2.81:1.
- Observation: The light basic surfaces span steps 10–14 (L\* 80–98). With today's text steps, a basic background must not be darker than L\* 86.8, so the light basic states cannot exceed 1.11:1 (Level 3) to 1.23:1 (Level 1) with palette steps.

Measured in the contrast check of the Theme Builder (Edge, dev server, DB preset, all 18 colors) and with the WCAG 2.x formula over 322 palettes (12 families of the DB preset, 300 random origins, 10 extreme colors).

## Alternatives

- Current mapping: rejected. It misses text and icon contrasts on pressed and transparent states, and its states range from 1.05:1 to 2.93:1.
- Option 1, foreground one step stronger (`emphasis-80` 6 → 5, `emphasis-70` 7 → 6 in light; `emphasis-90/80/70` one step lighter in dark), backgrounds unchanged: fixes the contrasts but keeps the uneven states and darkens secondary text everywhere.
- Backgrounds only, separate hovered and pressed steps: fixes the contrasts but makes light hovers even less visible and needs `level-3` to turn lighter on interaction.
- Option 2 with pressed copied from hovered for inverted and vibrant: rejected. It kept the large hovered jumps (up to 2.9:1).
- Option 3, option 2 plus `emphasis-80` on step 5 and `emphasis-70` on step 6 in Light Mode, with 24 % (semi) and 20 % (full) transparent fills: meets every rule and makes transparent hovers clearer (up to 1.46:1). Not chosen. Removed from the contrast check, together with the current mapping, once option 2 was accepted.
- An extra lightness between the palette steps (around L\* 87) for a stronger light hover: not pursued. It is not a palette step and would need its own token in code and Figma.

## Consequences

- Pressed is no longer visible as a state of its own on any background.
- Light hovers on basic surfaces stay subtle (1.11–1.23:1). Every state of option 2 lies within 1.1:1 to 1.5:1; the inverted and dark basic states lie between 1.34:1 and 1.46:1, vibrant between 1.30:1 and 1.32:1.
- To take effect, the mapping has to move into `@db-ux/core-foundations` and the Figma variables (collection "Mode"), or the Theme Builder has to export the state tokens of every color and override the mapping of `@db-ux/core-components`.

## Follow-up tasks

The tasks for Components, Figma and the Theme Builder are listed in [`theme-builder.todos.md`](./theme-builder.todos.md) (German).

## Open questions

- Unknown: whether the design system team adopts option 2 for `@db-ux/core-foundations` and Figma. Discussion: [core-team#3632](https://github.com/db-ux-design-system/core-team/issues/3632).
- Unknown: the hovered and pressed variants of the foreground tokens (`emphasis-80-hovered` etc.) and `emphasis-60/50` were not checked.
- Unknown: whether `on-origin` reaches 4.5:1 on the hovered origin for every input color with the generator target of 1.3:1. With 1.5:1 it missed for 17 of 408 random origins.
- The check covers WCAG 2.x only, no APCA, no layered backgrounds except transparent fills over Level 1.

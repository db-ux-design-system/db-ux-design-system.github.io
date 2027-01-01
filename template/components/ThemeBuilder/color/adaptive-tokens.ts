/**
 * Adaptive color tokens.
 *
 * Every color family in the DB UX theme exposes a fixed set of adaptive semantic variables
 * (`--db-<color>-bg-basic-level-1-default`, `--db-<color>-on-bg-basic-emphasis-80-default`, …)
 * on top of its 15 palette steps and its origin/on-origin values. Each one is a
 * `light-dark(...)` reference into the palette steps of the same family, so it follows the
 * color mode.
 *
 * The mapping (which step feeds which variable in light and in dark) is identical for every
 * family and only parameterized by the family key, so a custom or additional family gets the
 * same adaptive set the design system defines for its built-in colors.
 *
 * The mapping is "option 2" (docs/theme-builder.decision-state-mapping.md), which ships together
 * with the same change in `@db-ux/core-foundations` (todo K1):
 * - Default and foreground tokens are the ones of `@db-ux/core-foundations` 6.7.
 * - The backgrounds have one shared step for hovered and pressed, 1.1:1 to 1.5:1 from the
 *   default (`OPTION2_*` below).
 * - `bg-vibrant` and `on-bg-vibrant` point at the vibrant tokens of the generator
 *   (`vibrant-default`, `vibrant-hovered`, `on-vibrant-default`), the most colorful form of the
 *   color with readable black text, the same in light and dark. Not at palette steps.
 * - There is no pressed state of its own. The `-pressed` tokens the components still read are
 *   emitted as a copy of hovered (see `withPressedFallback` in `theme.ts`).
 */

type Steps = { light: number; dark: number };

/** Shared hovered/pressed step per basic level. */
export const OPTION2_LEVEL_STEPS: Record<1 | 2 | 3, Steps> = {
	1: { light: 11, dark: 3 },
	2: { light: 11, dark: 4 },
	3: { light: 11, dark: 1 },
};
/** Shared hovered/pressed step of the inverted backgrounds, close to their default step. */
export const OPTION2_INVERTED_STEPS: Record<'max' | 'high' | 'low', Steps> = {
	max: { light: 3, dark: 10 },
	high: { light: 5, dark: 10 },
	low: { light: 6, dark: 9 },
};
/**
 * Opacity of hovered/pressed transparent fills (light: step 6, dark: step 9). `full` starts
 * from 0 %, so it needs less opacity than `semi` for the same state contrast.
 */
export const OPTION2_TRANSPARENT_ALPHA: Record<'semi' | 'full', Steps> = {
	semi: { light: 0.16, dark: 0.24 },
	full: { light: 0.16, dark: 0.18 },
};

/** Builds `light-dark(var(--db-<color>-<a>), var(--db-<color>-<b>))`. */
const ld = (a: number, b: number) => (color: string) =>
	`light-dark(var(--db-${color}-${a}), var(--db-${color}-${b}))`;
const steps = ({ light, dark }: Steps) => ld(light, dark);
/** Builds `var(--db-<color>-<suffix>)`, e.g. for the vibrant tokens of the generator. */
const token = (suffix: string) => (color: string) => `var(--db-${color}-${suffix})`;

/** Builds a transparent fill from opacities: `light-dark(color-mix(…), color-mix(…))`. */
const mix = (lightAlpha: number, darkAlpha: number) => (color: string) => {
	const transparent = (alpha: number) => Math.round((1 - alpha) * 100);
	return `light-dark(color-mix(in srgb, transparent ${transparent(lightAlpha)}%, var(--db-${color}-6)), color-mix(in srgb, transparent ${transparent(darkAlpha)}%, var(--db-${color}-9)))`;
};
const alphaMix = ({ light, dark }: Steps) => mix(light, dark);

/**
 * Suffix → value factory for every adaptive variable a color family provides, beyond its
 * palette steps and origin/on-origin tokens (those are emitted in buildTheme). The order
 * matches the design system's own output.
 */
export const ADAPTIVE_COLOR_TOKENS: ReadonlyArray<readonly [string, (color: string) => string]> = [
	['on-bg-basic-emphasis-50-default', ld(9, 5)],
	['on-bg-basic-emphasis-60-default', ld(10, 6)],
	['on-bg-basic-emphasis-70-default', ld(7, 8)],
	['on-bg-basic-emphasis-70-hovered', ld(4, 10)],
	['on-bg-basic-emphasis-80-default', ld(6, 9)],
	['on-bg-basic-emphasis-80-hovered', ld(3, 12)],
	['on-bg-basic-emphasis-90-default', ld(4, 10)],
	['on-bg-basic-emphasis-90-hovered', ld(0, 14)],
	['on-bg-basic-emphasis-100-default', ld(1, 12)],
	['on-bg-basic-emphasis-100-hovered', ld(5, 9)],
	['on-bg-inverted-default', ld(14, 3)],
	['on-bg-inverted-hovered', ld(11, 0)],
	['on-bg-vibrant-default', token('on-vibrant-default')],
	['on-bg-vibrant-hovered', token('on-vibrant-default')],
	['bg-basic-level-1-default', ld(14, 1)],
	['bg-basic-level-1-hovered', steps(OPTION2_LEVEL_STEPS[1])],
	['bg-basic-level-2-default', ld(13, 2)],
	['bg-basic-level-2-hovered', steps(OPTION2_LEVEL_STEPS[2])],
	['bg-basic-level-3-default', ld(12, 3)],
	['bg-basic-level-3-hovered', steps(OPTION2_LEVEL_STEPS[3])],
	['bg-basic-transparent-full-default', mix(0, 0)],
	['bg-basic-transparent-semi-default', mix(0.08, 0.16)],
	['bg-basic-transparent-full-hovered', alphaMix(OPTION2_TRANSPARENT_ALPHA.full)],
	['bg-basic-transparent-semi-hovered', alphaMix(OPTION2_TRANSPARENT_ALPHA.semi)],
	['bg-inverted-contrast-max-default', ld(1, 12)],
	['bg-inverted-contrast-max-hovered', steps(OPTION2_INVERTED_STEPS.max)],
	['bg-inverted-contrast-high-default', ld(6, 9)],
	['bg-inverted-contrast-high-hovered', steps(OPTION2_INVERTED_STEPS.high)],
	['bg-inverted-contrast-low-default', ld(7, 8)],
	['bg-inverted-contrast-low-hovered', steps(OPTION2_INVERTED_STEPS.low)],
	['bg-vibrant-default', token('vibrant-default')],
	['bg-vibrant-hovered', token('vibrant-hovered')],
];

/** The adaptive tokens for one color family, as a suffix → value map. */
export const adaptiveTokensFor = (color: string): Record<string, string> =>
	Object.fromEntries(ADAPTIVE_COLOR_TOKENS.map(([suffix, value]) => [suffix, value(color)]));

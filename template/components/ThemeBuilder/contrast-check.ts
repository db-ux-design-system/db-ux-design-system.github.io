/**
 * Contrast check of the generated theme (WCAG 2.x).
 *
 * The combinations are the ones the Colors guideline promises (foundation/colors): text tokens
 * reach 4.5:1 on their backgrounds, icon tokens 3:1. The colors are measured in the preview
 * document instead of being derived from the tokens: a hidden probe gets `data-color` and
 * `data-mode` and reads the computed value of each `--db-adaptive-*` token. So the check shows
 * the real palettes of the theme. The state tokens are set to the accepted mapping (option 2)
 * on the probe, so the check shows that mapping, not the one the components render today.
 */
import { contrast } from './color/palette-rule.ts';
import { ADAPTIVE_COLOR_TOKENS } from './color/adaptive-tokens.ts';

export type Scheme = 'light' | 'dark';

/** WCAG 2.x AA: text 4.5:1, icons and other non-text elements 3:1. */
export const MIN_TEXT = 4.5;
export const MIN_NON_TEXT = 3;
/** Design rule: a hovered or pressed background differs from its default by 1.1:1 to 1.5:1. */
export const STATE_MIN = 1.1;
export const STATE_MAX = 1.5;
export const inStateRange = (ratio: number): boolean => ratio >= STATE_MIN && ratio <= STATE_MAX;

/**
 * `informative` columns are shown but not counted: the origin is always exactly the chosen
 * color, so it does not have to reach 3:1 against the page. Below it, a border is needed.
 */
type Column = { token: string; min: number; informative?: boolean };
/** Every background is painted over `bg-basic-level-1-default`, so transparent fills count. */
type Row = { token: string };

/**
 * The `--db-adaptive-*` declarations of the mapping "option 2" on an element with
 * `data-color=<key>`: the background states of the export (`ADAPTIVE_COLOR_TOKENS`), each
 * hovered value also as pressed, all vibrant tokens, and the hovered origin as pressed. The export already uses
 * them for custom colors; for the colors of the DB theme they follow with
 * `@db-ux/core-foundations` (todo K1), so the check shows that state today.
 */
export const mappingOverrides = (key: string): Record<string, string> => {
	const overrides: Record<string, string> = {};
	for (const [suffix, value] of ADAPTIVE_COLOR_TOKENS) {
		// Vibrant points at the vibrant tokens in every state, not only hovered
		const vibrant = suffix.startsWith('bg-vibrant-') || suffix.startsWith('on-bg-vibrant-');
		if (!vibrant && !(suffix.startsWith('bg-') && suffix.endsWith('-hovered'))) continue;
		overrides[`--db-adaptive-${suffix}`] = value(key);
		if (suffix.endsWith('-hovered')) {
			overrides[`--db-adaptive-${suffix.slice(0, -'hovered'.length)}pressed`] = value(key);
		}
	}
	overrides['--db-adaptive-origin-pressed'] = `var(--db-${key}-origin-hovered)`;
	return overrides;
};

export type ContrastSectionId = 'basic' | 'transparent' | 'inverted' | 'vibrant' | 'origin';

type SectionSpec = {
	id: ContrastSectionId;
	rows: Row[];
	columns: Column[];
	/** Overrides the minimum for single rows, e.g. icons only on `bg-inverted-contrast-low`. */
	rowMin?: (row: string) => number | undefined;
};

const STATES = ['default', 'hovered', 'pressed'] as const;
const withStates = (base: string): Row[] => STATES.map((state) => ({ token: `${base}-${state}` }));

const EMPHASIS: Column[] = [
	{ token: 'on-bg-basic-emphasis-100-default', min: MIN_TEXT },
	{ token: 'on-bg-basic-emphasis-90-default', min: MIN_TEXT },
	{ token: 'on-bg-basic-emphasis-80-default', min: MIN_TEXT },
	{ token: 'on-bg-basic-emphasis-70-default', min: MIN_NON_TEXT },
];

export const CONTRAST_SECTIONS: readonly SectionSpec[] = [
	{
		id: 'basic',
		rows: [1, 2, 3].flatMap((level) => withStates(`bg-basic-level-${level}`)),
		columns: EMPHASIS,
	},
	{
		id: 'transparent',
		rows: ['semi', 'full'].flatMap((kind) => withStates(`bg-basic-transparent-${kind}`)),
		columns: EMPHASIS,
	},
	{
		id: 'inverted',
		rows: ['max', 'high', 'low'].flatMap((level) => withStates(`bg-inverted-contrast-${level}`)),
		columns: [{ token: 'on-bg-inverted-default', min: MIN_TEXT }],
		// Only icons may sit on contrast-low
		rowMin: (row) => (row.startsWith('bg-inverted-contrast-low') ? MIN_NON_TEXT : undefined),
	},
	{
		id: 'vibrant',
		rows: withStates('bg-vibrant'),
		columns: [{ token: 'on-bg-vibrant-default', min: MIN_TEXT }],
	},
	{
		id: 'origin',
		rows: withStates('origin'),
		columns: [
			{ token: 'on-origin-default', min: MIN_TEXT },
			// The origin as a UI element against the page background: informative only. Below 3:1
			// the element needs a border (e.g. on-bg-basic-emphasis-70).
			{ token: 'bg-basic-level-1-default', min: MIN_NON_TEXT, informative: true },
		],
	},
];

export type ContrastCell = {
	fg: string;
	/** Measured colors as hex (transparent fills already painted over their base). */
	fgColor: string;
	bgColor: string;
	ratio: number;
	min: number;
	pass: boolean;
	/** Shown for information, not counted (see `Column.informative`). */
	informative: boolean;
};
/**
 * Where a token points in the palette of its color: a step (`6`), a step with opacity
 * (`6 · 24 %`, transparent fills) or the origin. Undefined when it matches none of them.
 */
export type PaletteRef =
	| { kind: 'step'; step: number; alpha?: number }
	| { kind: 'origin'; state: string }
	| { kind: 'transparent' };

export type ContrastRow = {
	bg: string;
	bgRef?: PaletteRef;
	/** Measured background as hex (transparent fills painted over Level 1). */
	bgColor?: string;
	/** Hovered and pressed rows: contrast of this background against the default one. */
	stateContrast?: number;
	cells: (ContrastCell | undefined)[];
};
export type ContrastSection = {
	id: ContrastSectionId;
	columns: { token: string; ref?: PaletteRef }[];
	rows: ContrastRow[];
};
export type ContrastReport = {
	/** The 15 palette steps of the color in the checked mode, as hex. */
	palette: string[];
	sections: ContrastSection[];
	checked: number;
	failed: number;
};

type Rgba = [number, number, number, number];

/** Parses the computed `color` of the probe: `rgb()`, `rgba()` or `color(srgb …)`. */
const parseColor = (value: string): Rgba | undefined => {
	const rgb = value.match(
		/^rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)(?:\s*[,/]\s*([\d.]+%?))?\s*\)$/,
	);
	if (rgb) {
		const alpha = rgb[4] === undefined ? 1 : parseAlpha(rgb[4]);
		return [Number(rgb[1]), Number(rgb[2]), Number(rgb[3]), alpha];
	}
	const srgb = value.match(
		/^color\(\s*srgb\s+([\d.e+-]+)\s+([\d.e+-]+)\s+([\d.e+-]+)(?:\s*\/\s*([\d.]+%?))?\s*\)$/,
	);
	if (srgb) {
		const alpha = srgb[4] === undefined ? 1 : parseAlpha(srgb[4]);
		return [Number(srgb[1]) * 255, Number(srgb[2]) * 255, Number(srgb[3]) * 255, alpha];
	}
	return undefined;
};
const parseAlpha = (value: string): number =>
	value.endsWith('%') ? Number(value.slice(0, -1)) / 100 : Number(value);

/** Paints a (possibly transparent) color over an opaque base. */
const paint = ([r, g, b, a]: Rgba, base: Rgba): Rgba => [
	r * a + base[0] * (1 - a),
	g * a + base[1] * (1 - a),
	b * a + base[2] * (1 - a),
	1,
];

const toHex = ([r, g, b]: Rgba): string =>
	`#${[r, g, b]
		.map((c) =>
			Math.round(Math.max(0, Math.min(255, c)))
				.toString(16)
				.padStart(2, '0'),
		)
		.join('')}`;

/**
 * Measures every combination of the guideline for one color in one scheme. `doc` is the
 * preview document, which already carries the current theme.
 */
export const measureContrast = (
	doc: Document,
	colorKey: string,
	scheme: Scheme,
): ContrastReport => {
	const container = doc.createElement('div');
	container.dataset.color = colorKey;
	container.dataset.mode = scheme;
	container.setAttribute('aria-hidden', 'true');
	container.style.cssText =
		'position:absolute;inline-size:0;block-size:0;overflow:hidden;visibility:hidden';
	// Inline declarations win over the data-color rule, so option 2 only affects this element
	for (const [name, value] of Object.entries(mappingOverrides(colorKey))) {
		container.style.setProperty(name, value);
	}
	const probe = doc.createElement('span');
	container.append(probe);
	doc.body.append(container);

	const view = doc.defaultView;
	const readVar = (name: string): Rgba | undefined => {
		probe.style.color = `var(${name})`;
		const value = view?.getComputedStyle(probe).color ?? '';
		return parseColor(value);
	};
	const read = (token: string): Rgba | undefined => readVar(`--db-adaptive-${token}`);

	// The palette and origin of the color, to tell which step a token points at
	const steps = Array.from({ length: 15 }, (_, step) => readVar(`--db-${colorKey}-${step}`));
	const origins = STATES.map((state) => [state, read(`origin-${state}`)] as const);
	const same = (a: Rgba, b: Rgba): boolean =>
		Math.abs(a[0] - b[0]) <= 1 && Math.abs(a[1] - b[1]) <= 1 && Math.abs(a[2] - b[2]) <= 1;
	const refOf = (raw: Rgba | undefined, token: string): PaletteRef | undefined => {
		if (!raw) return undefined;
		if (raw[3] === 0) return { kind: 'transparent' };
		const step = steps.findIndex((color) => color && same(color, raw));
		const alpha = raw[3] < 1 ? Math.round(raw[3] * 100) / 100 : undefined;
		// Origin tokens are matched against the origin first, it can equal a step by chance
		if (!token.startsWith('origin-')) {
			if (step >= 0) return { kind: 'step', step, ...(alpha !== undefined ? { alpha } : {}) };
		}
		const origin = origins.find(([, color]) => color && same(color, raw) && raw[3] === color[3]);
		if (origin) return { kind: 'origin', state: origin[0] };
		return step >= 0 ? { kind: 'step', step } : undefined;
	};

	try {
		const base = read('bg-basic-level-1-default');
		const opaqueBase: Rgba = base ? paint(base, [255, 255, 255, 1]) : [255, 255, 255, 1];
		let checked = 0;
		let failed = 0;
		const sections = CONTRAST_SECTIONS.map((section): ContrastSection => {
			const columns = section.columns.map(({ token }) => ({
				token,
				ref: refOf(read(token), token),
			}));
			const rows = section.rows.map((row): ContrastRow => {
				const rawBg = read(row.token);
				const bg = rawBg ? paint(rawBg, opaqueBase) : undefined;
				const cells = section.columns.map((column) => {
					// The non-text origin check only applies to the default state
					if (column.token === 'bg-basic-level-1-default' && !row.token.endsWith('-default')) {
						return undefined;
					}
					const rawFg = read(column.token);
					if (!bg || !rawFg) return undefined;
					const fg = paint(rawFg, bg);
					const fgColor = toHex(fg);
					const bgColor = toHex(bg);
					const ratio = contrast(fgColor, bgColor);
					const min = section.rowMin?.(row.token) ?? column.min;
					const pass = ratio >= min;
					const informative = column.informative === true;
					if (!informative) {
						checked += 1;
						if (!pass) failed += 1;
					}
					return { fg: column.token, fgColor, bgColor, ratio, min, pass, informative };
				});
				return {
					bg: row.token,
					bgRef: refOf(rawBg, row.token),
					bgColor: bg ? toHex(bg) : undefined,
					cells,
				};
			});
			// How far a hovered or pressed background is from its default one (1.1:1 to 1.5:1).
			// A fully transparent default has nothing to compare against on its own, it is
			// measured over Level 1 like the states, so it is included.
			for (const row of rows) {
				const match = row.bg.match(/^(.*)-(hovered|pressed)$/);
				const base = match && rows.find((other) => other.bg === `${match[1]}-default`);
				if (base?.bgColor && row.bgColor) {
					row.stateContrast = contrast(row.bgColor, base.bgColor);
					checked += 1;
					if (!inStateRange(row.stateContrast)) failed += 1;
				}
			}
			return { id: section.id, columns, rows };
		});
		const palette = steps.map((color) => (color ? toHex(paint(color, opaqueBase)) : ''));
		return { palette, sections, checked, failed };
	} finally {
		container.remove();
	}
};

export type PairState = 'default' | 'hovered' | 'pressed';
export type PairResult = {
	state: PairState;
	ratio: number;
	bgColor: string;
	fgColor: string;
	/** Hovered and pressed: contrast of the background against the default one. */
	stateContrast?: number;
};

/**
 * Measures one background token (without state suffix, e.g. `bg-vibrant`) with one content token
 * in its three states, painted over a surface (e.g. `bg-basic-level-1-default`). Used by the
 * playground of the contrast check.
 */
export const measurePair = (
	doc: Document,
	colorKey: string,
	scheme: Scheme,
	background: string,
	content: string,
	surface: string,
): PairResult[] => {
	const container = doc.createElement('div');
	container.dataset.color = colorKey;
	container.dataset.mode = scheme;
	container.setAttribute('aria-hidden', 'true');
	container.style.cssText =
		'position:absolute;inline-size:0;block-size:0;overflow:hidden;visibility:hidden';
	for (const [name, value] of Object.entries(mappingOverrides(colorKey))) {
		container.style.setProperty(name, value);
	}
	const probe = doc.createElement('span');
	container.append(probe);
	doc.body.append(container);
	const read = (token: string): Rgba | undefined => {
		probe.style.color = `var(--db-adaptive-${token})`;
		return parseColor(doc.defaultView?.getComputedStyle(probe).color ?? '');
	};
	try {
		const rawSurface = read(surface);
		const base = rawSurface ? paint(rawSurface, [255, 255, 255, 1]) : ([255, 255, 255, 1] as Rgba);
		const rawFg = read(content);
		const results: PairResult[] = STATES.flatMap((state) => {
			const rawBg = read(`${background}-${state}`);
			if (!rawBg || !rawFg) return [];
			const bg = paint(rawBg, base);
			const fgColor = toHex(paint(rawFg, bg));
			const bgColor = toHex(bg);
			return [{ state, ratio: contrast(fgColor, bgColor), bgColor, fgColor }];
		});
		const initial = results.find((result) => result.state === 'default');
		for (const result of results) {
			if (initial && result !== initial)
				result.stateContrast = contrast(result.bgColor, initial.bgColor);
		}
		return results;
	} finally {
		container.remove();
	}
};

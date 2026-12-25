/**
 * CSS that shows a part of the platform (e.g. the Colors page) with the colors of the DB preset
 * of the Theme Builder instead of the installed `@db-ux/db-theme`.
 *
 * Overriding the palette tokens on a container is not enough: `@db-ux/core-components` derives
 * the adaptive tokens of each color (`--db-<color>-bg-basic-level-1-default`, …) on `:root`, so
 * they would keep the old palette. Their definitions are therefore read from the components'
 * CSS and declared on the container again, next to the generated theme tokens. The derivation
 * differs per color (e.g. vibrant uses other steps), so it is taken over as it is, not rebuilt.
 */
import { buildTheme, colorKeysOf, DEFAULT_CONFIG } from './theme.ts';

/** Escapes every character with a meaning in a regular expression, backslash included. */
const escapeRegExp = (value: string): string => value.replace(/[\\^$.*+?()[\]{}|/-]/g, '\\$&');

/** Reads every `--db-<key>-<adaptive suffix>: …;` declaration of `css`, with nested parentheses. */
const declarationsFor = (css: string, key: string): string[] => {
	const pattern = new RegExp(
		`(?<![\\w-])--db-${escapeRegExp(key)}-((?:bg|on-bg|origin|on-origin)-[a-z0-9-]+)\\s*:\\s*`,
		'g',
	);
	const found = new Map<string, string>();
	for (const match of css.matchAll(pattern)) {
		let index = (match.index ?? 0) + match[0].length;
		let depth = 0;
		const start = index;
		for (; index < css.length; index += 1) {
			const char = css[index];
			if (char === '(') depth += 1;
			else if (char === ')') depth -= 1;
			else if ((char === ';' || char === '}') && depth === 0) break;
		}
		// The first definition wins, later ones are the same rule for other selectors
		if (!found.has(match[1]))
			found.set(match[1], css.slice(start, index).replace(/\s+/g, ' ').trim());
	}
	return [...found].map(([suffix, value]) => `--db-${key}-${suffix}: ${value};`);
};

/**
 * Returns `<selector> { … }` with the tokens of the DB preset and the adaptive tokens of every
 * color, derived the way `@db-ux/core-components` does it. `componentsCss` is the content of
 * `@db-ux/core-components/build/styles/bundle.css`.
 */
export const dbPresetScopeCss = (selector: string, componentsCss: string): string => {
	const { tokens } = buildTheme(DEFAULT_CONFIG);
	const derived = [...colorKeysOf(DEFAULT_CONFIG), 'adaptive'].flatMap((key) =>
		declarationsFor(componentsCss, key),
	);
	// Only colors: radius and fonts of the preset are not part of this view
	const generated = Object.entries(tokens)
		.filter(
			([name]) => !name.startsWith('--db-border-radius-') && !name.startsWith('--db-font-family-'),
		)
		.map(([name, value]) => `${name}: ${value};`);
	// Generated tokens last: for custom colors (Grey, Lilac) the Theme Builder emits its own
	// adaptive set, the components have none for them
	return `${selector} {\n${[...derived, ...generated].join('\n')}\n}`;
};

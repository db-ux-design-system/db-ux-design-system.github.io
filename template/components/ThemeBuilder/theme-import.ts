/**
 * Import of a theme into the Theme Builder, from the ZIP package (or a single JSON file) of
 * either generation:
 *
 * - New builder: `theme.tokens.json` carries the full config in its `$extensions`, so the
 *   theme comes back as it was exported. Exports without it are read from the color tokens.
 * - Old builder: a JSON with the groups `colors` (brand, neutral and the semantic colors),
 *   `additionalColors` (the color families) and `customColors`. Each entry carries an `origin`
 *   hex plus explicit light and dark states.
 *
 * A custom color of the old format that matches a family exactly becomes a semantic color
 * pointing at it; the others become families. From the old format and from plain color tokens
 * only the origin colors are taken over. The
 * builder derives the palette and the hovered state from the origin. Other settings
 * of the current config (radius, fonts, icons, density, mode) stay as they are.
 *
 * Old exports always carry every DB color with the origin of the previous DB theme. When the
 * file still uses such unchanged colors, the result also carries `updated`: the same import
 * with those colors on the current DB theme. The UI asks which of the two to apply.
 */
import { readZip } from './unzip.ts';
import {
	DEFAULT_FAMILIES,
	defaultFamilyFor,
	familyKeyFromName,
	isHex,
	MAIN_COLOR_KEYS,
	sanitizeConfig,
	SEMANTIC_KEYS,
	STATUS_COLOR_KEYS,
	THEME_CONFIG_EXTENSION,
	validateFamilyName,
	type CustomSemantic,
	type FamilyConfig,
	type SemanticKey,
	type ThemeConfig,
} from './theme.ts';

/** Upper limit for the JSON that is read from the package. */
const MAX_JSON_BYTES = 5 * 1024 * 1024;
/** Upper limit for an uploaded file. The packages are well below 1 MB. */
export const MAX_IMPORT_FILE_BYTES = 20 * 1024 * 1024;

export type ThemeImportResult = {
	config: ThemeConfig;
	/** Number of colors that were taken over. */
	imported: number;
	/** Names of colors that could not be taken over. */
	skipped: string[];
	/**
	 * Only when the file uses unchanged colors of the previous DB theme and updating them
	 * changes the result: the import with those colors on the current DB theme. `config` keeps
	 * every origin from the file. `imported` and `skipped` apply to both, an updated color
	 * counts as imported.
	 */
	updated?: ThemeConfig;
};

export type ThemeImportError = 'unreadable' | 'noTheme';

export type ThemeImportOutcome =
	({ ok: true } & ThemeImportResult) | { ok: false; error: ThemeImportError };

type LegacyColor = { origin?: unknown; originDarkDefault?: unknown };
type LegacyGroup = Record<string, LegacyColor | undefined>;
export type LegacyTheme = {
	colors: LegacyGroup;
	additionalColors?: LegacyGroup;
	customColors?: LegacyGroup;
};

/**
 * Families of the old builder that are intentionally not carried over. The design system
 * reduces the greens to one family, so Light Green is dropped without a note and the
 * semantic color that used it (Successful) stays on Green.
 */
const DROPPED_FAMILIES = new Set(['light-green']);

/**
 * Origins of the previous DB theme, per family and per main and status color of the old format.
 * An entry with one of these origins (and no separate dark origin) was never customized, so the
 * update keeps the current DB default for it instead.
 *
 * Sources, all identical: `@db-ux/db-theme` 7.3.1 (`build/styles/_default-properties.scss`,
 * `--db-<key>-origin-light-default`), the old Theme Builder export `DBTheme.json` and the seeded
 * origins of `theme.ts` up to commit 009f3fed. Orange has two: `#f39200` in the DB theme and in
 * the old builder, `#f69400` in the first versions of this builder. Every dark origin of the
 * previous DB theme equals its light origin. Grey and Lilac only exist in this builder.
 */
const PREVIOUS_DB_ORIGINS: Record<string, readonly string[]> = {
	brand: ['#ec0016'],
	neutral: ['#646973'],
	informational: ['#309fd1'],
	successful: ['#63a615'],
	warning: ['#f39200'],
	critical: ['#ec0016'],
	grey: ['#646973'],
	yellow: ['#ffd800'],
	orange: ['#f39200', '#f69400'],
	red: ['#ec0016'],
	burgundy: ['#a9455d'],
	pink: ['#e93e8f'],
	violet: ['#814997'],
	blue: ['#1455c0'],
	cyan: ['#309fd1'],
	turquoise: ['#00a099'],
	green: ['#408335'],
	'light-green': ['#63a615'],
	lilac: ['#aa99ff'],
};

const isRecord = (value: unknown): value is Record<string, unknown> =>
	Boolean(value) && typeof value === 'object' && !Array.isArray(value);

/** A legacy theme has at least a brand color with an origin hex. */
const isLegacyTheme = (value: unknown): value is LegacyTheme =>
	isRecord(value) &&
	isRecord(value.colors) &&
	isRecord(value.colors.brand) &&
	isHex(value.colors.brand.origin);

const group = (value: unknown): LegacyGroup => (isRecord(value) ? (value as LegacyGroup) : {});

const originOf = (color: LegacyColor | undefined): string | undefined =>
	isHex(color?.origin) ? color.origin.toLowerCase() : undefined;

/** The dark origin of a legacy color, when it differs from its light origin. */
const darkOf = (color: LegacyColor | undefined, origin: string): string | undefined =>
	isHex(color?.originDarkDefault) && color.originDarkDefault.toLowerCase() !== origin
		? color.originDarkDefault.toLowerCase()
		: undefined;

/** Whether a legacy entry still has the origin of the previous DB theme (hex compared lowercase). */
const isPreviousDbColor = (key: string, color: LegacyColor | undefined): boolean => {
	const origin = originOf(color);
	return (
		origin !== undefined &&
		(PREVIOUS_DB_ORIGINS[key]?.includes(origin) ?? false) &&
		darkOf(color, origin) === undefined
	);
};

type LegacyMapping = { config: ThemeConfig; imported: number; skipped: string[] };

/**
 * Maps a parsed legacy theme onto the current config.
 *
 * Primary (brand) and Neutral are no colors of their own here but point at a family. They are
 * handed to `sanitizeConfig` in the old `colors` shape, whose migration moves Neutral into
 * Grey and maps Primary onto the family with the same origin (or a new "Primary" family).
 *
 * With `update`, every entry that still has its origin of the previous DB theme
 * (`PREVIOUS_DB_ORIGINS`) keeps the current DB default: the family keeps its seeded origin,
 * Primary and Neutral are not overridden and a status color keeps its default family. Only the
 * customized entries are taken over. Without `update` every origin comes from the file.
 */
const mapLegacy = (legacy: LegacyTheme, current: ThemeConfig, update: boolean): LegacyMapping => {
	let imported = 0;
	const skipped: string[] = [];
	const unchanged = (key: string, color: LegacyColor | undefined) =>
		update && isPreviousDbColor(key, color);

	const colors: Record<string, { origin: string; originDark?: string }> = {};
	for (const key of MAIN_COLOR_KEYS) {
		const origin = originOf(legacy.colors[key]);
		if (!origin) continue;
		imported += 1;
		if (unchanged(key, legacy.colors[key])) continue;
		const originDark = darkOf(legacy.colors[key], origin);
		colors[key] = { origin, ...(originDark ? { originDark } : {}) };
	}

	// Families start from the defaults, so the result does not depend on earlier edits.
	const families: FamilyConfig[] = structuredClone(DEFAULT_FAMILIES);
	// The origin each family has in the file. Status colors and Primary are matched against
	// these, so they still find the family they pointed at when its origin was updated.
	const fileOrigins = new Map<FamilyConfig, string>(
		families.map((family) => [family, family.origin]),
	);
	const setOrigin = (family: FamilyConfig, origin: string, originDark?: string) => {
		family.origin = origin;
		// A new origin defines the ramp, so a fitted hue and saturation are dropped
		family.h = undefined;
		family.s = undefined;
		if (originDark) family.originDark = originDark;
		else delete family.originDark;
	};
	for (const [key, entry] of Object.entries(group(legacy.additionalColors))) {
		const origin = originOf(entry);
		if (!origin || DROPPED_FAMILIES.has(key)) continue;
		const family = families.find((candidate) => candidate.key === key);
		if (!family) {
			skipped.push(key);
			continue;
		}
		imported += 1;
		fileOrigins.set(family, origin);
		if (unchanged(key, entry)) continue;
		setOrigin(family, origin, darkOf(entry, origin));
	}
	// A custom color that is exactly an existing family (same origin, same dark origin) is a
	// meaning, not a new color: it becomes a semantic color pointing at that family. It is
	// compared with the origins the families have now, not with the file: after the update a
	// custom color with an origin of the previous DB theme (e.g. the old Blue) matches no family
	// any more and becomes a family of its own, so it keeps exactly its color.
	const customSemantics: CustomSemantic[] = [];
	for (const [name, entry] of Object.entries(group(legacy.customColors))) {
		const origin = originOf(entry);
		if (!origin) continue;
		if (validateFamilyName(name, [...families, ...customSemantics]) !== undefined) {
			skipped.push(name);
			continue;
		}
		const originDark = darkOf(entry, origin);
		const same = families.find(
			(family) => family.origin === origin && family.originDark === originDark,
		);
		if (same) {
			customSemantics.push({
				key: familyKeyFromName(name),
				name: name.trim().slice(0, 40),
				family: same.key,
			});
			imported += 1;
			continue;
		}
		const family: FamilyConfig = {
			key: familyKeyFromName(name),
			name: name.trim().slice(0, 40),
			builtin: false,
			origin,
			...(originDark ? { originDark } : {}),
			direction: 'auto',
		};
		families.push(family);
		fileOrigins.set(family, origin);
		imported += 1;
	}
	const familyWithFileOrigin = (origin: string | undefined) =>
		families.find((family) => !family.neutral && fileOrigins.get(family) === origin);

	// The status colors are aliases as well. A legacy status color is mapped onto the family
	// with the same origin in the file; without a match the default alias stays. With `update`
	// an unchanged status color keeps its default family. A customized one that uses the origin
	// of another DB family of the previous theme (e.g. Warning on the old Cyan) points at that
	// family and so gets its current origin. Without `update` the file origins are the family
	// origins, so this is the same as matching the families directly.
	const semantic: Partial<Record<SemanticKey, string>> = {};
	for (const key of STATUS_COLOR_KEYS) {
		semantic[key] = unchanged(key, legacy.colors[key])
			? defaultFamilyFor(key, families)
			: (familyWithFileOrigin(originOf(legacy.colors[key]))?.key ??
				defaultFamilyFor(key, families));
	}
	// Primary follows the same rule when its family got the current DB origin: it points at that
	// family instead of becoming a "Primary" family with the old origin. In every other case the
	// migration in `sanitizeConfig` assigns Primary and Neutral.
	const brand = colors.brand;
	const brandFamily = update && brand && !brand.originDark && familyWithFileOrigin(brand.origin);
	if (brandFamily && brandFamily.origin !== brand.origin) {
		delete colors.brand;
		semantic.brand = brandFamily.key;
	}

	return {
		config: sanitizeConfig({
			...current,
			preset: 'custom',
			colors,
			families,
			semantic,
			customSemantics,
		}),
		imported,
		skipped,
	};
};

/**
 * Maps a parsed legacy theme onto the current config, with every origin from the file. When
 * the file uses unchanged colors of the previous DB theme, `updated` carries the variant with
 * those colors on the current DB theme (see `mapLegacy`). It is left out when both variants
 * are the same, e.g. for a fully custom theme.
 */
export const legacyToConfig = (legacy: LegacyTheme, current: ThemeConfig): ThemeImportResult => {
	const kept = mapLegacy(legacy, current, false);
	const { config: updated } = mapLegacy(legacy, current, true);
	return JSON.stringify(updated) === JSON.stringify(kept.config) ? kept : { ...kept, updated };
};

const parseJson = (bytes: Uint8Array): unknown => {
	try {
		return JSON.parse(new TextDecoder('utf-8').decode(bytes));
	} catch {
		return undefined;
	}
};

/** Whether a ZIP entry is a candidate for the theme file (no macOS metadata, no hidden file). */
const isCandidate = (name: string): boolean => {
	const parts = name.split('/');
	const file = parts[parts.length - 1];
	return (
		name.toLowerCase().endsWith('.json') &&
		parts[0] !== '__MACOSX' &&
		!file.startsWith('.') &&
		!name.endsWith('/')
	);
};

type Parsed = { kind: 'config'; config: unknown } | { kind: 'legacy'; legacy: LegacyTheme };

/** The config the new builder embeds in `theme.tokens.json`. */
const embeddedConfig = (value: unknown): unknown => {
	if (!isRecord(value) || !isRecord(value.$extensions)) return undefined;
	const extension = value.$extensions[THEME_CONFIG_EXTENSION];
	return isRecord(extension) && isRecord(extension.config) ? extension.config : undefined;
};

const tokenValue = (node: unknown, path: string[]): unknown => {
	let current = node;
	for (const part of path) {
		if (!isRecord(current)) return undefined;
		current = current[part];
	}
	return isRecord(current) ? current.$value : undefined;
};

/**
 * Reads the color tokens of a `theme.tokens.json` without embedded config (`colors.<key>` with
 * `origin.base` and `origin.dark.default`) and brings them into the shape of the old format.
 */
const tokensToLegacy = (value: unknown): LegacyTheme | undefined => {
	if (!isRecord(value) || !isRecord(value.colors)) return undefined;
	const read = (key: string): LegacyColor | undefined => {
		const origin = tokenValue(value.colors, [key, 'origin', 'base']);
		if (!isHex(origin)) return undefined;
		return {
			origin,
			originDarkDefault: tokenValue(value.colors, [key, 'origin', 'dark', 'default']),
		};
	};
	if (!read('brand')) return undefined;
	const main = new Set<string>(SEMANTIC_KEYS);
	const known = new Set(DEFAULT_FAMILIES.map((family) => family.key));
	const legacy: LegacyTheme = { colors: {}, additionalColors: {}, customColors: {} };
	for (const key of Object.keys(value.colors)) {
		const color = read(key);
		if (!color) continue;
		if (main.has(key)) legacy.colors[key] = color;
		else if (known.has(key)) legacy.additionalColors![key] = color;
		else legacy.customColors![key] = color;
	}
	return legacy;
};

const parseTheme = (value: unknown): Parsed | undefined => {
	const config = embeddedConfig(value);
	if (config) return { kind: 'config', config };
	if (isLegacyTheme(value)) return { kind: 'legacy', legacy: value };
	const fromTokens = tokensToLegacy(value);
	return fromTokens ? { kind: 'legacy', legacy: fromTokens } : undefined;
};

const findTheme = async (file: File): Promise<Parsed | undefined> => {
	const buffer = await file.arrayBuffer();
	if (!file.name.toLowerCase().endsWith('.zip')) {
		return parseTheme(parseJson(new Uint8Array(buffer)));
	}
	// The main file sits closest to the package root; deeper files (StyleDictionary, Utils)
	// are only tried if nothing above matches.
	const entries = readZip(buffer)
		.filter((entry) => isCandidate(entry.name))
		.sort((a, b) => a.name.split('/').length - b.name.split('/').length);
	for (const entry of entries) {
		let parsed: Parsed | undefined;
		try {
			parsed = parseTheme(parseJson(await entry.read(MAX_JSON_BYTES)));
		} catch {
			continue;
		}
		if (parsed) return parsed;
	}
	return undefined;
};

/** Reads a theme package (ZIP, or its JSON file) of the old or new builder and applies it. */
export const importTheme = async (
	file: File,
	current: ThemeConfig,
): Promise<ThemeImportOutcome> => {
	if (file.size > MAX_IMPORT_FILE_BYTES) return { ok: false, error: 'unreadable' };
	try {
		const parsed = await findTheme(file);
		if (!parsed) return { ok: false, error: 'noTheme' };
		if (parsed.kind === 'legacy') return { ok: true, ...legacyToConfig(parsed.legacy, current) };
		// The embedded config is a complete theme, so it replaces the current one
		const config = sanitizeConfig(parsed.config);
		return { ok: true, config, imported: config.families.length, skipped: [] };
	} catch {
		return { ok: false, error: 'unreadable' };
	}
};

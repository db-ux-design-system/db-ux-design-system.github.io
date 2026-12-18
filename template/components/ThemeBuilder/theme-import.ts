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
 * From the old format and from plain color tokens only the origin colors are taken over. The
 * builder derives the palette and the hover and pressed states from the origin. Other settings
 * of the current config (radius, fonts, icons, density, mode) stay as they are.
 */
import { readZip } from './unzip.ts';
import {
	COLOR_KEYS,
	DEFAULT_FAMILIES,
	familyKeyFromName,
	isHex,
	sanitizeConfig,
	semanticFallback,
	SEMANTIC_KEYS,
	THEME_CONFIG_EXTENSION,
	validateFamilyName,
	type ColorConfig,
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
};

export type ThemeImportError = 'unreadable' | 'noTheme';

export type ThemeImportOutcome =
	({ ok: true } & ThemeImportResult) | { ok: false; error: ThemeImportError };

type LegacyColor = { origin?: unknown; originDarkDefault?: unknown };
type LegacyGroup = Record<string, LegacyColor | undefined>;
type LegacyTheme = {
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

/** Maps a parsed legacy theme onto the current config. */
export const legacyToConfig = (legacy: LegacyTheme, current: ThemeConfig): ThemeImportResult => {
	let imported = 0;
	const skipped: string[] = [];

	// Main colors. A separate dark origin is only supported for Primary (brand).
	const colors = { ...current.colors };
	for (const key of ['brand', 'neutral'] as const) {
		const origin = originOf(legacy.colors[key]);
		if (!origin) continue;
		const dark = isHex(legacy.colors[key]?.originDarkDefault)
			? legacy.colors[key]!.originDarkDefault.toLowerCase()
			: undefined;
		const next: ColorConfig = { origin, direction: 'auto' };
		if (key === 'brand' && dark && dark !== origin) next.originDark = dark;
		colors[key] = next;
		imported += 1;
	}

	// Families start from the defaults, so the result does not depend on earlier edits.
	const families: FamilyConfig[] = DEFAULT_FAMILIES.map((family) => ({ ...family }));
	for (const [key, entry] of Object.entries(group(legacy.additionalColors))) {
		const origin = originOf(entry);
		if (!origin || DROPPED_FAMILIES.has(key)) continue;
		const family = families.find((candidate) => candidate.key === key);
		if (!family) {
			// e.g. `light-green`: the key is taken by the design system and has no family here
			skipped.push(key);
			continue;
		}
		if (family.origin !== origin) {
			// A new origin defines the ramp, so the fitted hue and saturation are dropped
			family.origin = origin;
			family.h = undefined;
			family.s = undefined;
		}
		imported += 1;
	}
	for (const [name, entry] of Object.entries(group(legacy.customColors))) {
		const origin = originOf(entry);
		if (!origin) continue;
		if (validateFamilyName(name, families) !== undefined) {
			skipped.push(name);
			continue;
		}
		families.push({
			key: familyKeyFromName(name),
			name: name.trim().slice(0, 40),
			builtin: false,
			origin,
			direction: 'auto',
		});
		imported += 1;
	}

	// Semantic colors are aliases here. A legacy semantic color is mapped onto the family with
	// the same origin; without a match the default alias stays.
	const semantic = {} as Record<SemanticKey, string>;
	for (const key of SEMANTIC_KEYS) {
		const origin = originOf(legacy.colors[key]);
		semantic[key] =
			families.find((family) => family.origin === origin)?.key ?? semanticFallback(key, families);
	}

	return {
		config: sanitizeConfig({ ...current, preset: 'custom', colors, families, semantic }),
		imported,
		skipped,
	};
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
	const main = new Set<string>([...COLOR_KEYS, ...SEMANTIC_KEYS]);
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
		return { ok: true, config, imported: COLOR_KEYS.length + config.families.length, skipped: [] };
	} catch {
		return { ok: false, error: 'unreadable' };
	}
};

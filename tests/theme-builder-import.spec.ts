import { expect, type Page, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import {
	importTheme,
	legacyToConfig,
	type LegacyTheme,
} from '../template/components/ThemeBuilder/theme-import.ts';
import {
	buildTheme,
	DEFAULT_CONFIG,
	DEFAULT_FAMILIES,
	SEMANTIC_DEFAULTS,
	sanitizeConfig,
	toStyleDictionary,
	type ThemeConfig,
} from '../template/components/ThemeBuilder/theme.ts';

// Import of old Theme Builder exports: the Theme Builder asks whether colors of the previous DB
// theme are updated to the current DB theme ("Update") or kept from the file ("Keep").

/** The colors of an old export with only DB defaults, as in `DBTheme.json` of the old builder. */
const previousDbTheme = (): LegacyTheme => {
	const color = (origin: string) => ({ origin, originDarkDefault: origin });
	return {
		colors: {
			neutral: color('#646973'),
			brand: color('#EC0016'),
			informational: color('#309FD1'),
			warning: color('#F39200'),
			successful: color('#63A615'),
			critical: color('#EC0016'),
		},
		additionalColors: {
			yellow: color('#FFD800'),
			orange: color('#F39200'),
			red: color('#EC0016'),
			pink: color('#E93E8F'),
			violet: color('#814997'),
			blue: color('#1455C0'),
			cyan: color('#309FD1'),
			turquoise: color('#00A099'),
			green: color('#408335'),
			'light-green': color('#63a615'),
			burgundy: color('#a9455d'),
		},
		customColors: { lilac: color('#aa99ff') },
	};
};

const origins = (config: ThemeConfig) =>
	Object.fromEntries(config.families.map((family) => [family.key, family.origin]));
const dbOrigins = Object.fromEntries(DEFAULT_FAMILIES.map((family) => [family.key, family.origin]));

test.describe('Theme import of old exports', () => {
	test('Update: an old export with only DB colors results in the DB preset colors', () => {
		const result = legacyToConfig(previousDbTheme(), DEFAULT_CONFIG);
		expect(result.updated).toBeDefined();
		const updated = result.updated!;
		expect(updated.families).toEqual(sanitizeConfig({ families: DEFAULT_FAMILIES }).families);
		expect(origins(updated)).toEqual(dbOrigins);
		expect(updated.semantic).toEqual(SEMANTIC_DEFAULTS);
		expect(updated.customSemantics).toEqual([]);
		// Kept DB colors count as imported, so both variants report the same
		expect(result.imported).toBe(12);
		expect(result.skipped).toEqual(['lilac']);
	});

	test('Keep: an old export with only DB colors keeps every origin from the file', () => {
		const { config } = legacyToConfig(previousDbTheme(), DEFAULT_CONFIG);
		expect(origins(config)).toMatchObject({
			grey: '#646973',
			orange: '#f39200',
			blue: '#1455c0',
			cyan: '#309fd1',
			green: '#408335',
		});
		expect(config.semantic).toEqual({
			brand: 'red',
			neutral: 'grey',
			informational: 'cyan',
			successful: 'green',
			warning: 'orange',
			critical: 'red',
		});
	});

	test('Update: only the customized family and status colors differ from the DB defaults', () => {
		const legacy = previousDbTheme();
		legacy.additionalColors!.pink = { origin: '#ff00aa', originDarkDefault: '#ff00aa' };
		// Customized to the customized Pink and to the old Cyan of the previous DB theme
		legacy.colors.warning = { origin: '#ff00aa', originDarkDefault: '#ff00aa' };
		legacy.colors.successful = { origin: '#309fd1', originDarkDefault: '#309fd1' };
		const updated = legacyToConfig(legacy, DEFAULT_CONFIG).updated!;
		expect(origins(updated)).toEqual({ ...dbOrigins, pink: '#ff00aa' });
		expect(updated.semantic).toEqual({
			...SEMANTIC_DEFAULTS,
			warning: 'pink',
			// Points at Cyan, which now has the current DB origin
			successful: 'cyan',
		});
	});

	test('Update: a customized Primary on an old DB color points at that family', () => {
		const legacy = previousDbTheme();
		legacy.colors.brand = { origin: '#1455c0', originDarkDefault: '#1455c0' };
		const updated = legacyToConfig(legacy, DEFAULT_CONFIG).updated!;
		expect(updated.semantic.brand).toBe('blue');
		expect(updated.families.some((family) => family.key === 'primary')).toBe(false);
	});

	test('custom colors: same behavior as before, an old DB origin stays a color of its own', () => {
		const legacy = previousDbTheme();
		legacy.customColors = {
			'nemo-seatType-fahrrad': { origin: '#1455C0', originDarkDefault: '#1455C0' },
			'nemo-seatType-vip': { origin: '#AA8F00', originDarkDefault: '#AA8F00' },
			'nemo-seatType-ruhe': { origin: '#00658F', originDarkDefault: '#2E9ACB' },
		};
		const result = legacyToConfig(legacy, DEFAULT_CONFIG);
		// Keep: Fahrrad is exactly Blue of the file and becomes a semantic color pointing at it
		expect(result.config.customSemantics).toEqual([
			{ key: 'nemo-seattype-fahrrad', name: 'nemo-seatType-fahrrad', family: 'blue' },
		]);
		expect(origins(result.config)).toMatchObject({
			'nemo-seattype-vip': '#aa8f00',
			'nemo-seattype-ruhe': '#00658f',
		});
		// Update: Blue has the current DB origin, so Fahrrad keeps its color as a family
		const updated = result.updated!;
		expect(updated.customSemantics).toEqual([]);
		expect(origins(updated)).toMatchObject({
			blue: dbOrigins.blue,
			'nemo-seattype-fahrrad': '#1455c0',
			'nemo-seattype-vip': '#aa8f00',
			'nemo-seattype-ruhe': '#00658f',
		});
		expect(updated.families.find((f) => f.key === 'nemo-seattype-ruhe')?.originDark).toBe(
			'#2e9acb',
		);
		// 2 main colors, 10 families (Light Green is dropped) and 3 custom colors
		expect(result.imported).toBe(15);
	});

	test('no question for a fully custom old theme', () => {
		const color = (origin: string) => ({ origin, originDarkDefault: origin });
		const result = legacyToConfig(
			{
				colors: {
					brand: color('#123456'),
					neutral: color('#222222'),
					informational: color('#0000ff'),
				},
				additionalColors: { blue: color('#0000ff') },
				customColors: { mint: color('#00ffaa') },
			},
			DEFAULT_CONFIG,
		);
		expect(result.updated).toBeUndefined();
		expect(result.config.semantic.informational).toBe('blue');
	});
});

test.describe('Theme import of new exports', () => {
	const tokensFile = (config: ThemeConfig, withConfig = true) => {
		const json = JSON.parse(toStyleDictionary(config, buildTheme(config).tokens));
		if (!withConfig) delete json.$extensions;
		return new File([JSON.stringify(json)], 'theme.tokens.json', { type: 'application/json' });
	};

	test('an export with embedded config comes back unchanged and without a question', async () => {
		const config = sanitizeConfig({
			...DEFAULT_CONFIG,
			preset: 'custom',
			families: [
				...DEFAULT_FAMILIES.map((family) =>
					family.key === 'blue' ? { ...family, origin: '#1455c0' } : family,
				),
				{ key: 'mint', name: 'Mint', builtin: false, origin: '#00ffaa', direction: 'auto' },
			],
			semantic: { ...SEMANTIC_DEFAULTS, informational: 'mint' },
			customSemantics: [{ key: 'seat', name: 'Seat', family: 'blue' }],
			radius: 'large',
		});
		const outcome = await importTheme(tokensFile(config), DEFAULT_CONFIG);
		expect(outcome.ok).toBe(true);
		if (!outcome.ok) return;
		expect(outcome.config).toEqual(config);
		expect(outcome.updated).toBeUndefined();
	});

	test('plain color tokens with colors of the previous DB theme ask as well', async () => {
		// Shape of the first exports of this builder (e.g. `db-ux-theme (2).zip`): no embedded
		// config, every color with `origin.base` and `origin.dark.default`
		const token = (value: string) => ({ $type: 'color', $value: value });
		const legacy = previousDbTheme();
		const colors: Record<string, unknown> = {};
		for (const [key, entry] of Object.entries({
			brand: legacy.colors.brand,
			neutral: legacy.colors.neutral,
			...legacy.additionalColors,
			lilac: { origin: '#aa99ff' },
		})) {
			if (key === 'light-green') continue;
			const origin = String(entry?.origin).toLowerCase();
			colors[key] = { origin: { base: token(origin), dark: { default: token(origin) } } };
		}
		colors.informational = {
			origin: { base: token('{colors.blue.origin.base}') },
		};
		const file = new File([JSON.stringify({ colors })], 'theme.tokens.json', {
			type: 'application/json',
		});
		const outcome = await importTheme(file, DEFAULT_CONFIG);
		expect(outcome.ok).toBe(true);
		if (!outcome.ok) return;
		expect(outcome.updated).toBeDefined();
		expect(origins(outcome.updated!)).toEqual(dbOrigins);
		expect(outcome.updated!.semantic).toEqual(SEMANTIC_DEFAULTS);
		expect(origins(outcome.config)).toMatchObject({ blue: '#1455c0', orange: '#f39200' });
	});
});

// The dialog in the page. The helper is copied from navigation-screenshots.spec.ts, because
// importing that file would register its tests.
const waitForDBShell = async (page: Page) => {
	const dbPage = page.locator('.db-shell').first();
	await dbPage.evaluate((element) => {
		element.style.transition = 'none';
	});
	await expect(dbPage).toHaveCSS('opacity', '1');
	await expect(dbPage).not.toHaveAttribute('data-fonts-loaded', 'false');
};

const pages = [
	{
		lang: 'EN',
		path: '/themebuilder',
		title: 'Update the DB theme?',
		update: 'Update',
		keep: 'Keep',
	},
	{
		lang: 'DE',
		path: '/de/themebuilder',
		title: 'DB Theme aktualisieren?',
		update: 'Aktualisieren',
		keep: 'Behalten',
	},
];

const legacyFile = (legacy: LegacyTheme) => ({
	name: 'DBTheme.json',
	mimeType: 'application/json',
	buffer: Buffer.from(JSON.stringify(legacy)),
});

for (const { lang, path, title, update, keep } of pages) {
	test.describe(`Theme Builder import question (${lang})`, () => {
		const question = (page: Page) => page.locator('dialog').filter({ hasText: title });
		const blueHex = (page: Page) => page.locator('#tb-family-blue-hex');
		const open = async (page: Page) => {
			await page.addInitScript(() =>
				window.localStorage.setItem('db-ux-theme-builder:intro-dismissed', 'true'),
			);
			await page.goto(path);
			await waitForDBShell(page);
			await expect(page.locator('.theme-builder')).toBeVisible();
		};
		const upload = (page: Page, legacy: LegacyTheme) =>
			page.locator('.theme-builder input[type="file"]').setInputFiles(legacyFile(legacy));

		test('updates the colors of the previous DB theme', async ({ page }) => {
			await open(page);
			await upload(page, previousDbTheme());
			const dialog = question(page);
			await expect(dialog).toBeVisible();
			expect(await dialog.evaluate((element) => element.matches(':modal'))).toBe(true);
			// Scoped to the dialog: the preview frame has unlabeled inputs that also fail the
			// intro spec, depending on how far the preview has loaded (see report)
			const results = await new AxeBuilder({ page }).include('.tb-import-dialog').analyze();
			expect(results.violations).toEqual([]);
			await dialog.getByRole('button', { name: update }).click();
			await expect(dialog).toBeHidden();
			await expect(blueHex(page)).toHaveValue(dbOrigins.blue);
		});

		test('keeps the colors from the file', async ({ page }) => {
			await open(page);
			await upload(page, previousDbTheme());
			await question(page).getByRole('button', { name: keep }).click();
			await expect(question(page)).toBeHidden();
			await expect(blueHex(page)).toHaveValue('#1455c0');
		});

		test('closing the question cancels the import', async ({ page }) => {
			await open(page);
			await upload(page, previousDbTheme());
			await expect(question(page)).toBeVisible();
			await page.keyboard.press('Escape');
			await expect(question(page)).toBeHidden();
			await expect(blueHex(page)).toHaveValue(dbOrigins.blue);
			await expect(page.locator('#tb-preset')).toHaveValue('db');
		});

		test('does not ask for a fully custom theme', async ({ page }) => {
			await open(page);
			const color = (origin: string) => ({ origin, originDarkDefault: origin });
			await upload(page, {
				colors: { brand: color('#123456') },
				additionalColors: { blue: color('#0000ff') },
			});
			await expect(blueHex(page)).toHaveValue('#0000ff');
			await expect(question(page)).toBeHidden();
		});
	});
}

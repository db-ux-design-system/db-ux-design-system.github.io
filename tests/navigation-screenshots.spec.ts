import { readdirSync } from 'node:fs';
import { test, expect, type Page, type Locator } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import iconDescriptions from '@db-ux/db-theme-icons/build/assets/descriptions.json' with { type: 'json' };

const expectedIconCount = Object.keys(iconDescriptions).length;

type NavigationItem = {
	path?: string;
	children?: NavigationItem[];
};

function collectAllPaths(items: NavigationItem[]): string[] {
	const paths: string[] = [];
	for (const item of items) {
		if (item.path) paths.push(item.path.replace(/\.(mdx?|md)$/, ''));
		if (item.children) paths.push(...collectAllPaths(item.children));
	}
	return paths;
}

const response = await fetch('http://localhost:4321/api/app-navigation.json');
const appNavigation = await response.json();
// These are redirect path, that we don't want to collect in the allPaths object. In case that those become "real" pages, remove them from the `redirectPaths` array
const redirectPaths = ['documentation/extensions', 'documentation/support'];
// Deduplicated: a group with `navOverview: true` gets an "Overview" child with the
// group's own path, so the same page appears twice in the navigation. Two tests with
// the same title make Playwright abort before any test runs.
const allPaths = [...new Set([...collectAllPaths(appNavigation), 'demo-b2b', 'demo-b2c'])].filter(
	(path) => !redirectPaths.includes(path),
);

const pageMasks: Record<string, string> = {
	'about-us': '.avatar-viewer',
};

const getMasks = async (page: Page, path: string): Promise<Locator[]> => {
	const masks: Locator[] = [];

	if (path.startsWith('documentation')) {
		masks.push(...(await page.locator('.db-shell-sub-navigation').all()));
	}
	if (path.startsWith('documentation/components')) {
		masks.push(...(await page.locator('.guideline-example-iframe').all()));
	}
	// Live template previews load lazily in iframes, their timing is not deterministic.
	// The previews themselves are covered by the Axe scan of their own documents below.
	masks.push(...(await page.locator('.template-example-viewport, .template-preview-visual').all()));
	if (pageMasks[path]) {
		masks.push(...(await page.locator(pageMasks[path]).all()));
	}
	return masks;
};

export const waitForDBShell = async (page: Page) => {
	const dbPage = page.locator('.db-shell').first();
	// We wait till db-page fully loaded
	await dbPage.evaluate((element) => {
		element.style.transition = 'none';
	});
	await expect(dbPage).toHaveCSS('opacity', '1');
	await expect(dbPage).not.toHaveAttribute('data-fonts-loaded', 'false');
};

export const setScrollViewport = async (page: Page) => {
	const header = await page.waitForSelector('.db-control-panel-desktop');

	const headerHeight: number = await header.evaluate((node) => Number(node?.scrollHeight ?? 72));
	const shellContent = await page.waitForSelector('.db-shell-content');

	const shellContentHeight: number = await shellContent.evaluate((node) =>
		Number(node?.scrollHeight ?? 2500),
	);

	const width = page.viewportSize()?.width ?? 0;
	const height = headerHeight + shellContentHeight;

	await page.setViewportSize({
		width,
		height,
	});

	expect(page.viewportSize()?.height).toEqual(height);
};

/** localStorage key of the Theme Builder intro dialog, see theme-builder-intro.spec.ts. */
const THEME_BUILDER_INTRO_KEY = 'db-ux-theme-builder:intro-dismissed';

const setupPage = async (page: Page, path: string) => {
	// The Theme Builder opens a modal intro dialog on load. Opted out here, so the screenshot
	// and the Axe scan cover the builder instead of the dialog (the modal makes the rest of the
	// page inert). The key has no effect on other pages.
	await page.addInitScript(
		(key) => window.localStorage.setItem(key, 'true'),
		THEME_BUILDER_INTRO_KEY,
	);
	await page.goto(`/${path}`);
	await page.waitForLoadState('domcontentloaded');
	await waitForDBShell(page);

	// An image without fixed height that is still loading makes the content
	// shorter when setScrollViewport measures it, so the screenshot height
	// flakes (e.g. the migration guides with their many screenshots).
	// Lazy images outside the viewport would never load, so they load now:
	// the full-page screenshot shows them anyway.
	await page.evaluate(() => {
		for (const image of document.querySelectorAll('img[loading="lazy"]')) {
			image.setAttribute('loading', 'eager');
		}
	});
	await page.waitForFunction(
		() => [...document.images].every((image) => image.complete),
		undefined,
		{ polling: 250, timeout: 30_000 },
	);

	// Wait for icons to render before measuring viewport.
	// Icons are `client:only` React buttons that hydrate in bursts, so we wait
	// until every expected `.icon-item` exists rather than sleeping a fixed 10s.
	// Checking against the exact server-rendered count (not "count stopped
	// changing") avoids exiting early during a slow hydration batch.
	if (path === 'documentation/icons') {
		await page.waitForFunction(
			(expected) => document.querySelectorAll('#icon-gallery .icon-item').length >= expected,
			expectedIconCount,
			{ polling: 250, timeout: 30_000 },
		);
	}

	await setScrollViewport(page);
};

test.describe('Navigation Screenshots', () => {
	for (const path of allPaths) {
		test(`${path}`, async ({ page }) => {
			await setupPage(page, path);

			const mask = await getMasks(page, path);

			await expect(page).toHaveScreenshot(`${path.replace(/\//g, '-')}.png`, {
				mask,
				timeout: 10_000,
			});
		});
	}
});

test.describe('Axe Core', () => {
	for (const path of allPaths) {
		test(`${path}`, async ({ page }) => {
			await setupPage(page, path);

			const disabledRules: string[] = [];

			// There is an a11y error inside DBShell implementation
			if (path.startsWith('documentation') || path === 'demo-b2b') {
				disabledRules.push(
					'aria-required-parent',
					'aria-required-children',
					'presentation-role-conflict',
				);
			}

			// There is an a11y error inside Googles model viewer / nested landmark setup
			if (['documentation/components/header', 'about-us'].includes(path)) {
				disabledRules.push('landmark-unique');
			}

			// Header playground embeds a nested <main> via DBShell
			if (path === 'documentation/components/header') {
				disabledRules.push('landmark-main-is-top-level', 'landmark-no-duplicate-main');
			}

			// DBCustomSelect with selectedType="tag" renders the remove button of every
			// tag inside its <summary>, which is a button itself. The nesting comes from
			// the component's markup and there is no property to render tags without
			// those buttons, so a consumer cannot avoid it. Reported as an open finding
			// for the core repository; remove this exception once the component no
			// longer nests them.
			if (path === 'documentation/components/overview') {
				disabledRules.push('nested-interactive');
			}

			// Template previews are separate documents in iframes: a full page template brings
			// its own main, header and headings. Axe would compare them with the landmarks and
			// heading levels of the documentation page around them. They are scanned on their
			// own in "Axe Core – Template previews".
			const accessibilityScanResults = await new AxeBuilder({ page })
				.disableRules([...new Set(disabledRules)])
				.include('html')
				.exclude('.template-example-frame')
				.exclude('.template-preview-visual iframe')
				.analyze();

			expect(accessibilityScanResults.violations).toEqual([]);
		});
	}
});

// One preview document per template example (content/templates/<id>/)
const templateIds = readdirSync(new URL('../content/templates', import.meta.url), {
	withFileTypes: true,
})
	.filter((entry) => entry.isDirectory())
	.map((entry) => entry.name);

test.describe('Axe Core – Template previews', () => {
	for (const id of templateIds) {
		test(`template-preview/${id}`, async ({ page }) => {
			await page.goto(`/template-preview/${id}`, { waitUntil: 'networkidle' });

			// Same Shell exception as for the documentation pages
			const disabledRules = [
				'aria-required-parent',
				'aria-required-children',
				'presentation-role-conflict',
			];
			// Component and section templates are fragments of a page, not a page: they have
			// no h1 and, for sections, no main landmark around them.
			const kind = await page.locator('html').getAttribute('data-template-kind');
			if (kind !== 'page') {
				disabledRules.push('page-has-heading-one', 'landmark-one-main', 'region');
			}

			const accessibilityScanResults = await new AxeBuilder({ page })
				.disableRules(disabledRules)
				.include('html')
				.analyze();

			expect(accessibilityScanResults.violations).toEqual([]);
		});
	}
});

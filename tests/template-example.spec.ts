import { expect, type Locator, type Page, test } from '@playwright/test';

// Functional test of the template examples (TemplateExample.astro and
// template-example.client.ts), no screenshots. The helper is copied from
// navigation-screenshots.spec.ts, because importing that file would register its tests.
const waitForDBShell = async (page: Page) => {
	const dbPage = page.locator('.db-shell').first();
	await dbPage.evaluate((element) => {
		element.style.transition = 'none';
	});
	await expect(dbPage).toHaveCSS('opacity', '1');
	await expect(dbPage).not.toHaveAttribute('data-fonts-loaded', 'false');
};

// The Menus page embeds six examples; the first one is Menu – Action.
const openFirstExample = async (page: Page) => {
	await page.goto('/documentation/templates/menus');
	await waitForDBShell(page);
	const example = page.locator('[data-template-example]').first();
	// The client script marks the code block once it is set up
	await expect(example.locator('.template-code')).toHaveAttribute('data-toggle-ready', 'true');
	return example;
};

const visiblePanel = (example: Locator) => example.locator('.template-code-panel:not([hidden])');

test('names the example and its links', async ({ page }) => {
	const example = await openFirstExample(page);
	await expect(example.locator('figcaption')).toHaveText('Menu – Action');
	await expect(example.getByRole('link', { name: /Open in Figma/ })).toHaveAccessibleName(
		'Open in Figma: Menu – Action (opens in new tab)',
	);
	// Ids stay unique even though every example on the page has the same structure
	const ids = await page
		.locator('[data-template-example] [id]')
		.evaluateAll((elements) => elements.map((element) => element.id));
	expect(new Set(ids).size).toBe(ids.length);
});

test('sets up the previews after a client-side navigation', async ({ page }) => {
	// The ClientRouter swaps document.body: the previews must be set up on the new page too
	await page.goto('/documentation/templates');
	await waitForDBShell(page);
	await page.locator('a[href$="/documentation/templates/menus"]').first().click();
	await page.waitForURL(/\/documentation\/templates\/menus$/);
	const example = page.locator('[data-template-example]').first();
	await expect(example.locator('.template-code')).toHaveAttribute('data-toggle-ready', 'true');
	await expect(example.locator('.template-example-frame')).toHaveAttribute(
		'style',
		/block-size: \d+px/,
	);
});

test('switches between Desktop and Mobile', async ({ page }) => {
	const example = await openFirstExample(page);
	const desktop = example.getByRole('button', { name: 'Desktop' });
	const mobile = example.getByRole('button', { name: 'Mobile' });
	const stage = example.locator('.template-example-viewport');
	const frame = example.locator('.template-example-frame');

	await expect(desktop).toHaveAttribute('aria-pressed', 'true');
	await mobile.click();
	await expect(mobile).toHaveAttribute('aria-pressed', 'true');
	await expect(desktop).toHaveAttribute('aria-pressed', 'false');
	await expect(stage).toHaveAttribute('data-device', 'mobile');
	await expect(frame).toHaveCSS('inline-size', '390px');

	await desktop.click();
	await expect(stage).toHaveAttribute('data-device', 'desktop');
});

test('selects framework and file', async ({ page }) => {
	const example = await openFirstExample(page);
	const panel = visiblePanel(example);
	await expect(panel).toHaveAttribute('data-framework', 'react');
	await expect(panel).toHaveCount(1);

	await example.locator('.template-code-framework').selectOption('vue');
	await expect(panel).toHaveAttribute('data-framework', 'vue');
	// Only the file select of the selected framework is shown
	await expect(example.locator('.template-code-field[data-framework="vue"]')).toBeVisible();
	await expect(example.locator('.template-code-field[data-framework="react"]')).toBeHidden();

	await example.locator('.template-code-framework').selectOption('html');
	await expect(panel).toHaveAttribute('data-file-name', 'menu-action.html');
	// The generated HTML explains what is missing compared to the components
	await expect(panel.locator('.template-code-note')).toBeVisible();

	const fileSelect = example.locator('.template-code-field[data-framework="html"] select');
	await fileSelect.selectOption({ label: 'menu-action.css' });
	await expect(panel).toHaveAttribute('data-file-name', 'menu-action.css');
	await expect(panel.locator('.template-code-note')).toHaveCount(0);
});

test('copies the visible file and restores the button', async ({ page, context }) => {
	await context.grantPermissions(['clipboard-read', 'clipboard-write']);
	const example = await openFirstExample(page);
	const copy = example.locator('.template-code-copy');
	const status = example.locator('.template-code-status');

	// A second click during the confirmation must not keep "Copied" as the label
	await copy.click();
	await copy.click();
	await expect(copy).toHaveText('Copied');
	await expect(status).toHaveText('Copied');
	const copied = await page.evaluate(() => navigator.clipboard.readText());
	const shown = await visiblePanel(example).locator('pre').textContent();
	expect(copied).toBe(shown);

	await expect(copy).toHaveText('Copy', { timeout: 5000 });
	await expect(copy).toHaveAttribute('data-icon', 'copy');
	await expect(status).toHaveText('');
});

test('announces a failed copy', async ({ page }) => {
	const example = await openFirstExample(page);
	await page.evaluate(() => {
		navigator.clipboard.writeText = () => Promise.reject(new Error('denied'));
	});
	const copy = example.locator('.template-code-copy');
	await copy.click();
	await expect(example.locator('.template-code-status')).toHaveText('Copying failed');
	await expect(copy).toHaveText('Copy');
});

test('opens and closes the download menu', async ({ page }) => {
	const example = await openFirstExample(page);
	const trigger = example.locator('.template-code-download-trigger');
	const menu = example.locator('.template-code-download .db-popover-content');

	// Escape closes and returns the focus to the trigger
	await trigger.click();
	await expect(trigger).toHaveAttribute('aria-expanded', 'true');
	await expect(menu).toHaveAttribute('data-open', 'true');
	await menu.getByRole('button', { name: 'This file' }).focus();
	await page.keyboard.press('Escape');
	await expect(trigger).toHaveAttribute('aria-expanded', 'false');
	await expect(trigger).toBeFocused();

	// Leaving the menu with Tab closes it
	await trigger.click();
	await menu.getByRole('button', { name: 'All files (ZIP)' }).focus();
	await page.keyboard.press('Tab');
	await expect(trigger).toHaveAttribute('aria-expanded', 'false');

	// A click outside closes it
	await trigger.click();
	await page.locator('h1').first().click();
	await expect(trigger).toHaveAttribute('aria-expanded', 'false');

	// Downloading the visible file
	await trigger.click();
	const downloadPromise = page.waitForEvent('download');
	await menu.getByRole('button', { name: 'This file' }).click();
	const download = await downloadPromise;
	expect(download.suggestedFilename()).toBe('menu-action.tsx');
	await expect(trigger).toHaveAttribute('aria-expanded', 'false');
});

test('expands and collapses long files', async ({ page }) => {
	const example = await openFirstExample(page);
	const body = example.locator('.template-code-body');
	const toggle = example.locator('.template-code-toggle');

	// The React file of Menu – Action is longer than the collapsed height
	await expect(toggle).toBeVisible();
	await expect(toggle).toHaveText('Show more');
	await toggle.click();
	await expect(body).toHaveAttribute('data-expanded', 'true');
	await expect(toggle).toHaveAttribute('aria-expanded', 'true');
	await expect(toggle).toHaveText('Show less');

	// Only one block is expanded at a time
	const second = page.locator('[data-template-example]').nth(1);
	await second.locator('.template-code-toggle').click();
	await expect(second.locator('.template-code-body')).toHaveAttribute('data-expanded', 'true');
	await expect(body).toHaveAttribute('data-expanded', 'false');
	await expect(toggle).toHaveText('Show more');
});

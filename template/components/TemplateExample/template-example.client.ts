/**
 * Behavior of TemplateExample.astro: scaled preview, viewport switch, framework select, copy.
 *
 * Loaded by the documentation layout, not by the component: the page content renders
 * inside the client:only Shell, where component scripts would not run. Clicks are
 * delegated to the document, the previews are set up once they appear in the DOM.
 *
 * Preview: the iframe gets the width of a real viewport, so the template lays out as it
 * would in a product.
 * - `page` and `section` templates: desktop is 1280 px wide, scaled down with a transform
 *   until it fits the content column. Mobile (390 px) keeps that scale.
 * - `component` templates are not scaled: desktop is the width of the content column,
 *   mobile 390 px.
 * - `page` templates use the fixed viewport height from `data-height`
 * - `component` and `section` templates take the height of their content (same-origin
 *   iframe), at least `data-height` and at least 16:9 of the stage width. The preview
 *   document centers them vertically in that height.
 *
 * Code: selects switch framework and file, the copy button copies the visible file, the
 * download menu saves the visible file or all files of the framework as ZIP.
 */
const VIEWPORT_WIDTH = { desktop: 1280, mobile: 390 } as const;
const MOBILE_PAGE_HEIGHT = 844;
/** Minimum height of the preview stage relative to its width (16:9). */
const MIN_RATIO = 9 / 16;

type Viewport = keyof typeof VIEWPORT_WIDTH;

type Preview = {
	setViewport: (viewport: Viewport) => void;
};

const previews = new WeakMap<HTMLElement, Preview>();

function setupPreview(root: HTMLElement): void {
	if (previews.has(root)) return;

	const stage = root.querySelector<HTMLElement>('.template-example-viewport');
	const frame = root.querySelector<HTMLIFrameElement>('.template-example-frame');
	if (!stage || !frame) return;

	const isPage = root.dataset.kind === 'page';
	const isComponent = root.dataset.kind === 'component';
	// page: viewport height. component and section: minimum height, e.g. for an open menu.
	const configuredHeight = Number(root.dataset.height) || 0;
	const pageHeight = configuredHeight || 800;
	let viewport: Viewport = 'desktop';
	let contentHeight = 0;

	const measure = () => {
		// The content box plus the stage padding, not the body: the stage fills the iframe
		// to center the template, so the body never shrinks below the current frame height.
		const content = frame.contentDocument?.querySelector<HTMLElement>(
			'[data-template-preview-content]',
		);
		const stageInFrame = content?.parentElement;
		if (!content || !stageInFrame) return;
		const style = getComputedStyle(stageInFrame);
		contentHeight = Math.ceil(
			content.getBoundingClientRect().height +
				parseFloat(style.paddingBlockStart) +
				parseFloat(style.paddingBlockEnd),
		);
	};

	const layout = () => {
		// The stage has padding, so its darker background frames every template
		const stageStyle = getComputedStyle(stage);
		const padInline =
			parseFloat(stageStyle.paddingInlineStart) + parseFloat(stageStyle.paddingInlineEnd);
		const padBlock =
			parseFloat(stageStyle.paddingBlockStart) + parseFloat(stageStyle.paddingBlockEnd);
		const available = stage.clientWidth - padInline;
		if (available <= 0) return;
		// Pages and sections need a real desktop width to show their desktop layout, so they
		// are scaled down to the stage. Components are shown at their real size, the desktop
		// viewport is the stage itself. The scale belongs to the template, not to the
		// viewport: Mobile keeps the zoom of Desktop, so both compare at the same size.
		const scale = isComponent ? 1 : Math.min(1, available / VIEWPORT_WIDTH.desktop);
		const width =
			viewport === 'mobile'
				? VIEWPORT_WIDTH.mobile
				: isComponent
					? available
					: VIEWPORT_WIDTH.desktop;
		let height = pageHeight;
		if (isPage && viewport === 'mobile') height = MOBILE_PAGE_HEIGHT;
		// At least 16:9 of the stage width, the template is centered in it.
		const minHeight = Math.ceil((available * MIN_RATIO) / scale);
		if (!isPage) height = Math.max(contentHeight, configuredHeight, minHeight);

		frame.style.inlineSize = `${width}px`;
		frame.style.blockSize = `${height}px`;
		frame.style.transform = scale < 1 ? `scale(${scale})` : '';
		// A transform does not change the layout box, so the stage gets the visual size.
		stage.style.blockSize = `${Math.ceil(height * scale + padBlock)}px`;
		// The layout box is wider than the stage: aligned to the start (see CSS).
		stage.dataset.scaled = String(width > available);
		// Mobile shows the device width as a second surface on the stage (see CSS). Not
		// data-viewport: that attribute marks the viewport buttons for the click handler.
		stage.dataset.device = viewport;
	};

	// Component templates follow the height of the rendered content. The document is
	// same-origin, so its body can be observed directly.
	let contentObserver: ResizeObserver | undefined;
	const observeContent = () => {
		if (isPage) return;
		const content = frame.contentDocument?.querySelector('[data-template-preview-content]');
		if (!content) return;
		contentObserver?.disconnect();
		contentObserver = new ResizeObserver(() => {
			measure();
			layout();
		});
		contentObserver.observe(content);
	};

	frame.addEventListener('load', observeContent);
	if (frame.contentDocument?.readyState === 'complete') observeContent();

	new ResizeObserver(layout).observe(stage);
	layout();

	previews.set(root, {
		setViewport(next) {
			viewport = next;
			// The content height depends on the width: measured again after the resize.
			contentHeight = 0;
			layout();
			window.requestAnimationFrame(() => {
				measure();
				layout();
			});
		},
	});
}

// --- Code block -------------------------------------------------------------------

function visiblePanel(root: Element): HTMLElement | null {
	return root.querySelector<HTMLElement>('.template-code-panel:not([hidden])');
}

function showFile(root: Element, framework: string, file: string): void {
	for (const panel of root.querySelectorAll<HTMLElement>('.template-code-panel')) {
		panel.hidden = panel.dataset.framework !== framework || panel.dataset.file !== file;
	}
	updateToggle(root);
}

/** Shows the show more/less toggle only when the visible file is taller than collapsed. */
function updateToggle(root: Element): void {
	const body = root.querySelector<HTMLElement>('.template-code-body');
	const toggle = root.querySelector<HTMLElement>('.template-code-toggle');
	const pre = visiblePanel(root)?.querySelector('pre');
	if (!body || !toggle || !pre) return;
	const expanded = body.dataset.expanded === 'true';
	// Measured collapsed, the expanded height says nothing about the overflow
	body.dataset.expanded = 'false';
	const overflowing = pre.scrollHeight > pre.clientHeight + 1;
	body.dataset.expanded = String(expanded && overflowing);
	body.dataset.overflowing = String(overflowing);
	toggle.hidden = !overflowing;
	setToggle(toggle, expanded && overflowing);
}

function setToggle(toggle: HTMLElement, expanded: boolean): void {
	toggle.setAttribute('aria-expanded', String(expanded));
	toggle.dataset.icon = expanded ? 'chevron_up' : 'chevron_down';
	toggle.textContent = (expanded ? toggle.dataset.lessLabel : toggle.dataset.moreLabel) ?? '';
}

function toggleCode(toggle: HTMLElement): void {
	const body = toggle.closest<HTMLElement>('.template-code-body');
	if (!body) return;
	const expanded = body.dataset.expanded !== 'true';
	if (expanded) {
		// Only one code block is expanded at a time. Collapsing blocks above would move this
		// one up, so its position on screen is kept.
		const top = body.getBoundingClientRect().top;
		for (const other of document.querySelectorAll<HTMLElement>(
			'.template-code-body[data-expanded="true"]',
		)) {
			if (other === body) continue;
			other.dataset.expanded = 'false';
			const otherToggle = other.querySelector<HTMLElement>('.template-code-toggle');
			if (otherToggle) setToggle(otherToggle, false);
		}
		const delta = body.getBoundingClientRect().top - top;
		if (delta) {
			// The documentation scrolls in its main content area, not in the window
			let scroller: Element | null = body.parentElement;
			while (scroller && !/(auto|scroll)/.test(getComputedStyle(scroller).overflowY)) {
				scroller = scroller.parentElement;
			}
			(scroller ?? document.scrollingElement)?.scrollBy({ top: delta, behavior: 'instant' });
		}
	}
	body.dataset.expanded = String(expanded);
	setToggle(toggle, expanded);
	// Collapsing scrolls back to the start of the code, so the toggle stays in view
	if (!expanded) body.scrollIntoView({ block: 'nearest' });
}

function selectFramework(select: HTMLSelectElement): void {
	const root = select.closest('.template-code');
	if (!root) return;
	const framework = select.value;
	let file = '0';
	for (const field of root.querySelectorAll<HTMLElement>('.template-code-field[data-framework]')) {
		const active = field.dataset.framework === framework;
		field.hidden = !active;
		const fileSelect = field.querySelector('select');
		if (active && fileSelect) file = fileSelect.value;
	}
	showFile(root, framework, file);
}

function selectFile(select: HTMLSelectElement): void {
	const root = select.closest('.template-code');
	const framework = select.closest<HTMLElement>('[data-framework]')?.dataset.framework;
	if (root && framework) showFile(root, framework, select.value);
}

const confirmationTimers = new WeakMap<HTMLElement, number>();

/** Announces a short message in the status region and clears it after 2 s. */
function announce(root: HTMLElement, message: string): void {
	const status = root.querySelector('.template-code-status');
	if (!status) return;
	status.textContent = message;
	window.setTimeout(() => {
		if (status.textContent === message) status.textContent = '';
	}, 2000);
}

/** Announces a short confirmation and shows it on the button for 2 s. */
function showConfirmation(root: HTMLElement, button: HTMLElement, label: string): void {
	// The original label and icon are stored once, so a second click within the 2 s does
	// not take over the confirmation as the label to restore.
	button.dataset.label ??= button.textContent ?? '';
	button.dataset.restoreIcon ??= button.dataset.icon ?? '';
	button.textContent = label;
	button.dataset.icon = 'check';
	announce(root, label);
	window.clearTimeout(confirmationTimers.get(button));
	confirmationTimers.set(
		button,
		window.setTimeout(() => {
			button.textContent = button.dataset.label ?? '';
			button.dataset.icon = button.dataset.restoreIcon ?? '';
		}, 2000),
	);
}

async function copyCode(button: HTMLElement): Promise<void> {
	const root = button.closest<HTMLElement>('.template-code');
	if (!root) return;
	const code = visiblePanel(root)?.querySelector('pre')?.textContent ?? '';
	try {
		await navigator.clipboard.writeText(code);
	} catch {
		// Without the message, users would not know that nothing was copied
		announce(root, root.dataset.copyFailedLabel ?? '');
		return;
	}
	showConfirmation(root, button, root.dataset.copiedLabel ?? '');
}

function save(blob: Blob, name: string): void {
	const url = URL.createObjectURL(blob);
	const link = document.createElement('a');
	link.href = url;
	link.download = name;
	link.click();
	window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function setDownloadMenu(root: Element, open: boolean): void {
	const trigger = root.querySelector<HTMLElement>('.template-code-download-trigger');
	const menu = root.querySelector<HTMLElement>('.template-code-download > .db-popover-content');
	if (!trigger || !menu) return;
	trigger.setAttribute('aria-expanded', String(open));
	menu.dataset.open = String(open);
}

function closeDownloadMenus(except?: Element | null): void {
	for (const root of document.querySelectorAll('.template-code')) {
		if (root !== except) setDownloadMenu(root, false);
	}
}

function download(root: HTMLElement, scope: 'file' | 'all'): void {
	const panel = visiblePanel(root);
	if (!panel) return;
	const trigger = root.querySelector<HTMLElement>('.template-code-download-trigger');
	setDownloadMenu(root, false);
	trigger?.focus();
	if (scope === 'file') {
		const code = panel.querySelector('pre')?.textContent ?? '';
		save(new Blob([code], { type: 'text/plain' }), panel.dataset.fileName ?? 'code.txt');
	} else {
		const framework = panel.dataset.framework ?? '';
		const id = root.dataset.templateId ?? 'template';
		const entries = [
			...root.querySelectorAll<HTMLElement>(`.template-code-panel[data-framework="${framework}"]`),
		].map((filePanel) => ({
			name: `${id}/${filePanel.dataset.fileName ?? ''}`,
			content: filePanel.querySelector('pre')?.textContent ?? '',
		}));
		void import('./zip').then(({ createZip }) =>
			save(createZip(entries), `${id}-${framework}.zip`),
		);
	}
	if (trigger) showConfirmation(root, trigger, root.dataset.downloadedLabel ?? '');
}

function onClick(event: MouseEvent): void {
	const target = event.target as HTMLElement | null;
	if (!target) return;

	const viewportButton = target.closest<HTMLElement>('[data-template-example] [data-viewport]');
	if (viewportButton) {
		const root = viewportButton.closest<HTMLElement>('[data-template-example]');
		if (!root) return;
		for (const other of root.querySelectorAll('[data-viewport]')) {
			other.setAttribute('aria-pressed', String(other === viewportButton));
		}
		previews.get(root)?.setViewport(viewportButton.dataset.viewport as Viewport);
		return;
	}

	const root = target.closest<HTMLElement>('.template-code');
	// A click anywhere else closes an open download menu
	closeDownloadMenus(target.closest('.template-code-download') ? root : null);
	if (!root) return;

	const toggle = target.closest<HTMLElement>('.template-code-toggle');
	if (toggle) {
		toggleCode(toggle);
		return;
	}

	const copy = target.closest<HTMLElement>('.template-code-copy');
	if (copy) {
		void copyCode(copy);
		return;
	}

	if (target.closest('.template-code-download-trigger')) {
		const open = root
			.querySelector('.template-code-download-trigger')
			?.getAttribute('aria-expanded');
		setDownloadMenu(root, open !== 'true');
		return;
	}

	const item = target.closest<HTMLElement>('[data-download]');
	if (item) download(root, item.dataset.download === 'all' ? 'all' : 'file');
}

function onChange(event: Event): void {
	const select = event.target as HTMLSelectElement | null;
	if (select?.classList.contains('template-code-framework')) selectFramework(select);
	else if (select?.classList.contains('template-code-file')) selectFile(select);
}

// Escape closes the download menu and returns the focus to its trigger
function onKeyDown(event: KeyboardEvent): void {
	if (event.key !== 'Escape') return;
	const root = (event.target as HTMLElement | null)?.closest('.template-code');
	const trigger = root?.querySelector<HTMLElement>('.template-code-download-trigger');
	if (!root || trigger?.getAttribute('aria-expanded') !== 'true') return;
	setDownloadMenu(root, false);
	trigger.focus();
}

// The download menu also closes when the focus leaves it, e.g. with Tab
function onFocusOut(event: FocusEvent): void {
	const download = (event.target as HTMLElement | null)?.closest('.template-code-download');
	if (!download || download.contains(event.relatedTarget as Node | null)) return;
	const root = download.closest('.template-code');
	if (root) setDownloadMenu(root, false);
}

let started = false;

export function initTemplateExamples(): void {
	if (started) return;
	started = true;
	document.addEventListener('click', onClick);
	document.addEventListener('change', onChange);
	document.addEventListener('keydown', onKeyDown);
	document.addEventListener('focusout', onFocusOut);
	const scan = () =>
		document.querySelectorAll<HTMLElement>('[data-template-example]').forEach((root) => {
			setupPreview(root);
			const code = root.querySelector<HTMLElement>('.template-code');
			if (code && !code.dataset.toggleReady) {
				code.dataset.toggleReady = 'true';
				updateToggle(code);
			}
		});
	// The Shell mounts the content after this script ran. Mutations come in bursts
	// (tooltips, popovers, Shell), so they are scanned at most once per frame instead of once
	// per mutation batch.
	let scheduled = false;
	const observer = new MutationObserver(() => {
		if (scheduled) return;
		scheduled = true;
		window.requestAnimationFrame(() => {
			scheduled = false;
			scan();
		});
	});
	// The ClientRouter replaces document.body on every navigation: an observer on the old
	// body would never see the new previews. So it observes the current body on every page
	// start. The document listeners above survive the swap.
	const start = () => {
		observer.disconnect();
		observer.observe(document.body, { childList: true, subtree: true });
		scan();
	};
	document.addEventListener('astro:page-load', start);
	start();
}

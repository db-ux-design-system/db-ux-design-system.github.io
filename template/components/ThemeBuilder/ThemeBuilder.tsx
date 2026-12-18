import {
	type CSSProperties,
	type ReactElement,
	type ReactNode,
	useCallback,
	useEffect,
	useMemo,
	useRef,
	useState,
} from 'react';
import { createPortal } from 'react-dom';
import {
	DBAccordion,
	DBAccordionItem,
	DBBadge,
	DBButton,
	DBCheckbox,
	DBDialog,
	DBDialogFooter,
	DBDialogHeader,
	DBDrawer,
	DBDrawerHeader,
	DBInfotext,
	DBInput,
	DBNotification,
	DBLink,
	DBSelect,
	DBStack,
	DBSwitch,
	DBTabItem,
	DBTabList,
	DBTabs,
	DBTooltip,
} from '@db-ux/react-core-components';
import {
	applyPreset,
	buildTheme,
	DEFAULT_CONFIG,
	familyKeyFromName,
	defaultFamilyFor,
	SEMANTIC_KEYS,
	validateFamilyName,
	FONTS,
	ICON_LIBRARIES,
	isHex,
	LEGACY_GREEN_KEY,
	legacyGreenTarget,
	NEUTRAL_RAMP_SATURATION,
	PRESETS,
	RADII,
	shuffleConfig,
	toFontsCss,
	toLegacyCss,
	toReadme,
	toStyleDictionary,
	toThemeCss,
	type ColorConfig,
	type FamilyConfig,
	type CustomSemantic,
	type FamilyKey,
	type SemanticKey,
	type Preset,
	type ThemeConfig,
} from './theme.ts';
import { hsluvOf, type ColorMode } from './color/palette-rule.ts';
import {
	asView,
	createPreviewHash,
	PREVIEW_MESSAGE_TYPE,
	PREVIEW_VIEWS,
	type PreviewMessage,
	type PreviewView,
} from './preview-runtime.ts';
import { configFromUrl, shareSearchParams, storePreset } from './preset-store.ts';
import { createZip } from './zip.ts';
import { importTheme, type ThemeImportResult } from './theme-import.ts';
import {
	inStateRange,
	mappingOverrides,
	measureContrast,
	measurePair,
	type PairResult,
	type ContrastReport,
	type PaletteRef,
	type Scheme,
} from './contrast-check.ts';
import {
	themeBuilderMessages,
	type ThemeBuilderLang,
	type ThemeBuilderMessages,
} from './messages.ts';
import './ThemeBuilder.css';

type Props = {
	lang?: ThemeBuilderLang;
};

/** The files that make up the downloaded ZIP, selectable in the code dialog. */
type CodeFileKey =
	'theme.css' | 'theme.legacy.css' | 'theme.fonts.css' | 'theme.tokens.json' | 'README.md';

/** Same breakpoint as the CSS: below it the settings panel lives in a drawer. */
const COMPACT_QUERY = '(width < 64em)';

/** Tracks a media query; the builder renders client-only, so window is available. */
const useMediaQuery = (query: string): boolean => {
	const [matches, setMatches] = useState(() => window.matchMedia(query).matches);
	useEffect(() => {
		const list = window.matchMedia(query);
		const onChange = () => setMatches(list.matches);
		onChange();
		list.addEventListener('change', onChange);
		return () => list.removeEventListener('change', onChange);
	}, [query]);
	return matches;
};

/** The sections of the settings panel; one is open at a time. */
type SettingsSection = 'semantic' | 'families' | 'shape';

/** The ZIP files in display order, with a short label for the file select. */
const CODE_FILE_ORDER: readonly CodeFileKey[] = [
	'theme.css',
	'theme.legacy.css',
	'theme.fonts.css',
	'theme.tokens.json',
	'README.md',
];
const CODE_FILE_LABELS: Record<CodeFileKey, string> = {
	'theme.css': 'theme.css',
	'theme.legacy.css': 'theme.legacy.css',
	'theme.fonts.css': 'theme.fonts.css',
	'theme.tokens.json': 'theme.tokens.json',
	'README.md': 'README.md',
};

const SITE_MODE_KEY = 'db-ux-mode';

const getInitialConfig = (): ThemeConfig => {
	const fromUrl = configFromUrl();
	if (fromUrl) return fromUrl;
	// Guarded: where storage is blocked (private mode, hardened settings) this read throws,
	// and since it runs in the useState initializer that would stop the builder from mounting.
	let siteMode: string | null = null;
	try {
		siteMode = window.localStorage.getItem(SITE_MODE_KEY);
	} catch {
		// ignore: fall back to the default mode
	}
	return { ...DEFAULT_CONFIG, mode: siteMode === 'dark' ? 'dark' : 'light' };
};

/** Opens a specific preview tab from the URL, e.g. `?view=components`; defaults to modules. */
const getInitialView = (): PreviewView =>
	asView(new URLSearchParams(window.location.search).get('view'));

const formatNumber = (value: number, lang: ThemeBuilderLang, digits = 2): string =>
	value.toLocaleString(lang, { minimumFractionDigits: digits, maximumFractionDigits: digits });

/** Native select based on DBSelect with typed options. */
function SelectField<T extends string>({
	id,
	label,
	value,
	options,
	onChange,
	showLabel,
}: {
	id: string;
	label: string;
	value: T;
	options: readonly { value: T; label: string }[];
	onChange: (value: T) => void;
	/** `false` hides the label visually; it stays the accessible name. */
	showLabel?: boolean;
}) {
	return (
		// eslint-disable-next-line db-ux/select-requires-options
		<DBSelect
			id={id}
			label={label}
			showLabel={showLabel}
			value={value}
			onChange={(event) => onChange(event.target.value as T)}
		>
			{options.map((option) => (
				<option key={option.value} value={option.value}>
					{option.label}
				</option>
			))}
		</DBSelect>
	);
}

/**
 * Seeded families (built-in and the default custom Lilac) use their translated name; a
 * family the user added or renamed uses the name stored in the config.
 */
const familyLabel = (family: FamilyConfig, m: ThemeBuilderMessages): string =>
	m.familyNames[family.key as keyof ThemeBuilderMessages['familyNames']] ?? family.name;

/** Semantic colors pick one of the color families; the ramp shows the chosen family. */
function SemanticField({
	id,
	label,
	family,
	families,
	palette,
	m,
	onChange,
	actions,
}: {
	id: string;
	label: string;
	family: FamilyKey;
	families: FamilyConfig[];
	palette: string[];
	m: ThemeBuilderMessages;
	onChange: (family: FamilyKey) => void;
	/** Buttons inside the select at its end, shown on hover (added semantic colors). */
	actions?: ReactNode[];
}) {
	const select = (
		<SelectField
			id={`tb-semantic-${id}`}
			label={label}
			value={family}
			options={families.map((item) => ({ value: item.key, label: familyLabel(item, m) }))}
			onChange={onChange}
		/>
	);
	return (
		<div className="tb-color-field">
			{actions && actions.length > 0 ? (
				<div
					className="tb-color-row tb-color-row-actions tb-select-row"
					style={{ '--tb-action-count': actions.length } as CSSProperties}
				>
					{select}
					<div className="tb-color-actions">{actions}</div>
				</div>
			) : (
				select
			)}
			<ol className="tb-ramp" aria-hidden="true">
				{palette.map((value, index) => (
					<li key={index} style={{ backgroundColor: value }} title={`${index}: ${value}`} />
				))}
			</ol>
		</div>
	);
}

/** localStorage key that hides the intro dialog once the user opted out. */
const INTRO_DISMISSED_KEY = 'db-ux-theme-builder:intro-dismissed';

/**
 * Dev Mode shows the tools for working on the design system itself (contrast check, mapping
 * options). It is toggled with Shift + ⌘ + D (macOS) or Shift + Ctrl + D and kept per device.
 */
const DEV_MODE_KEY = 'db-ux-theme-builder:dev-mode';

const readDevMode = (): boolean => {
	try {
		return window.localStorage.getItem(DEV_MODE_KEY) === 'true';
	} catch {
		return false;
	}
};

const isDevModeShortcut = (event: KeyboardEvent): boolean =>
	event.shiftKey && (event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'd';

/** Reads the opt-out. Storage can be blocked (private mode), so a failed read shows the intro. */
const isIntroDismissed = (): boolean => {
	try {
		return window.localStorage.getItem(INTRO_DISMISSED_KEY) === 'true';
	} catch {
		return false;
	}
};

/**
 * Short introduction shown when the builder opens, with a link to the Learn article. With
 * "Do not show again" checked, closing it by any means (button, close icon, Escape) stores the
 * opt-out, so it does not open again on this device.
 */
function IntroDialog({
	m,
	learnHref,
	onClosed,
}: {
	m: ThemeBuilderMessages;
	learnHref: string;
	/** Called after the dialog has closed. */
	onClosed?: () => void;
}) {
	const [open, setOpen] = useState(() => !isIntroDismissed());
	const [dismiss, setDismiss] = useState(false);

	const close = () => {
		if (dismiss) {
			try {
				window.localStorage.setItem(INTRO_DISMISSED_KEY, 'true');
			} catch {
				// ignore: without storage the intro simply shows again next time
			}
		}
		setOpen(false);
		onClosed?.();
	};

	return (
		<DBDialog
			open={open}
			onClose={close}
			containerSize="medium"
			header={<DBDialogHeader closeButtonText={m.introClose} text={m.introTitle} />}
			footer={
				<DBDialogFooter className="tb-intro-footer">
					<DBCheckbox
						label={m.introDismiss}
						checked={dismiss}
						onChange={(event) => setDismiss(event.target.checked)}
					/>
					<DBButton wrap={false} variant="brand" type="button" onClick={close}>
						{m.introStart}
					</DBButton>
				</DBDialogFooter>
			}
		>
			<DBStack gap="small">
				<p>{m.introText}</p>
				{/* Wraps on narrow screens; the default nowrap would push the arrow out of the dialog */}
				<DBLink href={learnHref} wrap>
					{m.introLearn}
				</DBLink>
			</DBStack>
		</DBDialog>
	);
}

/**
 * Asked before an import that still uses colors of the previous DB theme: update them to the
 * current DB theme or keep every color from the file. Closing the dialog without a choice
 * cancels the import, the current theme stays as it is.
 */
function ImportUpdateDialog({
	open,
	m,
	onChoose,
	onClose,
}: {
	open: boolean;
	m: ThemeBuilderMessages;
	onChoose: (update: boolean) => void;
	onClose: () => void;
}) {
	return (
		<DBDialog
			open={open}
			onClose={onClose}
			className="tb-import-dialog"
			containerSize="medium"
			header={<DBDialogHeader closeButtonText={m.cancel} text={m.importUpdateTitle} />}
			footer={
				// The labels are long; without wrapping they push the dialog wider than its container
				<DBDialogFooter className="tb-import-footer">
					<DBButton variant="ghost" type="button" onClick={() => onChoose(false)}>
						{m.importUpdateKeep}
					</DBButton>
					<DBButton variant="brand" type="button" onClick={() => onChoose(true)}>
						{m.importUpdateApply}
					</DBButton>
				</DBDialogFooter>
			}
		>
			<p>{m.importUpdateText}</p>
		</DBDialog>
	);
}

/**
 * Light Green is deprecated: it stays for products that still use it and always has exactly the
 * color of its target family (Green, or the family of Successful without Green). Shown read-only
 * with a badge, so it is clear why the color is in the theme.
 */
function LegacyGreenField({
	target,
	palette,
	m,
}: {
	target: FamilyConfig;
	palette: string[];
	m: ThemeBuilderMessages;
}) {
	return (
		<div className="tb-color-field tb-legacy-field">
			{/* Same field as every color, but read-only: Light Green always follows its target */}
			<div className="tb-color-row tb-color-row-actions tb-legacy-row">
				<DBInput
					id="tb-family-light-green-hex"
					label={m.hexLabel(m.legacyGreen)}
					value={target.origin}
					readOnly
					ariaDescribedBy="tb-family-light-green-hint"
					type="text"
				/>
				<span
					className="tb-color-swatch tb-legacy-swatch"
					style={{ backgroundColor: target.origin }}
					aria-hidden="true"
				/>
				<div className="tb-color-actions tb-legacy-badge">
					<DBBadge semantic="critical" size="small">
						{m.deprecated}
					</DBBadge>
				</div>
			</div>
			<ol className="tb-ramp" aria-hidden="true">
				{palette.map((value, index) => (
					<li key={index} style={{ backgroundColor: value }} title={`${index}: ${value}`} />
				))}
			</ol>
			<DBInfotext id="tb-family-light-green-hint" size="small" semantic="informational">
				{m.legacyGreenHint(familyLabel(target, m))}
			</DBInfotext>
		</div>
	);
}

/**
 * Modal dialog to add a custom family or, with `editing`, to change its name and origin.
 * Each family keeps its own color field in the list; the pen button there opens this dialog.
 */
function FamilyDialog({
	open,
	editing,
	taken,
	m,
	onSubmit,
	onClose,
}: {
	open: boolean;
	/** The family that is edited; without it the dialog adds a new one. */
	editing?: FamilyConfig;
	/** Keys in use (families and added semantic colors); a new name must not repeat one. */
	taken: readonly { key: string }[];
	m: ThemeBuilderMessages;
	onSubmit: (name: string, origin: string) => void;
	onClose: () => void;
}) {
	const initialName = editing ? familyLabel(editing, m) : '';
	const initialOrigin = editing?.origin ?? '#2a9d8f';
	const [name, setName] = useState(initialName);
	const [origin, setOrigin] = useState(initialOrigin);
	const [touched, setTouched] = useState(false);

	// Every time the dialog opens it starts from the family (or empty for a new one)
	useEffect(() => {
		if (!open) return;
		setName(initialName);
		setOrigin(initialOrigin);
		setTouched(false);
	}, [open, initialName, initialOrigin]);

	// The family itself is excluded, so keeping or only re-casing its name is valid
	const error = validateFamilyName(
		name,
		taken.filter((item) => item.key !== editing?.key),
	);
	const originValid = isHex(origin);
	const showError = touched && error !== undefined;

	return (
		<DBDialog
			open={open}
			onClose={onClose}
			containerSize="small"
			header={
				<DBDialogHeader closeButtonText={m.cancel} text={editing ? m.editFamily : m.addFamily} />
			}
			footer={
				<DBDialogFooter>
					<DBButton wrap={false} variant="ghost" type="button" onClick={onClose}>
						{m.cancel}
					</DBButton>
					<DBButton
						wrap={false}
						variant="brand"
						type="button"
						disabled={error !== undefined || !originValid}
						onClick={() => {
							onSubmit(name.trim(), origin.toLowerCase());
							onClose();
						}}
					>
						{editing ? m.saveFamily : m.addFamilyButton}
					</DBButton>
				</DBDialogFooter>
			}
		>
			<DBStack gap="small">
				<DBInput
					id="tb-family-name"
					label={m.familyName}
					value={name}
					maxLength={40}
					validation={showError ? 'invalid' : 'no-validation'}
					invalidMessage={error ? m.familyNameErrors[error] : undefined}
					showMessage={false}
					onChange={(event) => {
						setName(event.target.value);
						setTouched(true);
					}}
					type="text"
				/>
				{showError ? (
					<DBInfotext size="small" semantic="critical">
						{m.familyNameErrors[error]}
					</DBInfotext>
				) : null}
				<div className="tb-color-row">
					<DBInput
						id="tb-family-hex"
						label={m.hexLabel(m.familyOrigin)}
						value={origin}
						maxLength={7}
						validation={originValid ? 'no-validation' : 'invalid'}
						invalidMessage={m.hexInvalid}
						showMessage={false}
						onChange={(event) => setOrigin(event.target.value.trim())}
						type="text"
					/>
					<input
						type="color"
						className="tb-color-swatch"
						value={originValid ? origin : '#000000'}
						aria-label={m.colorPicker(m.familyOrigin)}
						onChange={(event) => setOrigin(event.target.value.toLowerCase())}
					/>
				</div>
			</DBStack>
		</DBDialog>
	);
}

/** Short column label of a foreground token, e.g. `on-bg-basic-emphasis-80-default` → `emphasis-80`. */
const contrastLabel = (token: string): string =>
	token
		.replace(/^on-bg-basic-/, '')
		.replace(/^on-bg-/, 'on-')
		.replace(/-default$/, '');

/** Row label of a background token, e.g. `bg-basic-level-2-hovered` → `level-2-hovered`. */
const contrastRowLabel = (token: string): string =>
	token
		.replace(/^bg-basic-/, '')
		.replace(/^bg-inverted-/, '')
		.replace(/^bg-/, '');

type ContrastColor = { key: string; label: string };

/** Palette step a token points at, e.g. `6`, `6 · 24 %` or `origin`. */
const refLabel = (ref: PaletteRef | undefined, lang: ThemeBuilderLang): string => {
	if (!ref) return '–';
	if (ref.kind === 'transparent') return 'transparent';
	if (ref.kind === 'origin') return ref.state === 'default' ? 'origin' : `origin ${ref.state}`;
	return ref.alpha === undefined
		? String(ref.step)
		: `${ref.step} · ${Math.round(ref.alpha * 100).toLocaleString(lang)} %`;
};

/** Contrast of a hovered or pressed background to its default one, checked against 1.1–1.5. */
function StateContrast({
	value,
	m,
	lang,
}: {
	value: number;
	m: ThemeBuilderMessages;
	lang: ThemeBuilderLang;
}) {
	const pass = inStateRange(value);
	return (
		<span className="tb-state-contrast" data-pass={pass} title={m.contrastStateTitle}>
			<span className="db-visually-hidden">{m.contrastStateTitle}: </span>
			<span aria-hidden="true">↔ </span>
			{formatNumber(value, lang)}:1
			<span aria-hidden="true">{pass ? '' : ' ✗'}</span>
			<span className="db-visually-hidden">{pass ? m.contrastStateOk : m.contrastStateOut}</span>
		</span>
	);
}

/** The step badge next to a token name. */
function StepBadge({
	value,
	m,
	lang,
}: {
	value: PaletteRef | undefined;
	m: ThemeBuilderMessages;
	lang: ThemeBuilderLang;
}) {
	return (
		<span className="tb-step" title={m.contrastStepTitle}>
			<span className="db-visually-hidden">{m.contrastStepTitle}: </span>
			{refLabel(value, lang)}
		</span>
	);
}

/** Background tokens of the playground (without state suffix) and the content tokens. */
const PLAYGROUND_BACKGROUNDS = [
	'origin',
	'bg-vibrant',
	'bg-inverted-contrast-max',
	'bg-inverted-contrast-high',
	'bg-inverted-contrast-low',
	'bg-basic-level-1',
	'bg-basic-level-2',
	'bg-basic-level-3',
	'bg-basic-transparent-semi',
	'bg-basic-transparent-full',
] as const;
type PlaygroundBackground = (typeof PLAYGROUND_BACKGROUNDS)[number];
const PLAYGROUND_CONTENTS = [
	'on-origin-default',
	'on-bg-vibrant-default',
	'on-bg-inverted-default',
	'on-bg-basic-emphasis-100-default',
	'on-bg-basic-emphasis-90-default',
	'on-bg-basic-emphasis-80-default',
	'on-bg-basic-emphasis-70-default',
] as const;
type PlaygroundContent = (typeof PLAYGROUND_CONTENTS)[number];
const PLAYGROUND_SURFACES = [
	'bg-basic-level-1-default',
	'bg-basic-level-2-default',
	'bg-basic-level-3-default',
] as const;
type PlaygroundSurface = (typeof PLAYGROUND_SURFACES)[number];

/** The content token that belongs to a background, preselected when the background changes. */
const pairedContent = (background: PlaygroundBackground): PlaygroundContent => {
	if (background === 'origin') return 'on-origin-default';
	if (background === 'bg-vibrant') return 'on-bg-vibrant-default';
	if (background.startsWith('bg-inverted')) return 'on-bg-inverted-default';
	return 'on-bg-basic-emphasis-100-default';
};

/** Icons need 3:1 (emphasis-70, everything on contrast-low), text 4.5:1. */
const playgroundMin = (background: PlaygroundBackground, content: PlaygroundContent): number =>
	content === 'on-bg-basic-emphasis-70-default' || background === 'bg-inverted-contrast-low'
		? 3
		: 4.5;

/** Styles of the playground document, on top of the styles copied from the preview. */
const PLAYGROUND_CSS = `
html, body, #pg-root { margin: 0; block-size: 100%; }
.pg-stage.pg-stage {
	display: grid;
	place-items: center;
	box-sizing: border-box;
	min-block-size: 100%;
	padding: var(--db-spacing-fixed-xl);
	background-color: var(--pg-surface);
}
.pg-button {
	font: var(--db-type-body-md);
	font-weight: 700;
	padding: var(--db-spacing-fixed-xs) var(--db-spacing-fixed-lg);
	border: var(--pg-border);
	border-radius: var(--db-border-radius-xs);
	cursor: pointer;
	color: var(--pg-fg);
	background-color: var(--pg-bg-default);
}
.pg-button:hover { background-color: var(--pg-bg-hovered); }
.pg-button:active { background-color: var(--pg-bg-pressed); }
.pg-button:focus-visible {
	outline: var(--db-border-width-xs) solid var(--db-focus-outline-color, currentcolor);
	outline-offset: var(--db-spacing-fixed-3xs);
}
`;

/**
 * A button made of one background and one content token, rendered in its own small document
 * with the styles of the preview, so hovered and pressed can be tried out with the real theme.
 */
function ContrastPlayground({
	open,
	colorKey,
	scheme,
	getDocument,
	revision,
	m,
	lang,
}: {
	/** The dialog is open; styles and values are only taken over while it is shown. */
	open: boolean;
	colorKey: string;
	scheme: Scheme;
	getDocument: () => Document | null | undefined;
	revision: string;
	m: ThemeBuilderMessages;
	lang: ThemeBuilderLang;
}) {
	const frameRef = useRef<HTMLIFrameElement>(null);
	const [root, setRoot] = useState<HTMLElement | null>(null);
	const [background, setBackground] = useState<PlaygroundBackground>('origin');
	const [content, setContent] = useState<PlaygroundContent>('on-origin-default');
	const [surface, setSurface] = useState<PlaygroundSurface>('bg-basic-level-1-default');
	const [text, setText] = useState(m.playgroundButton);
	const [border, setBorder] = useState(false);
	const [results, setResults] = useState<PairResult[]>([]);

	// Copies the styles of the preview (design system, fonts, generated theme) into the frame
	const sync = useCallback(() => {
		const doc = frameRef.current?.contentDocument;
		const source = getDocument();
		if (!doc?.head || !doc.body || !source?.head) return;
		const base = doc.createElement('base');
		base.href = source.baseURI;
		const own = doc.createElement('style');
		own.textContent = PLAYGROUND_CSS;
		const copies = [...source.head.querySelectorAll('link[rel="stylesheet"], style')].map((node) =>
			doc.importNode(node, true),
		);
		doc.head.replaceChildren(base, ...copies, own);
		let container = doc.getElementById('pg-root');
		if (!container) {
			container = doc.createElement('div');
			container.id = 'pg-root';
			doc.body.append(container);
		}
		setRoot(container);
	}, [getDocument]);

	// The dialog is mounted with the page, before the preview has applied the theme, so the
	// styles are taken over again whenever it opens and whenever the theme changes
	useEffect(() => {
		if (!open) return;
		const timeout = window.setTimeout(sync, 150);
		return () => window.clearTimeout(timeout);
	}, [open, sync, revision]);

	useEffect(() => {
		if (!open) return;
		const timeout = window.setTimeout(() => {
			const doc = getDocument();
			setResults(doc?.body ? measurePair(doc, colorKey, scheme, background, content, surface) : []);
		}, 150);
		return () => window.clearTimeout(timeout);
	}, [open, getDocument, revision, colorKey, scheme, background, content, surface]);

	const min = playgroundMin(background, content);
	const stageStyle = {
		...mappingOverrides(colorKey),
		'--pg-surface': `var(--db-adaptive-${surface})`,
		'--pg-bg-default': `var(--db-adaptive-${background}-default)`,
		'--pg-bg-hovered': `var(--db-adaptive-${background}-hovered)`,
		'--pg-bg-pressed': `var(--db-adaptive-${background}-pressed)`,
		'--pg-fg': `var(--db-adaptive-${content})`,
		'--pg-border': border
			? 'var(--db-border-width-3xs) solid var(--db-adaptive-on-bg-basic-emphasis-70-default)'
			: 'none',
	} as CSSProperties;

	return (
		<section className="tb-contrast-section" aria-labelledby="tb-playground-title">
			<h3 id="tb-playground-title" className="tb-usage-title">
				{m.playgroundTitle}
			</h3>
			<div className="tb-playground">
				<iframe
					ref={frameRef}
					className="tb-playground-frame"
					title={m.playgroundFrame}
					srcDoc="<!doctype html><html><head></head><body></body></html>"
					onLoad={sync}
				/>
				<div className="tb-playground-controls">
					<DBInput
						id="tb-playground-text"
						label={m.playgroundText}
						value={text}
						onChange={(event) => setText(event.target.value)}
						type="text"
					/>
					<SelectField
						id="tb-playground-background"
						label={m.playgroundBackground}
						value={background}
						options={PLAYGROUND_BACKGROUNDS.map((value) => ({ value, label: value }))}
						onChange={(value) => {
							setBackground(value);
							setContent(pairedContent(value));
						}}
					/>
					<SelectField
						id="tb-playground-content"
						label={m.playgroundContent}
						value={content}
						options={PLAYGROUND_CONTENTS.map((value) => ({
							value,
							label: value.replace(/-default$/, ''),
						}))}
						onChange={setContent}
					/>
					<SelectField
						id="tb-playground-surface"
						label={m.playgroundSurface}
						value={surface}
						options={PLAYGROUND_SURFACES.map((value) => ({
							value,
							label: value.replace(/^bg-basic-/, '').replace(/-default$/, ''),
						}))}
						onChange={setSurface}
					/>
					<DBSwitch
						label={m.playgroundBorder}
						checked={border}
						onChange={(event) => setBorder(event.target.checked)}
					/>
				</div>
			</div>
			<ul className="tb-playground-results">
				{results.map((result) => {
					const pass = result.ratio >= min;
					return (
						<li key={result.state} data-pass={pass}>
							<span
								className="tb-contrast-swatch"
								style={{ backgroundColor: result.bgColor, color: result.fgColor }}
								aria-hidden="true"
							>
								Aa
							</span>
							{m.playgroundStates[result.state]}: {formatNumber(result.ratio, lang)}:1{' '}
							<span aria-hidden="true">{pass ? '✓' : '✗'}</span>
							<span className="db-visually-hidden">
								{pass
									? m.contrastMeets(formatNumber(min, lang, 1))
									: m.contrastBelow(formatNumber(min, lang, 1))}
							</span>
							{result.stateContrast !== undefined ? (
								<StateContrast value={result.stateContrast} m={m} lang={lang} />
							) : null}
						</li>
					);
				})}
			</ul>
			{root
				? createPortal(
						<div className="pg-stage" data-color={colorKey} data-mode={scheme} style={stageStyle}>
							<button className="pg-button" type="button">
								{text || m.playgroundButton}
							</button>
						</div>,
						root,
					)
				: null}
		</section>
	);
}

/**
 * Shows the color combinations of the Colors guideline for one color and their contrast. The
 * values are measured in the preview, so they match what the components render.
 */
function ContrastDialog({
	open,
	onClose,
	colors,
	mode,
	getDocument,
	revision,
	m,
	lang,
}: {
	open: boolean;
	onClose: () => void;
	colors: ContrastColor[];
	mode: Scheme;
	/** The preview document that carries the current theme. */
	getDocument: () => Document | null | undefined;
	/** Changes whenever the theme changes, so the values are measured again. */
	revision: string;
	m: ThemeBuilderMessages;
	lang: ThemeBuilderLang;
}) {
	const [colorKey, setColorKey] = useState(colors[0]?.key ?? 'brand');
	const [scheme, setScheme] = useState<Scheme>(mode);
	const [reports, setReports] = useState<Record<string, ContrastReport>>({});

	// Every time the dialog opens it starts in the mode of the preview
	useEffect(() => {
		if (open) setScheme(mode);
	}, [open, mode]);

	useEffect(() => {
		if (!open) return;
		// The preview applies a new theme asynchronously (postMessage), so measure a moment later
		const timeout = window.setTimeout(() => {
			const doc = getDocument();
			if (!doc?.body) {
				setReports({});
				return;
			}
			setReports(
				Object.fromEntries(colors.map(({ key }) => [key, measureContrast(doc, key, scheme)])),
			);
		}, 150);
		return () => window.clearTimeout(timeout);
	}, [open, scheme, revision, colors, getDocument]);

	const current = colors.some(({ key }) => key === colorKey) ? colorKey : colors[0]?.key;
	const report = current ? reports[current] : undefined;

	return (
		<DBDialog
			id="tb-contrast-panel"
			className="tb-contrast-dialog"
			open={open}
			onClose={onClose}
			containerSize="large"
			header={<DBDialogHeader closeButtonText={m.contrastClose} text={m.contrastTitle} />}
		>
			<DBStack gap="small">
				<div className="tb-contrast-controls">
					<SelectField
						id="tb-contrast-color"
						label={m.contrastColor}
						value={current ?? ''}
						options={colors.map(({ key, label }) => {
							const failed = reports[key]?.failed ?? 0;
							return { value: key, label: failed > 0 ? m.contrastIssues(label, failed) : label };
						})}
						onChange={setColorKey}
					/>
					<SelectField
						id="tb-contrast-mode"
						label={m.mode}
						value={scheme}
						options={(['light', 'dark'] as const).map((value) => ({
							value,
							label: m.modes[value],
						}))}
						onChange={setScheme}
					/>
				</div>
				{current ? (
					<ContrastPlayground
						open={open}
						colorKey={current}
						scheme={scheme}
						getDocument={getDocument}
						revision={revision}
						m={m}
						lang={lang}
					/>
				) : null}
				{report ? (
					<>
						<DBInfotext size="small" semantic={report.failed === 0 ? 'successful' : 'critical'}>
							{m.contrastSummary(report.checked - report.failed, report.checked)}
						</DBInfotext>
						<section className="tb-contrast-section" aria-labelledby="tb-contrast-palette">
							<h3 id="tb-contrast-palette" className="tb-usage-title">
								{m.contrastPalette}
							</h3>
							<ol className="tb-contrast-palette">
								{report.palette.map((color, step) => (
									<li key={step}>
										<span
											className="tb-contrast-palette-swatch"
											style={{ backgroundColor: color }}
											aria-hidden="true"
										/>
										<span className="tb-step">{step}</span>
										<span className="db-visually-hidden">{color}</span>
									</li>
								))}
							</ol>
						</section>
						{report.sections.map((section) => (
							<section key={section.id} className="tb-contrast-section">
								<h3 className="tb-usage-title">{m.contrastSections[section.id]}</h3>
								<table className="tb-contrast-table">
									<caption className="db-visually-hidden">{m.contrastSections[section.id]}</caption>
									<thead>
										<tr>
											<th scope="col">{m.contrastBackground}</th>
											{section.columns.map((column) => (
												<th key={column.token} scope="col">
													<code>{contrastLabel(column.token)}</code>{' '}
													<StepBadge value={column.ref} m={m} lang={lang} />
												</th>
											))}
										</tr>
									</thead>
									<tbody>
										{section.rows.map((row) => (
											<tr key={row.bg}>
												<th scope="row">
													<code>{contrastRowLabel(row.bg)}</code>{' '}
													<StepBadge value={row.bgRef} m={m} lang={lang} />
													{row.stateContrast !== undefined ? (
														<StateContrast value={row.stateContrast} m={m} lang={lang} />
													) : null}
												</th>
												{row.cells.map((cell, index) =>
													cell ? (
														<td
															key={index}
															data-pass={cell.informative ? undefined : cell.pass}
															data-informative={cell.informative || undefined}
														>
															<span
																className="tb-contrast-swatch"
																style={{ backgroundColor: cell.bgColor, color: cell.fgColor }}
																aria-hidden="true"
															>
																Aa
															</span>
															<span className="tb-contrast-value">
																{formatNumber(cell.ratio, lang)}:1{' '}
																{cell.informative ? (
																	cell.pass ? null : (
																		<span className="tb-contrast-note">
																			{m.contrastBorderNeeded}
																		</span>
																	)
																) : (
																	<>
																		<span aria-hidden="true">{cell.pass ? '✓' : '✗'}</span>
																		<span className="db-visually-hidden">
																			{cell.pass
																				? m.contrastMeets(formatNumber(cell.min, lang, 1))
																				: m.contrastBelow(formatNumber(cell.min, lang, 1))}
																		</span>
																	</>
																)}
															</span>
														</td>
													) : (
														<td key={index} aria-label={m.contrastNotApplicable}>
															–
														</td>
													),
												)}
											</tr>
										))}
									</tbody>
								</table>
							</section>
						))}
					</>
				) : (
					<p className="tb-hint">{m.contrastUnavailable}</p>
				)}
			</DBStack>
		</DBDialog>
	);
}

/** Modal dialog to add a semantic color (name and family) or, with `editing`, to change it. */
function SemanticDialog({
	open,
	editing,
	families,
	taken,
	m,
	onSubmit,
	onClose,
}: {
	open: boolean;
	/** The semantic color that is edited; without it the dialog adds a new one. */
	editing?: CustomSemantic;
	families: FamilyConfig[];
	/** Keys in use (families and added semantic colors); a new name must not repeat one. */
	taken: readonly { key: string }[];
	m: ThemeBuilderMessages;
	onSubmit: (name: string, family: FamilyKey) => void;
	onClose: () => void;
}) {
	const initialName = editing?.name ?? '';
	const initialFamily = editing?.family ?? families[0]?.key ?? '';
	const [name, setName] = useState(initialName);
	const [family, setFamily] = useState(initialFamily);
	const [touched, setTouched] = useState(false);
	// Every time the dialog opens it starts from the semantic color (or empty for a new one)
	useEffect(() => {
		if (!open) return;
		setName(initialName);
		setFamily(initialFamily);
		setTouched(false);
	}, [open, initialName, initialFamily]);
	const error = validateFamilyName(
		name,
		taken.filter((item) => item.key !== editing?.key),
	);
	const showError = touched && error !== undefined;
	return (
		<DBDialog
			open={open}
			onClose={onClose}
			containerSize="small"
			header={
				<DBDialogHeader
					closeButtonText={m.cancel}
					text={editing ? m.editSemantic : m.addSemantic}
				/>
			}
			footer={
				<DBDialogFooter>
					<DBButton wrap={false} variant="ghost" type="button" onClick={onClose}>
						{m.cancel}
					</DBButton>
					<DBButton
						wrap={false}
						variant="brand"
						type="button"
						disabled={error !== undefined || !family}
						onClick={() => {
							onSubmit(name.trim(), family);
							onClose();
						}}
					>
						{editing ? m.saveFamily : m.addSemanticButton}
					</DBButton>
				</DBDialogFooter>
			}
		>
			<DBStack gap="small">
				<DBInput
					id="tb-semantic-name"
					label={m.familyName}
					value={name}
					maxLength={40}
					validation={showError ? 'invalid' : 'no-validation'}
					invalidMessage={error ? m.familyNameErrors[error] : undefined}
					showMessage={false}
					onChange={(event) => {
						setName(event.target.value);
						setTouched(true);
					}}
					type="text"
				/>
				{showError ? (
					<DBInfotext size="small" semantic="critical">
						{m.familyNameErrors[error]}
					</DBInfotext>
				) : null}
				<SelectField
					id="tb-semantic-family"
					label={m.semanticFamily}
					value={family}
					options={families.map((item) => ({ value: item.key, label: familyLabel(item, m) }))}
					onChange={setFamily}
				/>
			</DBStack>
		</DBDialog>
	);
}

/** A hex input with a color swatch inside it, used for every origin field. */
function HexField({
	id,
	label,
	value,
	pickerLabel,
	invalidMessage,
	onChange,
	trailing,
	actionCount = 1,
}: {
	id: string;
	label: string;
	value: string;
	pickerLabel: string;
	invalidMessage: string;
	onChange: (value: string) => void;
	/** Optional controls inside the input at its end, shown on hover, e.g. edit and remove. */
	trailing?: ReactNode;
	/** Number of buttons in `trailing`, so the input reserves room for them. */
	actionCount?: number;
}) {
	const [draft, setDraft] = useState(value);
	useEffect(() => setDraft(value), [value]);
	const invalid = !isHex(draft);
	return (
		<>
			{/* The swatch sits inside the input, in front of the hex value */}
			<div
				className={trailing ? 'tb-color-row tb-color-row-actions' : 'tb-color-row'}
				style={trailing ? ({ '--tb-action-count': actionCount } as CSSProperties) : undefined}
			>
				<DBInput
					id={id}
					label={label}
					value={draft}
					maxLength={7}
					validation={invalid ? 'invalid' : 'no-validation'}
					invalidMessage={invalidMessage}
					showMessage={false}
					onChange={(event) => {
						const next = event.target.value.trim();
						setDraft(next);
						if (isHex(next)) onChange(next.toLowerCase());
					}}
					type="text"
				/>
				<input
					type="color"
					className="tb-color-swatch"
					value={isHex(draft) ? draft : '#000000'}
					aria-label={pickerLabel}
					onChange={(event) => onChange(event.target.value.toLowerCase())}
				/>
				{trailing ? <div className="tb-color-actions">{trailing}</div> : null}
			</div>
			{invalid ? (
				<DBInfotext size="small" semantic="critical">
					{invalidMessage}
				</DBInfotext>
			) : null}
		</>
	);
}

/**
 * A small icon-only action inside a hex field, e.g. edit, dark origin, saturation cap, remove.
 * Its label always shows as a tooltip.
 */
function FieldToggleButton({
	icon,
	label,
	onClick,
}: {
	icon: string;
	label: string;
	onClick: () => void;
}) {
	return (
		<DBButton
			className="tb-field-toggle"
			variant="ghost"
			size="small"
			icon={icon}
			noText
			type="button"
			onClick={onClick}
		>
			{label}
			{/* End-aligned below the button, so it stays inside the settings panel */}
			<DBTooltip placement="bottom-end">{label}</DBTooltip>
		</DBButton>
	);
}

function ColorField({
	id,
	name,
	color,
	mode,
	m,
	lang,
	allowDarkOrigin,
	onOriginChange,
	onDarkOriginChange,
	allowSaturationCap,
	onSaturationCapChange,
	onRemove,
	removeLabel,
	onEdit,
}: {
	id: string;
	name: string;
	color: ColorConfig;
	mode: ColorMode;
	m: ThemeBuilderMessages;
	lang: ThemeBuilderLang;
	/** Offers a separate dark-mode origin. */
	allowDarkOrigin?: boolean;
	onOriginChange: (value: string) => void;
	onDarkOriginChange?: (value: string | undefined) => void;
	/** Offers a ramp-saturation cap (opt-in per family; the built-in Grey starts with it on). */
	allowSaturationCap?: boolean;
	onSaturationCapChange?: (value: number | undefined) => void;
	/** Families can be removed; the icon button sits inside the color input. */
	onRemove?: () => void;
	removeLabel?: string;
	/** Families can be edited; the pen button (or a double click on the label) opens the dialog. */
	onEdit?: () => void;
}) {
	const contrastOk = mode.contrastOnOrigin >= 4.5;
	const hasDark = color.originDark != null;
	const hasSaturationCap = color.saturationCap != null;
	const actionCount = [
		onEdit,
		allowDarkOrigin && !hasDark,
		allowSaturationCap && !hasSaturationCap,
		onRemove,
	].filter(Boolean).length;

	return (
		<div
			className="tb-color-field"
			onDoubleClick={
				onEdit
					? (event) => {
							if ((event.target as HTMLElement).closest('label')) onEdit();
						}
					: undefined
			}
		>
			<HexField
				id={`tb-${id}-hex`}
				label={allowDarkOrigin ? m.originLight(name) : m.hexLabel(name)}
				value={color.origin}
				pickerLabel={m.colorPicker(name)}
				invalidMessage={m.hexInvalid}
				onChange={onOriginChange}
				actionCount={actionCount}
				trailing={
					actionCount === 0 ? undefined : (
						<>
							{onEdit ? (
								<FieldToggleButton icon="pen" label={m.editFamilyLabel(name)} onClick={onEdit} />
							) : null}
							{allowDarkOrigin && !hasDark ? (
								<FieldToggleButton
									icon="moon"
									label={m.addDarkOrigin}
									onClick={() => onDarkOriginChange?.(color.origin)}
								/>
							) : null}
							{allowSaturationCap && !hasSaturationCap ? (
								<FieldToggleButton
									icon="water_drop"
									label={m.addSaturationCap}
									onClick={() => onSaturationCapChange?.(NEUTRAL_RAMP_SATURATION)}
								/>
							) : null}
							{onRemove ? (
								<FieldToggleButton icon="bin" label={removeLabel ?? ''} onClick={onRemove} />
							) : null}
						</>
					)
				}
			/>
			{allowDarkOrigin && hasDark ? (
				<HexField
					id={`tb-${id}-hex-dark`}
					label={m.originDark(name)}
					value={color.originDark ?? color.origin}
					pickerLabel={m.colorPickerDark(name)}
					invalidMessage={m.hexInvalid}
					onChange={(value) => onDarkOriginChange?.(value)}
					trailing={
						<FieldToggleButton
							icon="bin"
							label={m.removeDarkOrigin}
							onClick={() => onDarkOriginChange?.(undefined)}
						/>
					}
				/>
			) : null}
			{allowSaturationCap && hasSaturationCap ? (
				<div
					className="tb-color-row tb-color-row-actions"
					style={{ '--tb-action-count': 1 } as CSSProperties}
				>
					<DBInput
						id={`tb-${id}-saturation`}
						className="tb-saturation-input"
						label={m.saturationCap}
						invalidMessage={m.saturationCapInvalid}
						type="number"
						min={0}
						max={100}
						step={1}
						// The tooltip is aria-hidden, so the input references its text directly
						ariaDescribedBy={`tb-${id}-saturation-hint`}
						value={String(Math.round(color.saturationCap ?? 0))}
						onChange={(event) => {
							const next = Number(event.target.value);
							if (Number.isFinite(next)) {
								onSaturationCapChange?.(Math.max(0, Math.min(100, next)));
							}
						}}
					>
						{/*
						 * The hint sits in a tooltip on the input instead of a permanent message below
						 * it, so the field stays compact. It shows on hover and, via ThemeBuilder.css,
						 * on keyboard focus of the input.
						 */}
						<DBTooltip id={`tb-${id}-saturation-hint`} placement="bottom-start">
							{m.saturationCapHint}
						</DBTooltip>
					</DBInput>
					<div className="tb-color-actions">
						<FieldToggleButton
							icon="bin"
							label={m.removeSaturationCap}
							onClick={() => onSaturationCapChange?.(undefined)}
						/>
					</div>
				</div>
			) : null}
			<ol className="tb-ramp" aria-hidden="true">
				{mode.palette.map((value, index) => (
					<li key={index} style={{ backgroundColor: value }} title={`${index}: ${value}`} />
				))}
			</ol>
			<DBInfotext size="small" semantic={contrastOk ? 'successful' : 'warning'}>
				{m.onOriginContrast(formatNumber(mode.contrastOnOrigin, lang))} ·{' '}
				{contrastOk ? m.contrastAa : m.contrastFail}
			</DBInfotext>
		</div>
	);
}

const ThemeBuilder = ({ lang = 'en' }: Props) => {
	const m = themeBuilderMessages[lang];
	const [config, setConfig] = useState<ThemeConfig>(getInitialConfig);
	const [view, setView] = useState<PreviewView>(getInitialView);
	const [codeOpen, setCodeOpen] = useState(false);
	const [contrastOpen, setContrastOpen] = useState(false);
	// Read on the client only, so the server render and the first client render match
	const [devMode, setDevMode] = useState(false);
	const devModeRef = useRef(false);
	useEffect(() => {
		devModeRef.current = readDevMode();
		setDevMode(devModeRef.current);
	}, []);
	// The preview frame has loaded, so the shortcut can also be listened for inside it
	const [frameReady, setFrameReady] = useState(false);
	const [codeFile, setCodeFile] = useState<CodeFileKey>('theme.css');
	const isCompact = useMediaQuery(COMPACT_QUERY);
	const [settingsOpen, setSettingsOpen] = useState(false);
	// The open settings section. One at a time, controlled here so every item's state
	// matches what is shown (see the accordion below).
	const [openSection, setOpenSection] = useState<SettingsSection | null>('semantic');
	const sectionProps = (section: SettingsSection) => ({
		open: openSection === section,
		onToggle: (open: boolean) => setOpenSection(open ? section : null),
	});
	// Short feedback (link copied, import result, Dev Mode), shown as an overlay notification
	type Status = { text: string; semantic: 'successful' | 'critical' | 'informational' };
	const [status, setStatusState] = useState<Status | null>(null);
	const setStatus = useCallback(
		(text: string, semantic: Status['semantic'] = 'successful') =>
			setStatusState(text ? { text, semantic } : null),
		[],
	);
	// `{}` adds a family, `{ key }` edits that one, `null` keeps the dialog closed
	const [familyDialog, setFamilyDialog] = useState<{ key?: FamilyKey } | null>(null);
	// Same for the dialog of the added semantic colors
	const [semanticDialog, setSemanticDialog] = useState<{ key?: string } | null>(null);
	const importInputRef = useRef<HTMLInputElement>(null);
	// An import that uses colors of the previous DB theme waits here until the user has chosen
	const [pendingImport, setPendingImport] = useState<ThemeImportResult | null>(null);
	const iframeRef = useRef<HTMLIFrameElement>(null);
	const rootRef = useRef<HTMLDivElement>(null);

	const theme = useMemo(() => buildTheme(config), [config]);
	const basePath = lang === 'de' ? '/de/themebuilder' : '/themebuilder';
	const learnHref =
		lang === 'de' ? '/de/dokumentation/lernen/theme-builder' : '/documentation/learn/theme-builder';
	const previewPath = `${basePath}/preview`;
	// The iframe loads once with the current state as a preset key; later updates go through
	// postMessage, so the frame never reloads while the builder is used.
	const [initialPreviewUrl] = useState(
		() => `${previewPath}${createPreviewHash(storePreset(config), view)}`,
	);

	// The content of every file in the download, so the dialog can preview and copy each one
	// and the ZIP is built from the same source.
	const codeFiles = useMemo<Record<CodeFileKey, string>>(
		() => ({
			'theme.css': toThemeCss(config, theme.tokens),
			'theme.legacy.css': toLegacyCss(config, theme.tokens),
			'theme.fonts.css': toFontsCss(config, theme.tokens),
			'theme.tokens.json': toStyleDictionary(config, theme.tokens),
			'README.md': toReadme(config),
		}),
		[config, theme.tokens],
	);
	const code = codeFiles[codeFile];

	// Push live updates into the preview without changing its URL or reloading it.
	useEffect(() => {
		const frameWindow = iframeRef.current?.contentWindow;
		if (!frameWindow) return;
		const message: PreviewMessage = { type: PREVIEW_MESSAGE_TYPE, config, view };
		frameWindow.postMessage(message, window.location.origin);
	}, [config, view]);

	/*
	 * The page itself must not scroll, only the settings, preview and code panels.
	 * The shell content is the scroll container of the platform, so it is locked while
	 * the builder is mounted and the builder fills its visible height.
	 */
	useEffect(() => {
		const root = rootRef.current;
		const scroller = root?.closest<HTMLElement>('.db-shell-content');
		if (!root || !scroller) return;
		scroller.classList.add('tb-scroll-lock');
		scroller.scrollTop = 0;
		// In the compact layout the preset sits in the drawer, so the headers are not aligned
		const preset = isCompact ? null : root.querySelector<HTMLElement>('.tb-preset');
		const bar = root.querySelector<HTMLElement>('.tb-stage-bar');
		const fit = () => {
			// The locked container never keeps an offset, otherwise the builder sits too high
			scroller.scrollTop = 0;
			/*
			 * Measured against the viewport, not the shell container: the container grows with
			 * its content, so a larger height from the mobile layout kept itself after a resize
			 * and cut off the bottom of the builder.
			 */
			const available = window.innerHeight - root.getBoundingClientRect().top;
			root.style.setProperty('--tb-height', `${Math.max(available, 0)}px`);
			// Both headers share one height: the taller of the two, so they line up at any density.
			// The property is cleared first so each header reports its own content height again.
			root.style.removeProperty('--tb-header-height');
			if (preset && bar) {
				const height = Math.max(preset.offsetHeight, bar.offsetHeight);
				root.style.setProperty('--tb-header-height', `${height}px`);
			}
		};
		fit();
		const observer = new ResizeObserver(fit);
		observer.observe(scroller);
		if (preset) observer.observe(preset);
		if (bar) observer.observe(bar);
		// The viewport and the shell header (which switches between mobile and desktop) both
		// change the available height without resizing the observed elements
		window.addEventListener('resize', fit);
		return () => {
			window.removeEventListener('resize', fit);
			observer.disconnect();
			scroller.classList.remove('tb-scroll-lock');
		};
		// Re-measure when the layout switches, the panel and its preset are mounted anew
	}, [isCompact]);

	useEffect(() => {
		if (!status) return;
		const timeout = window.setTimeout(() => setStatus(''), 4000);
		return () => window.clearTimeout(timeout);
	}, [status]);

	// Shift + ⌘/Ctrl + D toggles Dev Mode, also while the focus is inside the preview frame
	useEffect(() => {
		const onKeyDown = (event: KeyboardEvent) => {
			if (!isDevModeShortcut(event)) return;
			event.preventDefault();
			const next = !devModeRef.current;
			devModeRef.current = next;
			setDevMode(next);
			try {
				window.localStorage.setItem(DEV_MODE_KEY, String(next));
			} catch {
				// Storage can be unavailable; Dev Mode then lasts for this page view only
			}
			setStatus(next ? m.devModeOn : m.devModeOff, 'informational');
			if (!next) setContrastOpen(false);
		};
		const frameWindow = iframeRef.current?.contentWindow;
		window.addEventListener('keydown', onKeyDown);
		frameWindow?.addEventListener('keydown', onKeyDown);
		return () => {
			window.removeEventListener('keydown', onKeyDown);
			frameWindow?.removeEventListener('keydown', onKeyDown);
		};
	}, [m, frameReady]);

	const update = useCallback((patch: Partial<ThemeConfig>, keepPreset = false) => {
		setConfig((previous) => ({
			...previous,
			...patch,
			preset: keepPreset ? previous.preset : 'custom',
		}));
	}, []);

	// Imports a theme package of the old or the new Theme Builder (ZIP or its JSON file)
	const importFile = async (file: File) => {
		const outcome = await importTheme(file, config);
		if (!outcome.ok) {
			setStatus(m.importErrors[outcome.error], 'critical');
			return;
		}
		if (outcome.updated) {
			setPendingImport(outcome);
			return;
		}
		applyImport(outcome, false);
	};

	const applyImport = (result: ThemeImportResult, update: boolean) => {
		setConfig(update && result.updated ? result.updated : result.config);
		setStatus(m.importDone(result.imported, result.skipped));
	};

	const copyText = async (text: string, message: string) => {
		try {
			await navigator.clipboard.writeText(text);
			setStatus(message);
		} catch {
			setStatus('');
		}
	};

	/**
	 * Builds the shareable URL for the current config. A built-in preset stays short
	 * (`?preset=<name>`); a custom theme is encoded in full (`?theme=<encoded>`), so the
	 * link resolves for anyone. Also writes it into the address bar, so the current link
	 * always reflects what is shown.
	 */
	const buildShareUrl = useCallback((): string => {
		const url = new URL(basePath, window.location.origin);
		url.search = shareSearchParams(config, view).toString();
		// Keep Astro's ClientRouter navigation state; replacing it with null makes the router
		// ignore the entry, so pressing Back later restores the URL but not the page.
		window.history.replaceState(window.history.state, '', url.pathname + url.search);
		return url.href;
	}, [config, view, basePath]);

	// Switches the preview tab and reflects it in the address bar (`?view=`), so the current
	// link always points at the shown view. Other params (preset/theme) are kept.
	const changeView = useCallback((next: PreviewView) => {
		setView(next);
		const url = new URL(window.location.href);
		if (next === 'modules') {
			url.searchParams.delete('view');
		} else {
			url.searchParams.set('view', next);
		}
		// Preserve the ClientRouter state (see buildShareUrl), so Back after leaving the page
		// restores both the URL and the rendered page.
		window.history.replaceState(window.history.state, '', url.pathname + url.search);
	}, []);

	// Open the standalone preview in a new tab, carrying the current state and view.
	const openPreview = useCallback(() => {
		const key = storePreset(config);
		window.open(`${previewPath}${createPreviewHash(key, view)}`, '_blank', 'noopener');
	}, [config, previewPath, view]);

	// The frame may mount after the first state changes, so send the current state on load.
	const handleFrameLoad = useCallback(() => {
		const frameWindow = iframeRef.current?.contentWindow;
		if (!frameWindow) return;
		setFrameReady(true);
		const message: PreviewMessage = { type: PREVIEW_MESSAGE_TYPE, config, view };
		frameWindow.postMessage(message, window.location.origin);
	}, [config, view]);

	// One download for the whole theme: the two CSS files, the Style Dictionary tokens and a
	// README with the @layer import, bundled as a ZIP. The dialog's format toggle only drives
	// what the Copy button shows; the download always carries everything.
	const downloadCode = () => {
		const zip = createZip(codeFiles);
		const url = URL.createObjectURL(zip);
		const anchor = document.createElement('a');
		anchor.href = url;
		anchor.download = 'db-ux-theme.zip';
		anchor.click();
		URL.revokeObjectURL(url);
	};

	const updateFamily = (key: FamilyKey, patch: Partial<ColorConfig>) => {
		setConfig((previous) => ({
			...previous,
			preset: 'custom',
			families: previous.families.map((family) => {
				if (family.key !== key) return family;
				const originChanged = patch.origin != null && patch.origin !== family.origin;
				if (!originChanged) return { ...family, ...patch };
				// A family with a saturation cap keeps it instead of deriving the ramp from the
				// origin as-is, so a strongly tinted origin (e.g. #090F1B) does not tint the steps
				// beyond the cap. On an origin change the hue follows the new origin, the cap stays.
				if (family.saturationCap != null) {
					return { ...family, ...patch, h: hsluvOf(patch.origin as string).h };
				}
				// A new origin defines the ramp, so the fitted h/s of the family are dropped
				return { ...family, ...patch, h: undefined, s: undefined };
			}),
		}));
	};

	const addFamily = (name: string, origin: string) => {
		setConfig((previous) => ({
			...previous,
			preset: 'custom',
			families: [
				...previous.families,
				{
					key: familyKeyFromName(name),
					name: name.trim(),
					builtin: false,
					origin,
					direction: 'auto',
				},
			],
		}));
	};

	// The key is derived from the name (and is the CSS prefix), so a rename changes the key
	// and every semantic color that points at the family has to follow.
	const renameFamily = (key: FamilyKey, name: string) => {
		setConfig((previous) => {
			const others = [
				...previous.families.filter((family) => family.key !== key),
				...previous.customSemantics,
			];
			if (validateFamilyName(name, others) !== undefined) return previous;
			const nextKey = familyKeyFromName(name);
			return {
				...previous,
				preset: 'custom',
				families: previous.families.map((family) =>
					family.key === key
						? {
								...family,
								key: nextKey,
								name: name.trim(),
								// A renamed built-in family is a custom one now and needs its own token set
								builtin: nextKey === key ? family.builtin : false,
							}
						: family,
				),
				semantic: Object.fromEntries(
					SEMANTIC_KEYS.map((semanticKey) => [
						semanticKey,
						previous.semantic[semanticKey] === key ? nextKey : previous.semantic[semanticKey],
					]),
				) as Record<SemanticKey, FamilyKey>,
				customSemantics: previous.customSemantics.map((semantic) =>
					semantic.family === key ? { ...semantic, family: nextKey } : semantic,
				),
			};
		});
	};

	const editingFamily = config.families.find((family) => family.key === familyDialog?.key);

	// Saves the dialog: adds a family, or applies the changed origin and name to the edited one
	const submitFamily = (name: string, origin: string) => {
		if (!editingFamily) {
			addFamily(name, origin);
			return;
		}
		if (origin !== editingFamily.origin) updateFamily(editingFamily.key, { origin });
		if (name !== familyLabel(editingFamily, m)) renameFamily(editingFamily.key, name);
	};

	const removeFamily = (key: FamilyKey) => {
		setConfig((previous) => {
			// The last family stays, so every semantic color still has one to point at
			if (previous.families.length <= 1) return previous;
			const families = previous.families.filter((family) => family.key !== key);
			return {
				...previous,
				preset: 'custom',
				families,
				// Colors that used the removed family fall back to their default, or to the first
				// remaining family when that default was removed as well
				semantic: Object.fromEntries(
					SEMANTIC_KEYS.map((semanticKey) => [
						semanticKey,
						previous.semantic[semanticKey] === key
							? defaultFamilyFor(semanticKey, families)
							: previous.semantic[semanticKey],
					]),
				) as ThemeConfig['semantic'],
				customSemantics: previous.customSemantics.map((semantic) =>
					semantic.family === key ? { ...semantic, family: families[0].key } : semantic,
				),
			};
		});
	};

	const renderSemantic = (key: SemanticKey) => (
		<SemanticField
			key={key}
			id={key}
			label={m.semanticNames[key]}
			family={config.semantic[key]}
			families={config.families}
			palette={theme.familyModes[config.semantic[key]]?.palette ?? []}
			m={m}
			onChange={(family) =>
				setConfig((previous) => ({
					...previous,
					preset: 'custom',
					semantic: { ...previous.semantic, [key]: family },
				}))
			}
		/>
	);
	const editingSemantic = config.customSemantics.find(
		(semantic) => semantic.key === semanticDialog?.key,
	);
	const updateCustomSemantics = (next: (list: CustomSemantic[]) => CustomSemantic[]) =>
		setConfig((previous) => ({
			...previous,
			preset: 'custom',
			customSemantics: next(previous.customSemantics),
		}));
	// Adds a semantic color, or renames the edited one and changes its family
	const submitSemantic = (name: string, family: FamilyKey) => {
		const key = familyKeyFromName(name);
		if (!editingSemantic) {
			updateCustomSemantics((list) => [...list, { key, name, family }]);
			return;
		}
		updateCustomSemantics((list) =>
			list.map((semantic) =>
				semantic.key === editingSemantic.key ? { key, name, family } : semantic,
			),
		);
	};
	const renderCustomSemantic = (semantic: CustomSemantic) => (
		<SemanticField
			key={semantic.key}
			id={`custom-${semantic.key}`}
			label={semantic.name}
			family={semantic.family}
			families={config.families}
			palette={theme.familyModes[semantic.family]?.palette ?? []}
			m={m}
			onChange={(family) =>
				updateCustomSemantics((list) =>
					list.map((item) => (item.key === semantic.key ? { ...item, family } : item)),
				)
			}
			actions={[
				<FieldToggleButton
					key="edit"
					icon="pen"
					label={m.editFamilyLabel(semantic.name)}
					onClick={() => setSemanticDialog({ key: semantic.key })}
				/>,
				<FieldToggleButton
					key="remove"
					icon="bin"
					label={m.removeFamily(semantic.name)}
					onClick={() =>
						updateCustomSemantics((list) => list.filter((item) => item.key !== semantic.key))
					}
				/>,
			]}
		/>
	);

	/*
	 * Below 64em the settings panel moves into a drawer, like the mobile menu of the shell.
	 * The same panel is rendered in either place, so there is a single source of state.
	 */
	const wrapSettings = (panel: ReactElement): ReactElement =>
		isCompact ? (
			<DBDrawer
				id="tb-settings-drawer"
				className="tb-settings-drawer"
				open={settingsOpen}
				onClose={() => setSettingsOpen(false)}
				direction="to-right"
				showSpacing={false}
				header={<DBDrawerHeader closeButtonText={m.closeSettings} text={m.settings} />}
			>
				{panel}
			</DBDrawer>
		) : (
			panel
		);

	// Light Green (deprecated) follows this family; shown read-only below the families
	const legacyGreenKey = legacyGreenTarget(config);
	const legacyGreen = config.families.find((family) => family.key === legacyGreenKey);

	// Colors of the contrast check: the semantic colors first, then the families
	const contrastColors = useMemo<ContrastColor[]>(
		() => [
			...SEMANTIC_KEYS.map((key) => ({ key, label: m.semanticNames[key] })),
			...config.customSemantics.map(({ key, name }) => ({ key, label: name })),
			...config.families.map((family) => ({ key: family.key, label: familyLabel(family, m) })),
			...(legacyGreenTarget(config)
				? [{ key: LEGACY_GREEN_KEY, label: `${m.legacyGreen} (${m.deprecated})` }]
				: []),
		],
		[config, m],
	);
	const contrastRevision = useMemo(() => JSON.stringify(config), [config]);
	const getPreviewDocument = useCallback(() => iframeRef.current?.contentDocument, []);

	/*
	 * The intro dialog opens with the page, while the preview frame lays out its content. Chromium
	 * then keeps the scroller of the preview unscrollable by wheel after the modal dialog has
	 * closed, until its layout changes (e.g. on a tab change). Switching its overflow off and on
	 * once forces that layout. Runs a frame later, once the dialog is gone.
	 */
	const refreshPreviewScroll = useCallback(() => {
		window.requestAnimationFrame(() => {
			const scroller =
				iframeRef.current?.contentDocument?.querySelector<HTMLElement>('.tb-preview-main');
			if (!scroller) return;
			scroller.style.overflowY = 'hidden';
			void scroller.offsetHeight;
			scroller.style.overflowY = '';
		});
	}, []);

	const presetOptions: { value: Preset; label: string }[] = [
		...PRESETS.map((value) => ({ value, label: m.presets[value] })),
		...(config.preset === 'custom' ? [{ value: 'custom' as const, label: m.presets.custom }] : []),
	];

	return (
		<>
			<IntroDialog m={m} learnHref={learnHref} onClosed={refreshPreviewScroll} />
			<ImportUpdateDialog
				open={pendingImport !== null}
				m={m}
				onChoose={(update) => {
					if (pendingImport) applyImport(pendingImport, update);
					setPendingImport(null);
				}}
				onClose={() => setPendingImport(null)}
			/>
			<div ref={rootRef} className="theme-builder">
				{wrapSettings(
					<aside className="tb-controls" aria-label={m.settings}>
						{/* Preset stays in place; only the sections below it scroll */}
						<div className="tb-preset">
							<SelectField
								id="tb-preset"
								label={m.preset}
								value={config.preset}
								options={presetOptions}
								onChange={(value) => {
									if (value !== 'custom') setConfig(applyPreset(value, config));
								}}
							/>
						</div>
						<div className="tb-controls-scroll">
							{/* Every section is an accordion item, separated by full-width dividers */}
							{/*
							 * The items are controlled (`open` + `onToggle`) instead of `behavior="single"`:
							 * single mode lets the browser close the other items natively, while each item
							 * keeps its own state open, so the next click on it did nothing.
							 */}
							<DBAccordion variant="divider">
								<DBAccordionItem headline={m.semanticColors} {...sectionProps('semantic')}>
									<DBStack gap="small">
										<p className="tb-hint">{m.semanticHint}</p>
										{SEMANTIC_KEYS.map(renderSemantic)}
										{config.customSemantics.map(renderCustomSemantic)}
										<DBButton
											wrap={false}
											variant="filled"
											icon="plus"
											width="full"
											type="button"
											onClick={() => setSemanticDialog({})}
										>
											{m.addSemanticButton}
										</DBButton>
										<SemanticDialog
											open={semanticDialog !== null}
											editing={editingSemantic}
											families={config.families}
											taken={[...config.families, ...config.customSemantics]}
											m={m}
											onSubmit={submitSemantic}
											onClose={() => setSemanticDialog(null)}
										/>
									</DBStack>
								</DBAccordionItem>
								<DBAccordionItem headline={m.colorFamilies} {...sectionProps('families')}>
									<DBStack gap="small">
										<p className="tb-hint">{m.colorFamiliesHint}</p>
										{config.families.map((family) => (
											<div key={family.key} className="tb-family">
												<ColorField
													id={`family-${family.key}`}
													name={familyLabel(family, m)}
													color={family}
													mode={theme.familyModes[family.key]}
													m={m}
													lang={lang}
													allowDarkOrigin
													onOriginChange={(origin) => updateFamily(family.key, { origin })}
													onEdit={() => setFamilyDialog({ key: family.key })}
													onDarkOriginChange={(originDark) =>
														updateFamily(family.key, { originDark })
													}
													allowSaturationCap
													onSaturationCapChange={(saturationCap) =>
														updateFamily(family.key, {
															saturationCap,
															// Keep the hue bound to the current origin so the field only moves chroma
															h: saturationCap != null ? hsluvOf(family.origin).h : undefined,
														})
													}
													onRemove={
														config.families.length > 1 ? () => removeFamily(family.key) : undefined
													}
													removeLabel={m.removeFamily(familyLabel(family, m))}
												/>
											</div>
										))}
										{legacyGreen ? (
											<LegacyGreenField
												target={legacyGreen}
												palette={theme.familyModes[legacyGreen.key]?.palette ?? []}
												m={m}
											/>
										) : null}
										<DBButton
											wrap={false}
											variant="filled"
											icon="plus"
											width="full"
											type="button"
											onClick={() => setFamilyDialog({})}
										>
											{m.addFamilyButton}
										</DBButton>
										<FamilyDialog
											open={familyDialog !== null}
											editing={editingFamily}
											taken={[...config.families, ...config.customSemantics]}
											m={m}
											onSubmit={submitFamily}
											onClose={() => setFamilyDialog(null)}
										/>
									</DBStack>
								</DBAccordionItem>
								<DBAccordionItem headline={m.shapeAndType} {...sectionProps('shape')}>
									<DBStack gap="small">
										<SelectField
											id="tb-radius"
											label={m.radius}
											value={config.radius}
											options={RADII.map((value) => ({ value, label: m.radii[value] }))}
											onChange={(radius) => update({ radius })}
										/>
										<SelectField
											id="tb-heading-font"
											label={m.headingFont}
											value={config.headingFont}
											options={FONTS.map((value) => ({ value, label: m.fonts[value] }))}
											onChange={(headingFont) => update({ headingFont })}
										/>
										<SelectField
											id="tb-body-font"
											label={m.bodyFont}
											value={config.bodyFont}
											options={FONTS.map((value) => ({ value, label: m.fonts[value] }))}
											onChange={(bodyFont) => update({ bodyFont })}
										/>
										<p className="tb-hint">{m.fontHint}</p>
										<SelectField
											id="tb-icons"
											label={m.iconLibrary}
											value={config.icons}
											options={ICON_LIBRARIES.map((value) => ({
												value,
												label: m.iconLibraries[value],
											}))}
											onChange={(icons) => update({ icons })}
										/>
									</DBStack>
								</DBAccordionItem>
							</DBAccordion>
						</div>

						<div className="tb-actions">
							<DBStack direction="row" gap="x-small">
								<DBButton
									wrap={false}
									variant="filled"
									icon="circular_arrows"
									width="full"
									onClick={() => setConfig(shuffleConfig(config))}
									type="button"
								>
									{m.shuffle}
								</DBButton>
								<DBButton
									wrap={false}
									variant="filled"
									icon="undo"
									width="full"
									onClick={() => setConfig({ ...DEFAULT_CONFIG, mode: config.mode })}
									type="button"
								>
									{m.reset}
								</DBButton>
							</DBStack>
							<input
								ref={importInputRef}
								type="file"
								accept=".zip,.json,application/zip,application/json"
								hidden
								tabIndex={-1}
								onChange={(event) => {
									const file = event.target.files?.[0];
									// Reset, so choosing the same file again triggers a new import
									event.target.value = '';
									if (file) void importFile(file);
								}}
							/>
							<DBButton
								wrap={false}
								variant="filled"
								icon="upload"
								width="full"
								onClick={() => importInputRef.current?.click()}
								type="button"
							>
								{m.importTheme}
								<DBTooltip>{m.importHint}</DBTooltip>
							</DBButton>
							<DBButton
								wrap={false}
								variant="filled"
								icon="copy"
								width="full"
								onClick={() => copyText(buildShareUrl(), m.linkCopied)}
								type="button"
							>
								{m.copyLink}
							</DBButton>
							<DBButton
								wrap={false}
								variant="brand"
								width="full"
								aria-haspopup="dialog"
								aria-controls="tb-code-panel"
								onClick={() => {
									// The drawer closes first, so the code dialog is the only modal
									setSettingsOpen(false);
									setCodeOpen(true);
								}}
								type="button"
							>
								{m.getCode}
							</DBButton>
						</div>
					</aside>,
				)}

				<div className="tb-stage">
					<div className="tb-stage-bar">
						{isCompact ? (
							<DBButton
								wrap={false}
								variant="ghost"
								icon="gear_wheel"
								noText={true}
								type="button"
								className="tb-settings-toggle"
								aria-haspopup="dialog"
								aria-controls="tb-settings-drawer"
								onClick={() => setSettingsOpen(true)}
							>
								{m.openSettings}
								<DBTooltip>{m.openSettings}</DBTooltip>
							</DBButton>
						) : null}
						{/* Four tabs do not fit a phone width, so the views become a select there */}
						{isCompact ? (
							<div className="tb-view-select">
								<SelectField
									id="tb-view"
									label={m.previewViews}
									showLabel={false}
									value={view}
									options={PREVIEW_VIEWS.map((value) => ({ value, label: m.views[value] }))}
									onChange={changeView}
								/>
							</div>
						) : (
							<DBTabs
								label={m.previewViews}
								activeIndex={PREVIEW_VIEWS.indexOf(view)}
								onIndexChange={(index) => changeView(PREVIEW_VIEWS[index] ?? 'modules')}
							>
								<DBTabList>
									{PREVIEW_VIEWS.map((value) => (
										<DBTabItem key={value}>{m.views[value]}</DBTabItem>
									))}
								</DBTabList>
							</DBTabs>
						)}
						<div className="tb-stage-actions">
							{devMode ? (
								<DBButton
									wrap={false}
									variant="ghost"
									icon="eye"
									noText={true}
									type="button"
									aria-haspopup="dialog"
									aria-controls="tb-contrast-panel"
									onClick={() => {
										setSettingsOpen(false);
										setContrastOpen(true);
									}}
								>
									{m.contrastCheck}
									<DBTooltip>{m.contrastCheck}</DBTooltip>
								</DBButton>
							) : null}
							<DBButton
								wrap={false}
								variant="ghost"
								icon={config.mode === 'dark' ? 'sun' : 'moon'}
								noText={true}
								type="button"
								aria-pressed={config.mode === 'dark'}
								onClick={() => update({ mode: config.mode === 'dark' ? 'light' : 'dark' }, true)}
							>
								{config.mode === 'dark' ? m.lightMode : m.darkMode}
								<DBTooltip>{config.mode === 'dark' ? m.lightMode : m.darkMode}</DBTooltip>
							</DBButton>
							{/* On small screens the preview already fills the screen, so a new tab adds nothing */}
							{isCompact ? null : (
								<DBButton
									wrap={false}
									variant="ghost"
									icon="arrow_up_right"
									noText={true}
									type="button"
									onClick={openPreview}
								>
									{m.openInNewTab}
									<DBTooltip>{m.openInNewTab}</DBTooltip>
								</DBButton>
							)}
						</div>
					</div>
					<iframe
						ref={iframeRef}
						className="tb-frame"
						src={initialPreviewUrl}
						title={m.previewTitle}
						onLoad={handleFrameLoad}
					/>
				</div>
			</div>

			{devMode ? (
				<ContrastDialog
					open={contrastOpen}
					onClose={() => setContrastOpen(false)}
					colors={contrastColors}
					mode={config.mode}
					getDocument={getPreviewDocument}
					revision={contrastRevision}
					m={m}
					lang={lang}
				/>
			) : null}

			<DBDialog
				id="tb-code-panel"
				className="tb-code-dialog"
				open={codeOpen}
				onClose={() => setCodeOpen(false)}
				containerSize="large"
				header={<DBDialogHeader closeButtonText={m.hideCode} text={m.code} />}
				footer={
					<DBDialogFooter>
						<DBButton
							wrap={false}
							variant="filled"
							icon="copy"
							type="button"
							onClick={() => copyText(code, m.copied)}
						>
							{m.copy}
						</DBButton>
						<DBButton
							wrap={false}
							variant="brand"
							icon="download"
							type="button"
							onClick={downloadCode}
						>
							{m.download}
						</DBButton>
					</DBDialogFooter>
				}
			>
				<div className="tb-code-body">
					<section aria-labelledby="tb-usage-title">
						<h2 id="tb-usage-title" className="tb-usage-title">
							{m.usageTitle}
						</h2>
						<ol className="tb-usage">
							{m.usageSteps.map((step) => (
								<li key={step}>{step}</li>
							))}
						</ol>
					</section>

					{/* The file select sits in the reading flow above the preview: pick which file
					    of the ZIP to show and copy. The download bundles all of them. */}
					<div className="tb-file-switch">
						<SelectField
							id="tb-code-file"
							label={m.codeFile}
							value={codeFile}
							onChange={setCodeFile}
							options={CODE_FILE_ORDER.map((file) => ({
								value: file,
								label: CODE_FILE_LABELS[file],
							}))}
						/>
					</div>

					{/* data-mode="dark" so the DB UX tokens below resolve to their dark values,
					    keeping the block dark in both color modes without hardcoded hex. */}
					<pre className="tb-code-block" data-mode="dark" tabIndex={0}>
						<code>{code}</code>
					</pre>
				</div>
			</DBDialog>

			{/* The live region stays in the DOM, so screen readers announce every new message */}
			<div className="tb-status" role="status" aria-live="polite">
				{status ? (
					<DBNotification
						key={status.text}
						variant="overlay"
						semantic={status.semantic}
						ariaLive="off"
						closeable
						closeButtonText={m.statusClose}
						onClose={() => setStatus('')}
					>
						{status.text}
					</DBNotification>
				) : null}
			</div>
		</>
	);
};

export default ThemeBuilder;

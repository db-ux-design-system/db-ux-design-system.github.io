import { toEnSlug } from '@template/i18n/slug-mapping';
import { mergePageSources } from '@template/utils/page-sources';

type NavigationFrontmatter = FrontMatter & {
	hidePage?: boolean;
	isSubNavigation?: boolean;
	iconTrailing?: string;
	isMenuItemDisabled?: boolean;
	order?: number;
	nav?: boolean | { order?: number };
	externalUrl?: string;
	protected?: boolean;
	/**
	 * Adds an "Overview" entry linking to this page as the first child. A page with
	 * children renders as a collapsible group whose header toggles the group, so
	 * without this entry the page itself is not reachable from the navigation.
	 *
	 * Set it in the EN frontmatter only. The navigation tree is built from the EN
	 * pages; DE pages only contribute their titles (see `deTitles` below), so the
	 * flag has no effect in a DE frontmatter. The DE label "Übersicht" is set here.
	 */
	navOverview?: boolean;
};

type MdModule = {
	frontmatter?: NavigationFrontmatter;
	default?: { frontmatter?: NavigationFrontmatter };
};
type Modules = Record<string, MdModule>;

/**
 * Converts an absolute file path into a relative route path (without leading slash).
 *
 * @param path - Absolute or relative path to a Markdown file.
 * @returns A normalized relative path without a leading slash ("" for root).
 */
function strip(path: string): string {
	const unix = path.replace(/\\/g, '/');
	const withoutPrefix = unix.replace(/^.*content\/pages\//, '');
	// Remove /index.{ext} for directory-style routes, or .{ext} for flat file routes
	return withoutPrefix
		.replace(/(?:\/index\.(md|mdx|astro)|^index\.(md|mdx|astro))$/, '')
		.replace(/\.(md|mdx|astro)$/, '');
}

/**
 * Converts a URL segment (e.g. kebab-case) into a readable title.
 *
 * @param segment - The URL segment to convert.
 * @returns A human-friendly title string.
 */
function toTitleFromSegment(segment: string): string {
	return segment
		.split('-')
		.map((s) => s.charAt(0).toUpperCase() + s.slice(1))
		.join(' ');
}

/**
 * Ensures a navigation item has a given child node. Adds the child if it does not already exist (based on `path`).
 *
 * @param parent - The parent navigation item.
 * @param child - The child item to add if missing.
 */
function ensureChild(parent: NavigationItem, child: NavigationItem) {
	parent.children = parent.children ?? [];
	const exists = parent.children.find((c) => c.path === child.path && c.title === child.title);
	if (!exists) parent.children.push(child);
}

/**
 * Extracts an optional numeric ordering value (`order`) from frontmatter.
 *
 * @param fm - The frontmatter object.
 * @returns A number representing the sort order, or `undefined` if not set.
 */
function getOrder(fm: NavigationFrontmatter): number | undefined {
	if (typeof fm?.order === 'number') return fm.order;
	return undefined;
}

/**
 * Comparator function for sorting navigation items. Items are grouped by status first (stable and beta share one group), with subcomponents listed after the regular status groups; within each group, items are sorted by `order` and then alphabetically by `title`.
 *
 * @param a - The first navigation item.
 * @param b - The second navigation item.
 * @returns -1, 0, or 1 depending on order.
 */
function compareNav(a: NavigationItem, b: NavigationItem) {
	// 'sub' previously shared the top band with 'stable', which caused Control Panel's
	// subcomponent pages to interleave with its own top-level status groups. Giving 'sub'
	// its own trailing band keeps subcomponents grouped after all real status bands.
	// Other navigation groupings were not affected by the previous grouping.
	// 'stable' and 'beta' share one band so both are listed together alphabetically;
	// status badges still mark beta components.
	const statusPriority: Record<string, number> = {
		stable: 1,
		beta: 1,
		concept: 2,
		legacy: 3,
		deprecated: 4,
		sub: 5,
	};
	const aStatus = statusPriority[a.status || 'stable'] ?? 6;
	const bStatus = statusPriority[b.status || 'stable'] ?? 6;
	if (aStatus !== bStatus) return aStatus - bStatus;

	const ao = a.order ?? Number.MAX_SAFE_INTEGER;
	const bo = b.order ?? Number.MAX_SAFE_INTEGER;
	if (ao !== bo) return ao - bo;
	return (a.title || '').localeCompare(b.title || '');
}

/**
 * Recursively sorts a navigation tree. Sorts all children of a node using `compareNav` and calls itself recursively
 * for all descendants.
 *
 * @param node - Root or intermediate node of the navigation tree.
 */
function sortTree(node: NavigationItem) {
	if (node.children?.length) {
		node.children.sort((a, b) =>
			node.sortChildrenDescending ? compareNav(b, a) : compareNav(a, b),
		);
		node.children.forEach(sortTree);
	}
}

/**
 * Adapts dedicated desktop sub-navigation containers for the mobile tree.
 * The containers remain as regular navigation groups so their children can be
 * reached through the mobile drilldown navigation.
 */
function prepareMobileNavigation(items: NavigationItem[]): NavigationItem[] {
	return items.map((item) => {
		const children = item.children ? prepareMobileNavigation(item.children) : [];

		return { ...item, isSubNavigation: false, children };
	});
}

/**
 * Builds the complete application navigation dynamically from Markdown content.
 * Scans all markdown files, skips the root homepage, reads the frontmatter, creates intermediate nodes for
 * directories without their own index file and recursively sorts all items by order and title.
 *
 * @param mobile - If true, dedicated sub-navigation containers are kept as nested groups for mobile drilldown navigation.
 * @returns A fully structured and sorted `AppNavigation` tree.
 */
export function buildAppNavigationFromContent(mobile?: boolean): AppNavigation {
	/*
	 * md/mdx pages are read as frontmatter only (`?raw&page-frontmatter`, see
	 * template/integrations/vite-plugin-page-frontmatter.ts). Importing the page modules
	 * would pull their components and CSS into every page that renders the navigation.
	 * `.astro` pages keep the module glob: their frontmatter is a JS export.
	 */
	const mods = mergePageSources<NavigationFrontmatter, MdModule>(
		import.meta.glob<NavigationFrontmatter>(
			[
				'../../content/pages/**/*.{md,mdx}',
				'!**/_*/**',
				'!**/_*.astro',
				'!**/demo-b2b/**',
				'!**/demo-b2c/**',
				'!**/template-preview/**',
				'!**/de/**',
			],
			{ eager: true, query: '?raw&page-frontmatter', import: 'default' },
		),
		import.meta.glob<MdModule>(
			[
				'../../content/pages/**/*.astro',
				'!**/_*/**',
				'!**/_*.astro',
				'!**/demo-b2b/**',
				'!**/demo-b2c/**',
				'!**/template-preview/**',
				'!**/de/**',
				// The home page carries no nav metadata; excluded so its CSS stays off other pages
				'!../../content/pages/index.astro',
				// Standalone iframe document of the Theme Builder, not a navigation destination
				'!../../content/pages/themebuilder/preview.astro',
			],
			{ eager: true },
		),
	) as Modules;

	// Build DE title map from de/ pages frontmatter
	const deModules = mergePageSources<NavigationFrontmatter, MdModule>(
		import.meta.glob<NavigationFrontmatter>(['../../content/pages/de/**/*.{md,mdx}', '!**/_*/**'], {
			eager: true,
			query: '?raw&page-frontmatter',
			import: 'default',
		}),
	) as Modules;

	const deTitles = new Map<string, string>();
	for (const [key, mod] of Object.entries(deModules)) {
		const unix = key.replace(/\\/g, '/');
		const stripped = unix.replace(/^.*content\/pages\/de\//, '');
		const deRel = stripped
			.replace(/(?:\/index\.(md|mdx|astro)|^index\.(md|mdx|astro))$/, '')
			.replace(/\.(md|mdx|astro)$/, '');
		// Translate DE slug back to EN so it matches the EN navigation keys
		const rel = toEnSlug(deRel);
		const fm = mod.frontmatter ?? mod.default?.frontmatter ?? ({} as NavigationFrontmatter);
		if (fm.title) {
			deTitles.set(rel, fm.title);
		}
	}

	/*
	 * Fallback navigation metadata for .astro pages.
	 *
	 * This function runs in the client bundle as well, because the Shell is
	 * `client:only="react"` and rebuilds the tree there. An .astro module imported
	 * from client code exposes no `frontmatter`, so for those pages the loop below
	 * sees empty frontmatter: the DE title is missing (the DE glob only matches md
	 * and mdx), the EN title falls back to the URL segment, and `order` is lost.
	 *
	 * `titleDe` is required for every DE .astro page. `title` and `order` only need
	 * an entry where the slug-derived title would be wrong or the page is
	 * explicitly positioned — they duplicate the page's own frontmatter and must be
	 * kept in sync with it.
	 */
	const astroNavFallback: Record<string, { title?: string; titleDe: string; order?: number }> = {
		'documentation/foundation/colors': { titleDe: 'Farben' },
		'documentation/foundation/typography': { titleDe: 'Typografie' },
		'documentation/foundation/spacing': { titleDe: 'Abstände' },
		'documentation/foundation/opacity': { titleDe: 'Transparenz' },
		'documentation/foundation/elevation': { titleDe: 'Schattierung' },
		'documentation/foundation/sizing': { titleDe: 'Größen' },
		'documentation/foundation/border-radius': { titleDe: 'Eckenradius' },
		'documentation/foundation/border-width': { titleDe: 'Strichstärke' },
		'documentation/icons': { titleDe: 'Icons' },
		'documentation/get-started': { titleDe: 'Erste Schritte', order: 1 },
		'documentation/releases/release-notes': { titleDe: 'Release Notes' },
		themebuilder: { titleDe: 'Theme Builder', order: 3 },
		'documentation/components/overview': {
			// No `title`: the slug already yields "Overview".
			titleDe: 'Übersicht',
			order: 0,
		},
	};
	for (const [key, fallback] of Object.entries(astroNavFallback)) {
		if (!deTitles.has(key)) deTitles.set(key, fallback.titleDe);
	}

	const nodes = new Map<string, NavigationItem>();
	const overviewRels = new Set<string>();

	for (const [key, mod] of Object.entries(mods)) {
		const rel = strip(key);
		const segments = rel.split('/').filter(Boolean);
		const fm: NavigationFrontmatter =
			mod.frontmatter ?? mod.default?.frontmatter ?? ({} as NavigationFrontmatter);

		if (rel === '') continue;
		if (fm.nav === false) continue;

		const navFallback = astroNavFallback[rel];
		const title =
			fm.title ||
			navFallback?.title ||
			(segments.length ? toTitleFromSegment(segments[segments.length - 1]) : 'Home');
		const hidePage = fm.hidePage === true;
		const isSubNavigation = fm.isSubNavigation ?? false;
		const iconTrailing = fm.iconTrailing;
		const disabled = fm.isMenuItemDisabled === true;
		const order = getOrder(fm) ?? navFallback?.order;
		const status = fm.status;
		const sortChildrenDescending = fm.sortChildrenDescending === true;
		const externalUrl = fm.externalUrl;
		const isProtected = fm.protected === true;
		if (fm.navOverview === true && !hidePage) overviewRels.add(rel);

		const node: NavigationItem = {
			title,
			titleDe: deTitles.get(rel),
			path: hidePage ? undefined : rel,
			isSubNavigation,
			iconTrailing,
			children: [],
			disabled,
			order,
			status,
			sortChildrenDescending,
			externalUrl,
			protected: isProtected,
		};

		// If a placeholder node already exists (created as intermediate directory),
		// merge the file's metadata into it instead of replacing it
		const existing = nodes.get(rel);
		if (existing) {
			existing.title = title;
			existing.titleDe = deTitles.get(rel);
			existing.path = hidePage ? undefined : rel;
			existing.isSubNavigation = isSubNavigation;
			existing.iconTrailing = iconTrailing;
			existing.disabled = disabled;
			existing.order = order;
			existing.status = status;
			existing.sortChildrenDescending = sortChildrenDescending;
			existing.externalUrl = externalUrl;
			existing.protected = isProtected;
		} else {
			nodes.set(rel, node);
		}

		for (let i = 1; i < segments.length; i++) {
			const parentKey = segments.slice(0, i).join('/');
			if (!nodes.has(parentKey)) {
				const parentNode: NavigationItem = {
					title: toTitleFromSegment(segments[i - 1]),
					path: parentKey,
					children: [],
				};
				nodes.set(parentKey, parentNode);
			}
		}
	}

	const roots: Record<string, NavigationItem> = {};
	for (const [rel, node] of nodes) {
		const segments = rel.split('/').filter(Boolean);
		if (segments.length <= 1) {
			roots[rel] = roots[rel] ?? node;
		} else {
			const parentKey = segments.slice(0, segments.length - 1).join('/');
			const parent = nodes.get(parentKey);
			if (parent) ensureChild(parent, node);
		}
	}

	// Only groups need the entry; a page without children already renders as a link.
	// The entry is a regular leaf, so it renders as a real link (href, new tab,
	// aria-current) and the group header keeps its plain toggle behavior.
	for (const rel of overviewRels) {
		const node = nodes.get(rel);
		if (!node?.path || !node.children?.length) continue;
		node.children.unshift({
			title: 'Overview',
			titleDe: 'Übersicht',
			path: node.path,
			children: [],
			order: Number.MIN_SAFE_INTEGER,
		});
	}

	const appNav: AppNavigation = (
		mobile ? prepareMobileNavigation(Object.values(roots)) : Object.values(roots)
	).sort(compareNav) as NavigationItem[];
	appNav.forEach(sortTree);

	return appNav;
}

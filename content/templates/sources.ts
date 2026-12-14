import type { ComponentType } from 'react';

/**
 * Build-time access to the template files. Kept apart from registry.ts, so the client
 * bundle of the preview only pulls in the React modules, not the raw sources.
 *
 * An example can consist of several files per framework (see templates-documentation.md, "Files of an
 * example"): the entry file `<id>.tsx` / `<id>.angular.ts` / `<id>.vue` and optional
 * parts next to it, e.g. `page-content-footer.tsx`. One CSS file `<id>.css` is shared by all.
 */
const reactModules = import.meta.glob<{ default: ComponentType<Record<string, unknown>> }>(
	'./*/*.tsx',
	{ eager: true },
);

const rawSources = import.meta.glob<string>(
	['./*/*.tsx', './*/*.angular.ts', './*/*.vue', './*/*.css'],
	{ eager: true, query: '?raw', import: 'default' },
);

export type TemplateFile = {
	/** File name as used in a project, e.g. `page-content-footer.component.ts` for Angular. */
	name: string;
	code: string;
	/** Shiki language id. */
	lang: string;
};

export type TemplateFiles = {
	react: TemplateFile[];
	angular: TemplateFile[];
	vue: TemplateFile[];
	css?: TemplateFile;
};

export function getTemplateComponent(id: string): ComponentType<Record<string, unknown>> {
	const mod = reactModules[`./${id}/${id}.tsx`];
	if (!mod) throw new Error(`Template "${id}" has no React file ./${id}/${id}.tsx`);
	return mod.default;
}

/**
 * All files of one framework, the entry file first, the parts in alphabetical order.
 * `rename` maps the file name in this repository to the name used in a project.
 */
function collect(
	id: string,
	suffix: string,
	lang: string,
	rename: (file: string) => string = (file) => file,
): TemplateFile[] {
	const prefix = `./${id}/`;
	const entry = `${id}${suffix}`;
	return (
		Object.entries(rawSources)
			.filter(([path]) => path.startsWith(prefix) && path.endsWith(suffix))
			.map(([path, code]) => ({ file: path.slice(prefix.length), code }))
			// `.tsx` must not pick up other suffixes, `.angular.ts` is not a React file
			.filter(({ file }) => !file.slice(0, -suffix.length).includes('.'))
			.sort((a, b) => (a.file === entry ? -1 : b.file === entry ? 1 : a.file.localeCompare(b.file)))
			.map(({ file, code }) => ({ name: rename(file), code, lang }))
	);
}

export function getTemplateFiles(id: string): TemplateFiles {
	const react = collect(id, '.tsx', 'tsx');
	if (!react.length) throw new Error(`Template "${id}" has no React file ./${id}/${id}.tsx`);
	const css = rawSources[`./${id}/${id}.css`];
	return {
		react,
		// `.angular.ts` keeps the files out of the type check (tsconfig.json). In a project
		// they follow the Angular naming, which the imports between the parts already use.
		angular: collect(id, '.angular.ts', 'angular-ts', (file) =>
			file.replace(/\.angular\.ts$/, '.component.ts'),
		),
		vue: collect(id, '.vue', 'vue'),
		css: css ? { name: `${id}.css`, code: css, lang: 'css' } : undefined,
	};
}

import type { TemplateExampleMeta } from './meta';

export type { TemplateExampleMeta } from './meta';

/**
 * Registry of all template examples, collected from `./<id>/<id>.meta.ts`.
 * Conventions for the files of an example: see templates-documentation.md in this folder.
 */
const metaModules = import.meta.glob<{ default: TemplateExampleMeta }>('./*/*.meta.ts', {
	eager: true,
});

export const templateExamples: Record<string, TemplateExampleMeta> = Object.fromEntries(
	Object.entries(metaModules).map(([path, mod]) => [path.split('/')[1], mod.default]),
);

/**
 * Element ids for TemplateExample.astro. Astro runs the frontmatter on every render, so the
 * counter lives here, in module scope. It only grows during a build, which keeps the ids
 * unique on a page even when the same template is embedded twice.
 */
let count = 0;

export function nextTemplateExampleId(id: string): string {
	count += 1;
	return `template-${id}-${count}`;
}

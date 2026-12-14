import type { ComponentType, ReactElement } from 'react';

/**
 * Renders one template example by id. Used by the preview route with `client:load`:
 * Astro can only hydrate a statically imported component, so this wrapper resolves the
 * example from the glob instead of the page.
 */
const modules = import.meta.glob<{ default: ComponentType<Record<string, unknown>> }>('./*/*.tsx', {
	eager: true,
});

type Props = {
	id: string;
	previewProps?: Record<string, unknown>;
};

export default function TemplateRenderer({ id, previewProps = {} }: Props): ReactElement | null {
	const Template = modules[`./${id}/${id}.tsx`]?.default;
	return Template ? <Template {...previewProps} /> : null;
}

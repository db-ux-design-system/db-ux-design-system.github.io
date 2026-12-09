/**
 * Type and helpers for the `<id>.meta.ts` file of a template example. Kept apart from
 * registry.ts, which imports all meta files: a meta file importing the registry would be
 * a circular import.
 */
export type TemplateExampleMeta = {
	/** Name of the example, used as accessible name of the preview. */
	title: string;
	/**
	 * - `component`: an element, centered on the preview stage, height follows the content
	 * - `section`: a full-width area, e.g. a footer, height follows the content
	 * - `page`: a full page with its own Shell, fixed viewport height
	 */
	kind: 'component' | 'section' | 'page';
	/**
	 * Height in px. `page`: the desktop viewport (default 800). `component` and `section`:
	 * a minimum, e.g. to leave room for an open menu.
	 */
	height?: number;
	/** Figma frame of the example, `node-id` in the URL. */
	figmaUrl?: string;
	/** Props only for the preview, e.g. to show a dialog open. Not part of the code tabs. */
	previewProps?: Record<string, unknown>;
};

/** Link to a frame of the Figma file "DB UX – Templates", e.g. `templateFigmaUrl('24-13411')`. */
export const templateFigmaUrl = (nodeId: string) =>
	`https://www.figma.com/design/Gjnk5xIEDvubKxXlWRKiHo/DB-UX---Templates?node-id=${nodeId}`;

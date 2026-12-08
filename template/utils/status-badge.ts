/** Badge semantics used for page statuses. */
export type StatusBadgeSemantic = 'informational' | 'warning' | 'critical' | 'neutral';

/**
 * Label and semantic of the status badge for each page status. Shared by the navigation
 * (Shell/control-panel/nav-item.tsx), the Components index (ChildPageOverview) and the
 * Component Overview headings, so a status looks the same everywhere.
 *
 * `stable` has no badge on purpose: it is the default and needs no marker.
 */
export const STATUS_BADGES: Record<string, { label: string; semantic: StatusBadgeSemantic }> = {
	concept: { label: 'Concept', semantic: 'warning' },
	beta: { label: 'Beta', semantic: 'informational' },
	deprecated: { label: 'Deprecated', semantic: 'critical' },
	legacy: { label: 'Legacy', semantic: 'warning' },
	sub: { label: 'Sub', semantic: 'neutral' },
};

/** Badge for a status, or `undefined` for `stable`, no status and unknown values. */
export const getStatusBadge = (status?: string) => (status ? STATUS_BADGES[status] : undefined);

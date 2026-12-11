import { useEffect, useRef, useState, type FocusEvent, type KeyboardEvent } from 'react';
import { DBButton, DBCard, DBStack, DBTooltip } from '@db-ux/react-core-components';
import './action-bar-zoom.css';

type ActionBarZoomProps = {
	/** Zoom level in percent on the first render. */
	defaultZoom?: number;
	onZoomChange?: (zoom: number) => void;
};

const MIN_ZOOM = 50;
const MAX_ZOOM = 200;
const STEP = 25;
const DEFAULT_ZOOM = 100;

// Roving tabindex: only one button of the toolbar is a tab stop, so Tab enters the toolbar
// on the last focused button. A disabled button can not take the focus, the first enabled
// one becomes the tab stop instead
const setTabStop = (toolbar: HTMLElement, active?: EventTarget | null) => {
	const buttons = Array.from(toolbar.querySelectorAll<HTMLButtonElement>('button'));
	const enabled = buttons.filter((button) => !button.disabled);
	const stop = enabled.find((button) => button === active) ?? enabled[0];
	for (const button of buttons) button.tabIndex = button === stop ? 0 : -1;
};

// Arrow keys, Home and End move the focus between the buttons of the toolbar
const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
	const buttons = Array.from(event.currentTarget.querySelectorAll<HTMLButtonElement>('button'));
	const index = buttons.indexOf(document.activeElement as HTMLButtonElement);
	const targets: Record<string, number> = {
		ArrowRight: (index + 1) % buttons.length,
		ArrowLeft: (index - 1 + buttons.length) % buttons.length,
		Home: 0,
		End: buttons.length - 1,
	};
	if (index < 0 || !(event.key in targets)) return;
	event.preventDefault();
	buttons[targets[event.key]]?.focus();
};

// The focused button becomes the tab stop, whether reached by arrow key, Tab or click
const handleFocusIn = (event: FocusEvent<HTMLElement>) =>
	setTabStop(event.currentTarget, event.target);

export default function ActionBarZoom({
	defaultZoom = DEFAULT_ZOOM,
	onZoomChange,
}: ActionBarZoomProps) {
	const toolbar = useRef<HTMLDivElement>(null);
	const [zoom, setZoom] = useState(defaultZoom);

	useEffect(() => {
		if (toolbar.current) setTabStop(toolbar.current);
	}, []);

	const apply = (next: number) => {
		if (next === zoom) return;
		setZoom(next);
		onZoomChange?.(next);
	};
	const change = (delta: number) => apply(Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, zoom + delta)));

	return (
		<DBCard
			ref={toolbar}
			role="toolbar"
			aria-label="Zoom"
			elevationLevel="1"
			spacing="none"
			onKeyDown={handleKeyDown}
			onFocus={handleFocusIn}
		>
			<DBStack direction="row" gap="none" alignment="center" className="action-bar-zoom-buttons">
				{/* aria-disabled keeps the button focusable at the limit, disabled would drop the focus */}
				<DBButton
					type="button"
					variant="ghost"
					icon="minus"
					noText
					aria-disabled={zoom <= MIN_ZOOM}
					onClick={() => change(-STEP)}
				>
					Zoom out
					<DBTooltip variant="label">Zoom out</DBTooltip>
				</DBButton>
				{/* Shows the current value and resets it to 100 % */}
				<DBButton
					type="button"
					variant="ghost"
					className="action-bar-zoom-value"
					onClick={() => apply(DEFAULT_ZOOM)}
				>
					{zoom}%<DBTooltip>Reset to {DEFAULT_ZOOM}%</DBTooltip>
				</DBButton>
				{/* Announces the new value to screen readers after each change */}
				<span role="status" data-visually-hidden="true">
					Zoom {zoom}%
				</span>
				<DBButton
					type="button"
					variant="ghost"
					icon="plus"
					noText
					aria-disabled={zoom >= MAX_ZOOM}
					onClick={() => change(STEP)}
				>
					Zoom in
					<DBTooltip variant="label">Zoom in</DBTooltip>
				</DBButton>
			</DBStack>
		</DBCard>
	);
}

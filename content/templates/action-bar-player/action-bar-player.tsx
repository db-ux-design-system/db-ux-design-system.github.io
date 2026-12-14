import { useEffect, useRef, useState, type FocusEvent, type KeyboardEvent } from 'react';
import { DBButton, DBCard, DBStack, DBTooltip } from '@db-ux/react-core-components';
import './action-bar-player.css';

type ActionBarPlayerProps = {
	onPrevious?: () => void;
	onPlayingChange?: (playing: boolean) => void;
	onNext?: () => void;
};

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

export default function ActionBarPlayer({
	onPrevious,
	onPlayingChange,
	onNext,
}: ActionBarPlayerProps) {
	const toolbar = useRef<HTMLDivElement>(null);
	const [playing, setPlaying] = useState(false);

	useEffect(() => {
		if (toolbar.current) setTabStop(toolbar.current);
	}, []);
	// The label names the action the button performs next
	const playLabel = playing ? 'Pause' : 'Play';

	const toggle = () => {
		setPlaying(!playing);
		onPlayingChange?.(!playing);
	};

	return (
		<DBCard
			ref={toolbar}
			role="toolbar"
			aria-label="Player"
			elevationLevel="1"
			spacing="none"
			onKeyDown={handleKeyDown}
			onFocus={handleFocusIn}
		>
			<DBStack direction="row" gap="none" className="action-bar-player-buttons">
				<DBButton type="button" variant="ghost" icon="skip_backward" noText onClick={onPrevious}>
					Previous
					<DBTooltip variant="label">Previous</DBTooltip>
				</DBButton>
				<DBButton
					type="button"
					variant="ghost"
					icon={playing ? 'pause' : 'play'}
					noText
					onClick={toggle}
				>
					{playLabel}
					<DBTooltip variant="label">{playLabel}</DBTooltip>
				</DBButton>
				<DBButton type="button" variant="ghost" icon="skip_forward" noText onClick={onNext}>
					Next
					<DBTooltip variant="label">Next</DBTooltip>
				</DBButton>
			</DBStack>
		</DBCard>
	);
}

import { useState, type KeyboardEvent } from 'react';
import { DBButton, DBCard, DBStack, DBTooltip } from '@db-ux/react-core-components';
import './action-bar-player.css';

type ActionBarPlayerProps = {
	onPrevious?: () => void;
	onPlayingChange?: (playing: boolean) => void;
	onNext?: () => void;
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

export default function ActionBarPlayer({
	onPrevious,
	onPlayingChange,
	onNext,
}: ActionBarPlayerProps) {
	const [playing, setPlaying] = useState(false);
	// The label names the action the button performs next
	const playLabel = playing ? 'Pause' : 'Play';

	const toggle = () => {
		setPlaying(!playing);
		onPlayingChange?.(!playing);
	};

	return (
		<DBCard
			role="toolbar"
			aria-label="Player"
			elevationLevel="1"
			spacing="none"
			onKeyDown={handleKeyDown}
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

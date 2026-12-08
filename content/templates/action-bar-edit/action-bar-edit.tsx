import { useEffect, useRef, type FocusEvent, type KeyboardEvent } from 'react';
import { DBButton, DBCard, DBDivider, DBStack, DBTooltip } from '@db-ux/react-core-components';
import './action-bar-edit.css';

type ActionBarEditProps = {
	onEdit?: () => void;
	onDuplicate?: () => void;
	onDelete?: () => void;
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
	const buttons = Array.from(
		event.currentTarget.querySelectorAll<HTMLButtonElement>('button:not(:disabled)'),
	);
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

export default function ActionBarEdit({ onEdit, onDuplicate, onDelete }: ActionBarEditProps) {
	const toolbar = useRef<HTMLDivElement>(null);

	useEffect(() => {
		if (toolbar.current) setTabStop(toolbar.current);
	}, []);

	return (
		<DBCard
			ref={toolbar}
			role="toolbar"
			aria-label="File actions"
			elevationLevel="1"
			spacing="none"
			onKeyDown={handleKeyDown}
			onFocus={handleFocusIn}
		>
			<DBStack direction="row" gap="none" alignment="center" className="action-bar-edit-buttons">
				<DBButton type="button" variant="ghost" icon="pen" noText onClick={onEdit}>
					Edit
					<DBTooltip variant="label">Edit</DBTooltip>
				</DBButton>
				<DBButton type="button" variant="ghost" icon="copy" noText onClick={onDuplicate}>
					Duplicate
					<DBTooltip variant="label">Duplicate</DBTooltip>
				</DBButton>
				<DBDivider variant="vertical" margin="none" />
				{/* data-color marks the destructive action */}
				<DBButton
					type="button"
					variant="filled"
					icon="bin"
					noText
					data-color="critical"
					onClick={onDelete}
				>
					Delete
					<DBTooltip variant="label">Delete</DBTooltip>
				</DBButton>
			</DBStack>
		</DBCard>
	);
}

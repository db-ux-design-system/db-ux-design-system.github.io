import type { KeyboardEvent } from 'react';
import { DBButton, DBCard, DBDivider, DBStack, DBTooltip } from '@db-ux/react-core-components';
import './action-bar-edit.css';

type ActionBarEditProps = {
	onEdit?: () => void;
	onDuplicate?: () => void;
	onDelete?: () => void;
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

export default function ActionBarEdit({ onEdit, onDuplicate, onDelete }: ActionBarEditProps) {
	return (
		<DBCard
			role="toolbar"
			aria-label="File actions"
			elevationLevel="1"
			spacing="none"
			onKeyDown={handleKeyDown}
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

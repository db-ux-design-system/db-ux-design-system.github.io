import { useState, type KeyboardEvent } from 'react';
import {
	DBButton,
	DBDivider,
	DBIcon,
	DBParagraph,
	DBPopover,
	DBStack,
	DBTooltip,
} from '@db-ux/react-core-components';
import './menu-context.css';

type FileAction = 'rename' | 'duplicate' | 'move' | 'delete';

type MenuContextProps = {
	fileName?: string;
	/** Opens the menu on the first render. */
	defaultOpen?: boolean;
	onAction?: (action: FileAction) => void;
};

const actions: { action: FileAction; label: string }[] = [
	{ action: 'rename', label: 'Rename' },
	{ action: 'duplicate', label: 'Duplicate' },
	{ action: 'move', label: 'Move' },
];

export default function MenuContext({
	fileName = 'Annual report.pdf',
	defaultOpen = false,
	onAction,
}: MenuContextProps) {
	const [open, setOpen] = useState(defaultOpen);

	const run = (action: FileAction) => {
		setOpen(false);
		onAction?.(action);
	};

	// Escape closes the menu and moves the focus back to the trigger
	const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
		if (event.key === 'Escape' && open) {
			setOpen(false);
			event.currentTarget.querySelector('button')?.focus();
		}
	};

	return (
		<DBStack direction="row" gap="small" alignment="center">
			<DBIcon icon="document" />
			<DBParagraph>{fileName}</DBParagraph>
			{/* `open` switches the Popover from hover/focus to click */}
			<DBPopover
				open={open}
				placement="bottom-end"
				spacing="small"
				onKeyDown={handleKeyDown}
				trigger={
					<DBButton
						type="button"
						variant="ghost"
						icon="more_vertical"
						noText
						onClick={() => setOpen(!open)}
					>
						{`Actions for ${fileName}`}
						<DBTooltip variant="label" placement="top">
							{`Actions for ${fileName}`}
						</DBTooltip>
					</DBButton>
				}
			>
				<ul className="menu-context-list">
					{actions.map(({ action, label }) => (
						<li key={action}>
							<DBButton type="button" variant="ghost" width="full" onClick={() => run(action)}>
								{label}
							</DBButton>
						</li>
					))}
					<li role="presentation">
						<DBDivider />
					</li>
					<li>
						{/* data-color marks the destructive action */}
						<DBButton
							type="button"
							variant="filled"
							width="full"
							data-color="critical"
							onClick={() => run('delete')}
						>
							Delete
						</DBButton>
					</li>
				</ul>
			</DBPopover>
		</DBStack>
	);
}

import { useState, type KeyboardEvent } from 'react';
import { DBButton, DBDivider, DBPopover } from '@db-ux/react-core-components';
import './menu-user.css';

type MenuUserProps = {
	userName?: string;
	/** Opens the menu on the first render. */
	defaultOpen?: boolean;
	onSetStatus?: () => void;
	onSettings?: () => void;
	onSignOut?: () => void;
};

export default function MenuUser({
	userName = 'Alex Miller',
	defaultOpen = false,
	onSetStatus,
	onSettings,
	onSignOut,
}: MenuUserProps) {
	const [open, setOpen] = useState(defaultOpen);

	// Closes the menu before the action runs
	const run = (action?: () => void) => {
		setOpen(false);
		action?.();
	};

	// Escape closes the menu and moves the focus back to the trigger
	const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
		if (event.key === 'Escape' && open) {
			setOpen(false);
			event.currentTarget.querySelector('button')?.focus();
		}
	};

	return (
		// `open` switches the Popover from hover/focus to click
		<DBPopover
			open={open}
			placement="bottom-end"
			spacing="small"
			onKeyDown={handleKeyDown}
			trigger={
				<DBButton type="button" variant="ghost" icon="person" onClick={() => setOpen(!open)}>
					{userName}
				</DBButton>
			}
		>
			<ul className="menu-user-list">
				<li>
					<DBButton
						type="button"
						variant="ghost"
						width="full"
						icon="face_smiling"
						onClick={() => run(onSetStatus)}
					>
						Set status
					</DBButton>
				</li>
				<li>
					<DBButton
						type="button"
						variant="ghost"
						width="full"
						icon="gear_wheel"
						onClick={() => run(onSettings)}
					>
						Settings
					</DBButton>
				</li>
				<li role="presentation">
					<DBDivider />
				</li>
				<li>
					{/* data-color marks the action that ends the session */}
					<DBButton
						type="button"
						variant="filled"
						width="full"
						icon="log_out"
						data-color="critical"
						onClick={() => run(onSignOut)}
					>
						Sign out
					</DBButton>
				</li>
			</ul>
		</DBPopover>
	);
}

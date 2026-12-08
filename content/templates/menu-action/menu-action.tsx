import { useState, type KeyboardEvent } from 'react';
import { DBButton, DBPopover } from '@db-ux/react-core-components';
import './menu-action.css';

type MenuActionProps = {
	/** Opens the menu on the first render. */
	defaultOpen?: boolean;
	onSelect?: (format: string) => void;
};

const formats = ['JPG', 'PNG'];

export default function MenuAction({ defaultOpen = false, onSelect }: MenuActionProps) {
	const [open, setOpen] = useState(defaultOpen);

	const select = (format: string) => {
		setOpen(false);
		onSelect?.(format);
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
				<DBButton
					type="button"
					variant="brand"
					iconTrailing="chevron_down"
					onClick={() => setOpen(!open)}
				>
					Save
				</DBButton>
			}
		>
			<ul className="menu-action-list">
				{formats.map((format) => (
					<li key={format}>
						<DBButton type="button" variant="ghost" width="full" onClick={() => select(format)}>
							{`As ${format}`}
						</DBButton>
					</li>
				))}
			</ul>
		</DBPopover>
	);
}

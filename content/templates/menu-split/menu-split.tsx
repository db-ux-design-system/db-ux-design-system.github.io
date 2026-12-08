import { useState, type KeyboardEvent } from 'react';
import { DBButton, DBPopover, DBStack, DBTooltip } from '@db-ux/react-core-components';
import './menu-split.css';

type MenuSplitProps = {
	/** Opens the menu on the first render. */
	defaultOpen?: boolean;
	onSave?: () => void;
	onFormatSelect?: (format: string) => void;
};

const formats = ['JPG', 'PNG'];

export default function MenuSplit({ defaultOpen = false, onSave, onFormatSelect }: MenuSplitProps) {
	const [open, setOpen] = useState(defaultOpen);

	const choose = (format: string) => {
		setOpen(false);
		onFormatSelect?.(format);
	};

	// Escape closes the menu and moves the focus back to the trigger
	const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
		if (event.key === 'Escape' && open) {
			setOpen(false);
			event.currentTarget.querySelector('button')?.focus();
		}
	};

	return (
		<DBStack direction="row" gap="3x-small" width="auto">
			<DBButton type="button" variant="brand" onClick={onSave}>
				Save
			</DBButton>
			{/* `open` switches the Popover from hover/focus to click */}
			<DBPopover
				open={open}
				placement="bottom-end"
				spacing="small"
				onKeyDown={handleKeyDown}
				trigger={
					<DBButton
						type="button"
						variant="brand"
						icon="chevron_down"
						noText
						onClick={() => setOpen(!open)}
					>
						More save options
						<DBTooltip variant="label" placement="top">
							More save options
						</DBTooltip>
					</DBButton>
				}
			>
				<ul className="menu-split-list">
					{formats.map((format) => (
						<li key={format}>
							<DBButton type="button" variant="ghost" width="full" onClick={() => choose(format)}>
								{`Save as ${format}`}
							</DBButton>
						</li>
					))}
				</ul>
			</DBPopover>
		</DBStack>
	);
}

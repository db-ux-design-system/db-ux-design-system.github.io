import { useState, type KeyboardEvent } from 'react';
import { DBButton, DBPopover } from '@db-ux/react-core-components';
import './menu-language.css';

type MenuLanguageProps = {
	/** Language code of the current language. */
	defaultLanguage?: string;
	/** Opens the menu on the first render. */
	defaultOpen?: boolean;
	onChange?: (language: string) => void;
};

const languages = [
	{ code: 'de', label: 'Deutsch' },
	{ code: 'en', label: 'English' },
];

export default function MenuLanguage({
	defaultLanguage = 'en',
	defaultOpen = false,
	onChange,
}: MenuLanguageProps) {
	const [open, setOpen] = useState(defaultOpen);
	const [language, setLanguage] = useState(defaultLanguage);
	const current = languages.find(({ code }) => code === language);

	const select = (code: string) => {
		setOpen(false);
		setLanguage(code);
		onChange?.(code);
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
				<DBButton type="button" variant="ghost" icon="globe" onClick={() => setOpen(!open)}>
					{current?.label}
				</DBButton>
			}
		>
			<ul className="menu-language-list">
				{languages.map(({ code, label }) => (
					<li key={code}>
						{/* lang lets screen readers pronounce the name in its own language */}
						<DBButton
							type="button"
							variant="ghost"
							width="full"
							lang={code}
							iconTrailing={code === language ? 'check' : undefined}
							aria-current={code === language ? 'true' : undefined}
							onClick={() => select(code)}
						>
							{label}
						</DBButton>
					</li>
				))}
			</ul>
		</DBPopover>
	);
}

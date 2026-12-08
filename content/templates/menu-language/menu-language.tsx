import { useState, type KeyboardEvent } from 'react';
import { DBButton, DBPopover } from '@db-ux/react-core-components';
import './menu-language.css';

type MenuLanguageProps = {
	/** Language code of the current language. */
	defaultLanguage?: string;
	/** Opens the menu on the first render. */
	defaultOpen?: boolean;
	onLanguageChange?: (language: string) => void;
};

const languages = [
	{ code: 'de', label: 'Deutsch' },
	{ code: 'en', label: 'English' },
	{ code: 'es', label: 'Español' },
	{ code: 'fr', label: 'Français' },
	{ code: 'it', label: 'Italiano' },
];

export default function MenuLanguage({
	defaultLanguage = 'en',
	defaultOpen = false,
	onLanguageChange,
}: MenuLanguageProps) {
	const [open, setOpen] = useState(defaultOpen);
	const [language, setLanguage] = useState(defaultLanguage);
	const current = languages.find(({ code }) => code === language);

	const choose = (code: string) => {
		setOpen(false);
		setLanguage(code);
		onLanguageChange?.(code);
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
							onClick={() => choose(code)}
						>
							{label}
						</DBButton>
					</li>
				))}
			</ul>
		</DBPopover>
	);
}

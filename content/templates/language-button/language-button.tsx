import { useState } from 'react';
import { DBButton, DBTooltip } from '@db-ux/react-core-components';

type Language = 'en' | 'de';

const LANGUAGES: Record<Language, string> = { en: 'English', de: 'Deutsch' };

type LanguageButtonProps = {
	/** Language on the first render. */
	defaultLanguage?: Language;
	onLanguageChange?: (language: Language) => void;
};

export default function LanguageButton({
	defaultLanguage = 'en',
	onLanguageChange,
}: LanguageButtonProps) {
	const [language, setLanguage] = useState<Language>(defaultLanguage);
	const next: Language = language === 'en' ? 'de' : 'en';

	// Two languages: each click switches to the other one
	const toggle = () => {
		setLanguage(next);
		onLanguageChange?.(next);
	};

	return (
		// The button shows the current language, the tooltip names the language it switches to
		<DBButton type="button" variant="ghost" icon="globe" onClick={toggle}>
			<span lang={language}>{LANGUAGES[language]}</span>
			<DBTooltip>
				Switch to <span lang={next}>{LANGUAGES[next]}</span>
			</DBTooltip>
		</DBButton>
	);
}

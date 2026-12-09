import { useState } from 'react';
import { DBButton, DBTooltip } from '@db-ux/react-core-components';

type Language = 'en' | 'de';

const LANGUAGES: Record<Language, { code: string; name: string }> = {
	en: { code: 'EN', name: 'English' },
	de: { code: 'DE', name: 'Deutsch' },
};

type LanguageButtonShortProps = {
	/** Language on the first render. */
	defaultLanguage?: Language;
	onLanguageChange?: (language: Language) => void;
};

export default function LanguageButtonShort({
	defaultLanguage = 'en',
	onLanguageChange,
}: LanguageButtonShortProps) {
	const [language, setLanguage] = useState<Language>(defaultLanguage);
	const next: Language = language === 'en' ? 'de' : 'en';

	// Two languages: each click switches to the other one
	const toggle = () => {
		setLanguage(next);
		onLanguageChange?.(next);
	};

	return (
		// The code alone is not self-explanatory: the tooltip names the current language and
		// the language the button switches to
		<DBButton type="button" variant="ghost" onClick={toggle}>
			{LANGUAGES[language].code}
			<DBTooltip>
				<span lang={language}>{LANGUAGES[language].name}</span>, switch to{' '}
				<span lang={next}>{LANGUAGES[next].name}</span>
			</DBTooltip>
		</DBButton>
	);
}

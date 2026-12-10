import { Component, computed, input, output, signal, type OnInit } from '@angular/core';
import { DBButton, DBTooltip } from '@db-ux/ngx-core-components';

type Language = 'en' | 'de';

const LANGUAGES: Record<Language, { code: string; name: string }> = {
	en: { code: 'EN', name: 'English' },
	de: { code: 'DE', name: 'Deutsch' },
};

@Component({
	selector: 'app-language-button-short',
	standalone: true,
	imports: [DBButton, DBTooltip],
	template: `
		<!-- The code alone is not self-explanatory: the tooltip names the current language and the
		     language the button switches to -->
		<db-button type="button" variant="ghost" (click)="toggle()">
			{{ languages[language()].code }}
			<db-tooltip>
				<span [lang]="language()">{{ languages[language()].name }}</span
				>, switch to
				<span [lang]="next()">{{ languages[next()].name }}</span>
			</db-tooltip>
		</db-button>
	`,
})
export class LanguageButtonShortComponent implements OnInit {
	/** Language on the first render. */
	readonly defaultLanguage = input<Language>('en');
	readonly languageChange = output<Language>();

	protected readonly languages = LANGUAGES;
	protected readonly language = signal<Language>('en');
	protected readonly next = computed<Language>(() => (this.language() === 'en' ? 'de' : 'en'));

	ngOnInit() {
		this.language.set(this.defaultLanguage());
	}

	// Two languages: each click switches to the other one
	protected toggle() {
		this.language.set(this.next());
		this.languageChange.emit(this.language());
	}
}

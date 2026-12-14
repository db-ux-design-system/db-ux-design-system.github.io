import { Component, computed, input, output, signal, type OnInit } from '@angular/core';
import { DBButton, DBTooltip } from '@db-ux/ngx-core-components';

type Language = 'en' | 'de';

const LANGUAGES: Record<Language, string> = { en: 'English', de: 'Deutsch' };

@Component({
	selector: 'app-language-button',
	standalone: true,
	imports: [DBButton, DBTooltip],
	template: `
		<!-- The button shows the current language, the tooltip names the language it switches to -->
		<db-button type="button" variant="ghost" icon="globe" (click)="toggle()">
			<span [lang]="language()">{{ languages[language()] }}</span>
			<db-tooltip>
				Switch to <span [lang]="next()">{{ languages[next()] }}</span>
			</db-tooltip>
		</db-button>
	`,
})
export class LanguageButtonComponent implements OnInit {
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

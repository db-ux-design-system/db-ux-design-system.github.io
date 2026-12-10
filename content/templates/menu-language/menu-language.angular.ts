import {
	Component,
	computed,
	input,
	output,
	signal,
	ViewEncapsulation,
	type OnInit,
} from '@angular/core';
import { DBButton, DBPopover } from '@db-ux/ngx-core-components';

@Component({
	selector: 'app-menu-language',
	standalone: true,
	imports: [DBButton, DBPopover],
	styleUrl: './menu-language.css',
	// The styles reach the buttons inside db-button
	encapsulation: ViewEncapsulation.None,
	template: `
		<!-- [open] switches the Popover from hover/focus to click -->
		<db-popover
			[open]="open()"
			placement="bottom-end"
			spacing="small"
			(keydown)="handleKeyDown($event)"
		>
			<db-button trigger type="button" variant="ghost" icon="globe" (click)="open.set(!open())">
				{{ current()?.label }}
			</db-button>
			<ul class="menu-language-list">
				@for (item of languages; track item.code) {
					<li>
						<!-- lang lets screen readers pronounce the name in its own language -->
						<db-button
							type="button"
							variant="ghost"
							width="full"
							[attr.lang]="item.code"
							[iconTrailing]="item.code === language() ? 'check' : undefined"
							[attr.aria-current]="item.code === language() ? 'true' : null"
							(click)="choose(item.code)"
						>
							{{ item.label }}
						</db-button>
					</li>
				}
			</ul>
		</db-popover>
	`,
})
export class MenuLanguageComponent implements OnInit {
	/** Language code of the current language. */
	readonly defaultLanguage = input('en');
	/** Opens the menu on the first render. */
	readonly defaultOpen = input(false);
	readonly languageChange = output<string>();

	protected readonly languages = [
		{ code: 'de', label: 'Deutsch' },
		{ code: 'en', label: 'English' },
		{ code: 'es', label: 'Español' },
		{ code: 'fr', label: 'Français' },
		{ code: 'it', label: 'Italiano' },
	];
	protected readonly open = signal(false);
	protected readonly language = signal('en');
	protected readonly current = computed(() =>
		this.languages.find(({ code }) => code === this.language()),
	);

	ngOnInit() {
		this.open.set(this.defaultOpen());
		this.language.set(this.defaultLanguage());
	}

	protected choose(code: string) {
		this.open.set(false);
		this.language.set(code);
		this.languageChange.emit(code);
	}

	// Escape closes the menu and moves the focus back to the trigger
	protected handleKeyDown(event: KeyboardEvent) {
		if (event.key === 'Escape' && this.open()) {
			this.open.set(false);
			(event.currentTarget as HTMLElement).querySelector('button')?.focus();
		}
	}
}

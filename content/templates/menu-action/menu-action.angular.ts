import { Component, input, output, signal, ViewEncapsulation, type OnInit } from '@angular/core';
import { DBButton, DBPopover } from '@db-ux/ngx-core-components';

@Component({
	selector: 'app-menu-action',
	standalone: true,
	imports: [DBButton, DBPopover],
	styleUrl: './menu-action.css',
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
			<db-button
				trigger
				type="button"
				variant="brand"
				iconTrailing="chevron_down"
				(click)="open.set(!open())"
			>
				Save
			</db-button>
			<ul class="menu-action-list">
				@for (format of formats; track format) {
					<li>
						<db-button type="button" variant="ghost" width="full" (click)="choose(format)">
							As {{ format }}
						</db-button>
					</li>
				}
			</ul>
		</db-popover>
	`,
})
export class MenuActionComponent implements OnInit {
	/** Opens the menu on the first render. */
	readonly defaultOpen = input(false);
	readonly formatSelect = output<string>();

	protected readonly formats = ['JPG', 'PNG'];
	protected readonly open = signal(false);

	ngOnInit() {
		this.open.set(this.defaultOpen());
	}

	protected choose(format: string) {
		this.open.set(false);
		this.formatSelect.emit(format);
	}

	// Escape closes the menu and moves the focus back to the trigger
	protected handleKeyDown(event: KeyboardEvent) {
		if (event.key === 'Escape' && this.open()) {
			this.open.set(false);
			(event.currentTarget as HTMLElement).querySelector('button')?.focus();
		}
	}
}

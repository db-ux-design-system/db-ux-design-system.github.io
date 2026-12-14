import { Component, input, output, signal, ViewEncapsulation, type OnInit } from '@angular/core';
import { DBButton, DBPopover, DBStack, DBTooltip } from '@db-ux/ngx-core-components';

@Component({
	selector: 'app-menu-split',
	standalone: true,
	imports: [DBButton, DBPopover, DBStack, DBTooltip],
	styleUrl: './menu-split.css',
	// The styles reach the buttons inside db-button
	encapsulation: ViewEncapsulation.None,
	template: `
		<db-stack direction="row" gap="3x-small" width="auto">
			<db-button type="button" variant="brand" (click)="save.emit()">Save</db-button>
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
					icon="chevron_down"
					[noText]="true"
					(click)="open.set(!open())"
				>
					More save options
					<db-tooltip variant="label" placement="top">More save options</db-tooltip>
				</db-button>
				<ul class="menu-split-list">
					@for (format of formats; track format) {
						<li>
							<db-button type="button" variant="ghost" width="full" (click)="choose(format)">
								Save as {{ format }}
							</db-button>
						</li>
					}
				</ul>
			</db-popover>
		</db-stack>
	`,
})
export class MenuSplitComponent implements OnInit {
	/** Opens the menu on the first render. */
	readonly defaultOpen = input(false);
	readonly save = output<void>();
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

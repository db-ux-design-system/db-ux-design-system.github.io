import { Component, input, output, signal, ViewEncapsulation, type OnInit } from '@angular/core';
import {
	DBButton,
	DBDivider,
	DBIcon,
	DBParagraph,
	DBPopover,
	DBStack,
	DBTooltip,
} from '@db-ux/ngx-core-components';

type FileAction = 'rename' | 'duplicate' | 'move' | 'delete';

@Component({
	selector: 'app-menu-context',
	standalone: true,
	imports: [DBButton, DBDivider, DBIcon, DBParagraph, DBPopover, DBStack, DBTooltip],
	styleUrl: './menu-context.css',
	// The styles reach the buttons inside db-button
	encapsulation: ViewEncapsulation.None,
	template: `
		<db-stack direction="row" gap="small" alignment="center">
			<db-icon icon="document"></db-icon>
			<db-paragraph>{{ fileName() }}</db-paragraph>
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
					variant="ghost"
					icon="more_vertical"
					[noText]="true"
					(click)="open.set(!open())"
				>
					Actions for {{ fileName() }}
					<db-tooltip variant="label" placement="top">Actions for {{ fileName() }}</db-tooltip>
				</db-button>
				<ul class="menu-context-list">
					@for (item of actions; track item.action) {
						<li>
							<db-button type="button" variant="ghost" width="full" (click)="run(item.action)">
								{{ item.label }}
							</db-button>
						</li>
					}
					<li role="presentation">
						<db-divider></db-divider>
					</li>
					<li>
						<!-- data-color marks the destructive action -->
						<db-button
							type="button"
							variant="filled"
							width="full"
							data-color="critical"
							(click)="run('delete')"
						>
							Delete
						</db-button>
					</li>
				</ul>
			</db-popover>
		</db-stack>
	`,
})
export class MenuContextComponent implements OnInit {
	readonly fileName = input('Annual report.pdf');
	/** Opens the menu on the first render. */
	readonly defaultOpen = input(false);
	readonly action = output<FileAction>();

	protected readonly actions: { action: FileAction; label: string }[] = [
		{ action: 'rename', label: 'Rename' },
		{ action: 'duplicate', label: 'Duplicate' },
		{ action: 'move', label: 'Move' },
	];
	protected readonly open = signal(false);

	ngOnInit() {
		this.open.set(this.defaultOpen());
	}

	protected run(action: FileAction) {
		this.open.set(false);
		this.action.emit(action);
	}

	// Escape closes the menu and moves the focus back to the trigger
	protected handleKeyDown(event: KeyboardEvent) {
		if (event.key === 'Escape' && this.open()) {
			this.open.set(false);
			(event.currentTarget as HTMLElement).querySelector('button')?.focus();
		}
	}
}

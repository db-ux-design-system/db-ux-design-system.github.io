import { Component, output, ViewEncapsulation } from '@angular/core';
import { DBButton, DBCard, DBDivider, DBStack, DBTooltip } from '@db-ux/ngx-core-components';

@Component({
	selector: 'app-action-bar-edit',
	standalone: true,
	imports: [DBButton, DBCard, DBDivider, DBStack, DBTooltip],
	styleUrl: './action-bar-edit.css',
	// The styles reach the elements inside db-stack and db-divider
	encapsulation: ViewEncapsulation.None,
	template: `
		<db-card
			role="toolbar"
			aria-label="File actions"
			elevationLevel="1"
			spacing="none"
			(keydown)="handleKeyDown($event)"
		>
			<db-stack direction="row" gap="none" alignment="center" className="action-bar-edit-buttons">
				<db-button type="button" variant="ghost" icon="pen" [noText]="true" (click)="edit.emit()">
					Edit
					<db-tooltip variant="label">Edit</db-tooltip>
				</db-button>
				<db-button
					type="button"
					variant="ghost"
					icon="copy"
					[noText]="true"
					(click)="duplicate.emit()"
				>
					Duplicate
					<db-tooltip variant="label">Duplicate</db-tooltip>
				</db-button>
				<db-divider variant="vertical" margin="none"></db-divider>
				<!-- data-color marks the destructive action -->
				<db-button
					type="button"
					variant="filled"
					icon="bin"
					[noText]="true"
					data-color="critical"
					(click)="delete.emit()"
				>
					Delete
					<db-tooltip variant="label">Delete</db-tooltip>
				</db-button>
			</db-stack>
		</db-card>
	`,
})
export class ActionBarEditComponent {
	readonly edit = output<void>();
	readonly duplicate = output<void>();
	readonly delete = output<void>();

	// Arrow keys, Home and End move the focus between the buttons of the toolbar
	protected handleKeyDown(event: KeyboardEvent) {
		const buttons = Array.from(
			(event.currentTarget as HTMLElement).querySelectorAll<HTMLButtonElement>(
				'button:not(:disabled)',
			),
		);
		const index = buttons.indexOf(document.activeElement as HTMLButtonElement);
		const targets: Record<string, number> = {
			ArrowRight: (index + 1) % buttons.length,
			ArrowLeft: (index - 1 + buttons.length) % buttons.length,
			Home: 0,
			End: buttons.length - 1,
		};
		if (index < 0 || !(event.key in targets)) return;
		event.preventDefault();
		buttons[targets[event.key]]?.focus();
	}
}

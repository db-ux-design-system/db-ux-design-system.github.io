import { Component, output, signal, ViewEncapsulation } from '@angular/core';
import { DBButton, DBCard, DBStack, DBTooltip } from '@db-ux/ngx-core-components';

@Component({
	selector: 'app-action-bar-player',
	standalone: true,
	imports: [DBButton, DBCard, DBStack, DBTooltip],
	styleUrl: './action-bar-player.css',
	// The styles reach the element inside db-stack
	encapsulation: ViewEncapsulation.None,
	template: `
		<db-card
			role="toolbar"
			aria-label="Player"
			elevationLevel="1"
			spacing="none"
			(keydown)="handleKeyDown($event)"
		>
			<db-stack direction="row" gap="none" className="action-bar-player-buttons">
				<db-button
					type="button"
					variant="ghost"
					icon="skip_backward"
					[noText]="true"
					(click)="previous.emit()"
				>
					Previous
					<db-tooltip variant="label">Previous</db-tooltip>
				</db-button>
				<!-- The label names the action the button performs next -->
				<db-button
					type="button"
					variant="ghost"
					[icon]="playing() ? 'pause' : 'play'"
					[noText]="true"
					(click)="toggle()"
				>
					{{ playing() ? 'Pause' : 'Play' }}
					<db-tooltip variant="label">{{ playing() ? 'Pause' : 'Play' }}</db-tooltip>
				</db-button>
				<db-button
					type="button"
					variant="ghost"
					icon="skip_forward"
					[noText]="true"
					(click)="next.emit()"
				>
					Next
					<db-tooltip variant="label">Next</db-tooltip>
				</db-button>
			</db-stack>
		</db-card>
	`,
})
export class ActionBarPlayerComponent {
	readonly previous = output<void>();
	readonly playingChange = output<boolean>();
	readonly next = output<void>();

	protected readonly playing = signal(false);

	protected toggle() {
		this.playing.set(!this.playing());
		this.playingChange.emit(this.playing());
	}

	// Arrow keys, Home and End move the focus between the buttons of the toolbar
	protected handleKeyDown(event: KeyboardEvent) {
		const buttons = Array.from(
			(event.currentTarget as HTMLElement).querySelectorAll<HTMLButtonElement>('button'),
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

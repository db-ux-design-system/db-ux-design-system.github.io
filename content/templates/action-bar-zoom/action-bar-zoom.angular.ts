import { Component, input, output, signal, ViewEncapsulation, type OnInit } from '@angular/core';
import { DBButton, DBCard, DBStack, DBTooltip } from '@db-ux/ngx-core-components';

const MIN_ZOOM = 50;
const MAX_ZOOM = 200;
const STEP = 25;
const DEFAULT_ZOOM = 100;

@Component({
	selector: 'app-action-bar-zoom',
	standalone: true,
	imports: [DBButton, DBCard, DBStack, DBTooltip],
	styleUrl: './action-bar-zoom.css',
	// The styles reach the elements inside db-stack
	encapsulation: ViewEncapsulation.None,
	template: `
		<db-card
			role="toolbar"
			aria-label="Zoom"
			elevationLevel="1"
			spacing="none"
			(keydown)="handleKeyDown($event)"
		>
			<db-stack direction="row" gap="none" alignment="center" className="action-bar-zoom-buttons">
				<!-- aria-disabled keeps the button focusable at the limit, disabled would drop the focus -->
				<db-button
					type="button"
					variant="ghost"
					icon="minus"
					[noText]="true"
					[attr.aria-disabled]="zoom() <= minZoom"
					(click)="change(-step)"
				>
					Zoom out
					<db-tooltip variant="label">Zoom out</db-tooltip>
				</db-button>
				<!-- Shows the current value and resets it to 100 % -->
				<db-button
					type="button"
					variant="ghost"
					className="action-bar-zoom-value"
					(click)="apply(defaultValue)"
				>
					{{ zoom() }}%<db-tooltip>Reset to {{ defaultValue }}%</db-tooltip>
				</db-button>
				<!-- Announces the new value to screen readers after each change -->
				<span role="status" data-visually-hidden="true">Zoom {{ zoom() }}%</span>
				<db-button
					type="button"
					variant="ghost"
					icon="plus"
					[noText]="true"
					[attr.aria-disabled]="zoom() >= maxZoom"
					(click)="change(step)"
				>
					Zoom in
					<db-tooltip variant="label">Zoom in</db-tooltip>
				</db-button>
			</db-stack>
		</db-card>
	`,
})
export class ActionBarZoomComponent implements OnInit {
	/** Zoom level in percent on the first render. */
	readonly defaultZoom = input(DEFAULT_ZOOM);
	readonly zoomChange = output<number>();

	protected readonly minZoom = MIN_ZOOM;
	protected readonly maxZoom = MAX_ZOOM;
	protected readonly step = STEP;
	protected readonly defaultValue = DEFAULT_ZOOM;
	protected readonly zoom = signal(DEFAULT_ZOOM);

	ngOnInit() {
		this.zoom.set(this.defaultZoom());
	}

	protected apply(next: number) {
		if (next === this.zoom()) return;
		this.zoom.set(next);
		this.zoomChange.emit(next);
	}

	protected change(delta: number) {
		this.apply(Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, this.zoom() + delta)));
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

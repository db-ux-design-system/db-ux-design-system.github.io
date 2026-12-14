import { afterNextRender, Component, output, signal } from '@angular/core';
import { DBButton, DBTooltip } from '@db-ux/ngx-core-components';

type ColorMode = 'light' | 'dark';

@Component({
	selector: 'app-color-mode-switch',
	standalone: true,
	imports: [DBButton, DBTooltip],
	template: `
		<!-- The name stays "Dark Mode", aria-pressed announces whether it is on -->
		<db-button
			type="button"
			variant="ghost"
			[icon]="mode() === 'dark' ? 'sun' : 'moon'"
			[noText]="true"
			[attr.aria-pressed]="mode() === 'dark'"
			(click)="toggleMode()"
		>
			Dark Mode
			<db-tooltip variant="label">Dark Mode</db-tooltip>
		</db-button>
	`,
})
export class ColorModeSwitchComponent {
	readonly modeChange = output<ColorMode>();
	readonly mode = signal<ColorMode>('light');

	constructor() {
		// Read the mode after rendering, the document is not available during server rendering
		afterNextRender(() => this.mode.set(this.getInitialMode()));
	}

	/** Mode set on the page, otherwise the mode of the operating system */
	private getInitialMode(): ColorMode {
		const mode = document.documentElement.dataset['mode'];
		if (mode === 'light' || mode === 'dark') return mode;
		return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
	}

	toggleMode() {
		const nextMode: ColorMode = this.mode() === 'dark' ? 'light' : 'dark';
		document.documentElement.dataset['mode'] = nextMode;
		this.mode.set(nextMode);
		this.modeChange.emit(nextMode);
	}
}

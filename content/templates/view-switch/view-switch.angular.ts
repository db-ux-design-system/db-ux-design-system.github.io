import { Component, input, linkedSignal, output } from '@angular/core';
import { DBButton, DBCard, DBStack, DBTooltip } from '@db-ux/ngx-core-components';

type View = 'grid' | 'list';

@Component({
	selector: 'app-view-switch',
	standalone: true,
	imports: [DBButton, DBCard, DBStack, DBTooltip],
	template: `
		<db-card spacing="none">
			<!-- The group names both buttons, aria-pressed marks the selected view -->
			<db-stack direction="row" gap="none" role="group" aria-label="View">
				@for (item of views; track item.value) {
					<db-button
						type="button"
						[variant]="selectedView() === item.value ? 'filled' : 'ghost'"
						[icon]="item.icon"
						[noText]="true"
						[attr.aria-pressed]="selectedView() === item.value"
						(click)="selectView(item.value)"
					>
						{{ item.label }}
						<db-tooltip variant="label">{{ item.label }}</db-tooltip>
					</db-button>
				}
			</db-stack>
		</db-card>
	`,
})
export class ViewSwitchComponent {
	/** View selected initially */
	readonly view = input<View>('grid');
	readonly viewChange = output<View>();

	readonly selectedView = linkedSignal(() => this.view());

	readonly views = [
		{ value: 'grid', icon: 'grid', label: 'Grid view' },
		{ value: 'list', icon: 'list', label: 'List view' },
	] as const;

	selectView(nextView: View) {
		this.selectedView.set(nextView);
		this.viewChange.emit(nextView);
	}
}

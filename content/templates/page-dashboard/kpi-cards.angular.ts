import { Component } from '@angular/core';
import { DBBadge, DBCard, DBHeadingH2, DBParagraph, DBStack } from '@db-ux/ngx-core-components';

type Kpi = {
	title: string;
	value: string;
	description: string;
	status: { label: string; semantic: 'successful' | 'informational' | 'warning' | 'critical' };
};

@Component({
	selector: 'app-kpi-cards',
	standalone: true,
	imports: [DBBadge, DBCard, DBHeadingH2, DBParagraph, DBStack],
	template: `
		<div class="page-dashboard-kpis">
			@for (kpi of kpis; track kpi.title) {
				<db-card spacing="small">
					<db-stack gap="small">
						<db-stack direction="row" justifyContent="space-between" alignment="center">
							<db-heading-h-2 visualSize="p-small">{{ kpi.title }}</db-heading-h-2>
							<db-badge [semantic]="kpi.status.semantic">{{ kpi.status.label }}</db-badge>
						</db-stack>
						<p class="page-dashboard-kpi-value">{{ kpi.value }}</p>
						<db-paragraph size="sm">{{ kpi.description }}</db-paragraph>
					</db-stack>
				</db-card>
			}
		</div>
	`,
})
export class KpiCardsComponent {
	readonly kpis: Kpi[] = [
		{
			title: 'Punctuality',
			value: '93%',
			description: 'Arrivals within the time window',
			status: { label: 'On target', semantic: 'successful' },
		},
		{
			title: 'Connections',
			value: '1,248',
			description: 'Active trips today',
			status: { label: 'Normal', semantic: 'informational' },
		},
		{
			title: 'Disruptions',
			value: '7',
			description: 'Open operational notices',
			status: { label: 'Watch', semantic: 'warning' },
		},
	];
}

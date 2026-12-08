import { Component } from '@angular/core';
import {
	DBBadge,
	DBCard,
	DBHeadingH2,
	DBHeadingH3,
	DBParagraph,
	DBStack,
} from '@db-ux/ngx-core-components';

type Train = {
	connection: string;
	load: string;
	departure: string;
	status: { label: string; semantic: 'successful' | 'informational' | 'warning' | 'critical' };
};

@Component({
	selector: 'app-trains-list',
	standalone: true,
	imports: [DBBadge, DBCard, DBHeadingH2, DBHeadingH3, DBParagraph, DBStack],
	template: `
		<db-stack gap="small">
			<db-heading-h-2 id="page-dashboard-trains-heading" visualSize="h4"
				>Trains in focus</db-heading-h-2
			>
			<db-paragraph size="sm">
				Selected connections with their current operational status
			</db-paragraph>
			<!-- A list instead of the Table component: Table is still a concept and templates use
			     only components that are available in code. Each train is a Card of its own. -->
			<ul class="page-dashboard-trains" aria-labelledby="page-dashboard-trains-heading">
				@for (train of trains; track train.connection) {
					<li>
						<db-card spacing="small" class="page-dashboard-train">
							<db-heading-h-3 visualSize="p-medium">{{ train.connection }}</db-heading-h-3>
							<db-paragraph size="sm">Load {{ train.load }}</db-paragraph>
							<db-paragraph size="sm">Departure {{ train.departure }}</db-paragraph>
							<db-badge [semantic]="train.status.semantic">{{ train.status.label }}</db-badge>
						</db-card>
					</li>
				}
			</ul>
		</db-stack>
	`,
})
export class TrainsListComponent {
	readonly trains: Train[] = [
		{
			connection: 'ICE 101 Hamburg–Berlin',
			load: '82%',
			departure: '08:42',
			status: { label: 'On time', semantic: 'successful' },
		},
		{
			connection: 'ICE 704 Munich–Frankfurt',
			load: '96%',
			departure: '09:15',
			status: { label: 'High load', semantic: 'warning' },
		},
		{
			connection: 'IC 2013 Cologne–Stuttgart',
			load: '71%',
			departure: '09:40',
			status: { label: 'Delayed', semantic: 'critical' },
		},
		{
			connection: 'RE 7 Kiel–Hamburg',
			load: '45%',
			departure: '10:05',
			status: { label: 'On time', semantic: 'successful' },
		},
	];
}

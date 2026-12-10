import { Component } from '@angular/core';
import { DBCard, DBHeadingH3, DBParagraph, DBStack } from '@db-ux/ngx-core-components';

type Feature = {
	title: string;
	description: string;
};

@Component({
	selector: 'app-feature-cards',
	standalone: true,
	imports: [DBCard, DBHeadingH3, DBParagraph, DBStack],
	template: `
		<ul class="page-content-cards">
			@for (feature of features; track feature.title) {
				<li>
					<db-card spacing="small">
						<db-stack gap="small">
							<db-heading-h-3 visualSize="h5">{{ feature.title }}</db-heading-h-3>
							<db-paragraph>{{ feature.description }}</db-paragraph>
						</db-stack>
					</db-card>
				</li>
			}
		</ul>
	`,
})
export class FeatureCardsComponent {
	readonly features: Feature[] = [
		{
			title: 'Book trips',
			description: 'Search connections and book tickets for yourself or colleagues.',
		},
		{
			title: 'Approve requests',
			description: 'Review travel requests and approve them with a single click.',
		},
		{
			title: 'Track costs',
			description: 'See all expenses per team and per month at a glance.',
		},
	];
}

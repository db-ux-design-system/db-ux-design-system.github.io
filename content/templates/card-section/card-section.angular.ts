import { Component, ViewEncapsulation } from '@angular/core';
import {
	DBCard,
	DBHeadingH2,
	DBHeadingH3,
	DBLink,
	DBParagraph,
	DBSection,
	DBStack,
} from '@db-ux/ngx-core-components';

type CardSectionItem = {
	title: string;
	description: string;
	linkText: string;
	href: string;
};

@Component({
	selector: 'app-card-section',
	standalone: true,
	imports: [DBCard, DBHeadingH2, DBHeadingH3, DBLink, DBParagraph, DBSection, DBStack],
	styleUrl: './card-section.css',
	// Global styles: the class names are prefixed, and DB components sit outside the view encapsulation
	encapsulation: ViewEncapsulation.None,
	template: `
		<db-section width="medium">
			<db-stack gap="large">
				<db-stack gap="medium">
					<db-heading-h-2>Explore our services</db-heading-h-2>
					<db-paragraph size="lg">Find the right offer for the way you travel.</db-paragraph>
				</db-stack>
				<ul class="card-section-list">
					@for (item of items; track item.href) {
						<li>
							<db-card spacing="medium">
								<db-stack gap="medium" alignment="start">
									<db-heading-h-3 visualSize="h4">{{ item.title }}</db-heading-h-3>
									<db-paragraph>{{ item.description }}</db-paragraph>
									<db-link [href]="item.href" content="internal">{{ item.linkText }}</db-link>
								</db-stack>
							</db-card>
						</li>
					}
				</ul>
			</db-stack>
		</db-section>
	`,
})
export class CardSectionComponent {
	readonly items: CardSectionItem[] = [
		{
			title: 'Regional transport',
			description: 'Local trains and buses with one ticket for your region.',
			linkText: 'Explore regional tickets',
			href: '#regional',
		},
		{
			title: 'Long-distance travel',
			description: 'Fast connections between major cities across Germany.',
			linkText: 'Explore long-distance fares',
			href: '#long-distance',
		},
		{
			title: 'Business customers',
			description: 'Travel management and central billing for companies.',
			linkText: 'Explore business offers',
			href: '#business',
		},
	];
}

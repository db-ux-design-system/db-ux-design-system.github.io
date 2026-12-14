import { Component, ViewEncapsulation } from '@angular/core';
import {
	DBHeadingH2,
	DBHeadingH3,
	DBLink,
	DBParagraph,
	DBSection,
	DBStack,
} from '@db-ux/ngx-core-components';

type ContentSectionItem = {
	topline: string;
	title: string;
	description: string;
	linkText: string;
	href: string;
	/** Shows the visual before the text from tablet width on. */
	flip?: boolean;
};

@Component({
	selector: 'app-content-section',
	standalone: true,
	imports: [DBHeadingH2, DBHeadingH3, DBLink, DBParagraph, DBSection, DBStack],
	styleUrl: './content-section.css',
	// Global styles: the class names are prefixed, and DB components sit outside the view encapsulation
	encapsulation: ViewEncapsulation.None,
	template: `
		<db-section width="medium">
			<db-stack gap="2x-large">
				<db-stack gap="medium">
					<db-heading-h-2>Services for your journey</db-heading-h-2>
					<db-paragraph size="lg">
						Everything you need before, during and after your trip.
					</db-paragraph>
				</db-stack>
				@for (item of items; track item.href) {
					<div class="content-section-row" [attr.data-flip]="item.flip ?? false">
						<db-stack gap="medium" alignment="start">
							<db-paragraph size="sm">
								<strong>{{ item.topline }}</strong>
							</db-paragraph>
							<db-heading-h-3>{{ item.title }}</db-heading-h-3>
							<db-paragraph>{{ item.description }}</db-paragraph>
							<db-link [href]="item.href" content="internal">{{ item.linkText }}</db-link>
						</db-stack>
						<!-- Placeholder for an image. Use alt="" when the image is decorative. -->
						<div class="content-section-visual"></div>
					</div>
				}
			</db-stack>
		</db-section>
	`,
})
export class ContentSectionComponent {
	readonly items: ContentSectionItem[] = [
		{
			topline: 'Before your trip',
			title: 'Seat reservation',
			description: 'Reserve a seat when you book your ticket or add it later.',
			linkText: 'Reserve a seat',
			href: '#seat-reservation',
		},
		{
			topline: 'During your trip',
			title: 'Live travel information',
			description: 'Get platform changes and delays as push notifications.',
			linkText: 'Set up notifications',
			href: '#notifications',
			flip: true,
		},
		{
			topline: 'After your trip',
			title: 'Compensation for delays',
			description: 'Claim compensation online if your train arrives late.',
			linkText: 'Claim compensation',
			href: '#compensation',
		},
	];
}

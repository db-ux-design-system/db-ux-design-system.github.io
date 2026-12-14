import {
	DBHeadingH2,
	DBHeadingH3,
	DBLink,
	DBParagraph,
	DBSection,
	DBStack,
} from '@db-ux/react-core-components';
import './content-section.css';

type ContentSectionItem = {
	topline: string;
	title: string;
	description: string;
	linkText: string;
	href: string;
	/** Shows the visual before the text from tablet width on. */
	flip?: boolean;
};

const items: ContentSectionItem[] = [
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

export default function ContentSection() {
	return (
		<DBSection width="medium">
			<DBStack gap="2x-large">
				<DBStack gap="medium">
					<DBHeadingH2>Services for your journey</DBHeadingH2>
					<DBParagraph size="lg">
						Everything you need before, during and after your trip.
					</DBParagraph>
				</DBStack>
				{items.map((item) => (
					<div key={item.href} className="content-section-row" data-flip={item.flip ?? false}>
						<DBStack gap="medium" alignment="start">
							<DBParagraph size="sm">
								<strong>{item.topline}</strong>
							</DBParagraph>
							<DBHeadingH3>{item.title}</DBHeadingH3>
							<DBParagraph>{item.description}</DBParagraph>
							<DBLink href={item.href} content="internal">
								{item.linkText}
							</DBLink>
						</DBStack>
						{/* Placeholder for an image. Use alt="" when the image is decorative. */}
						<div className="content-section-visual" />
					</div>
				))}
			</DBStack>
		</DBSection>
	);
}

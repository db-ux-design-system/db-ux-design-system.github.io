import {
	DBCard,
	DBHeadingH2,
	DBHeadingH3,
	DBLink,
	DBParagraph,
	DBSection,
	DBStack,
} from '@db-ux/react-core-components';
import './card-section.css';

type CardSectionItem = {
	title: string;
	description: string;
	linkText: string;
	href: string;
};

const items: CardSectionItem[] = [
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

export default function CardSection() {
	return (
		<DBSection width="medium">
			<DBStack gap="large">
				<DBStack gap="medium">
					<DBHeadingH2>Explore our services</DBHeadingH2>
					<DBParagraph size="lg">Find the right offer for the way you travel.</DBParagraph>
				</DBStack>
				<ul className="card-section-list">
					{items.map((item) => (
						<li key={item.href}>
							<DBCard spacing="medium">
								<DBStack gap="medium" alignment="start">
									<DBHeadingH3 visualSize="h4">{item.title}</DBHeadingH3>
									<DBParagraph>{item.description}</DBParagraph>
									<DBLink href={item.href} content="internal">
										{item.linkText}
									</DBLink>
								</DBStack>
							</DBCard>
						</li>
					))}
				</ul>
			</DBStack>
		</DBSection>
	);
}
